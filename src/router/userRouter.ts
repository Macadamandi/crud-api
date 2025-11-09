import { IncomingMessage, ServerResponse } from 'node:http';
import { v4 as uuidv4, validate as uuidValidate } from 'uuid';
import {
  getUsers,
  getUserById,
  addUser,
  updateUser,
  deleteUser,
} from '@/db/usersDB';
import { User } from '@/types/userInterface';
import { sendJson } from '@/utils/responseHelper';
import { getBody } from '@/utils/getBody';
import { filterAndValidateUserUpdate } from '@/utils/filterAndValidateUserUpdate';

export const userRouter = async (
  req: IncomingMessage,
  res: ServerResponse,
): Promise<void> => {
  try {
    const { method, url } = req;
    const pathSegments = url?.split('/').filter(Boolean) || [];
    const userId = pathSegments[2];

    // GET all users
    if (method === 'GET' && !userId) {
      const users: User[] = getUsers();
      sendJson(res, { data: users, status: 200 });
      return;
    }

    // GET user by id
    if (method === 'GET' && userId) {
      if (!uuidValidate(userId)) {
        sendJson(res, { data: { message: 'Invalid user id' }, status: 400 });
        return;
      }

      const user = getUserById(userId);
      if (!user) {
        sendJson(res, { data: { message: 'User not found' }, status: 404 });
        return;
      }

      sendJson(res, { data: user, status: 200 });
      return;
    }

    // POST create new user
    if (method === 'POST' && !userId) {
      const body = await getBody(req);
      let requestData: unknown;

      try {
        requestData = JSON.parse(body);
      } catch {
        sendJson(res, { data: { message: 'Invalid JSON' }, status: 400 });
        return;
      }

      if (
        typeof requestData !== 'object' ||
        requestData === null ||
        !('username' in requestData) ||
        !('age' in requestData) ||
        !('hobbies' in requestData)
      ) {
        sendJson(res, {
          data: { message: 'Missing required fields' },
          status: 400,
        });
        return;
      }

      const { username, age, hobbies } = requestData as Record<string, unknown>;

      if (
        typeof username !== 'string' ||
        typeof age !== 'number' ||
        !Array.isArray(hobbies) ||
        !hobbies.every((h) => typeof h === 'string')
      ) {
        sendJson(res, {
          data: { message: 'Invalid field types' },
          status: 400,
        });
        return;
      }

      const newUser: User = { id: uuidv4(), username, age, hobbies };
      addUser(newUser);
      sendJson(res, { data: newUser, status: 201 });
      return;
    }

    // PUT update user
    if (method === 'PUT' && userId) {
      if (!uuidValidate(userId)) {
        sendJson(res, { data: { message: 'Invalid user id' }, status: 400 });
        return;
      }

      const existingUser = getUserById(userId);
      if (!existingUser) {
        sendJson(res, { data: { message: 'User not found' }, status: 404 });
        return;
      }

      const body = await getBody(req);

      let requestData: unknown;
      try {
        requestData = JSON.parse(body);
      } catch {
        sendJson(res, { data: { message: 'Invalid JSON' }, status: 400 });
        return;
      }

      const validationResult = filterAndValidateUserUpdate(requestData);
      if ('error' in validationResult) {
        sendJson(res, {
          data: { message: validationResult.error },
          status: 400,
        });
        return;
      }

      const updatedUser = updateUser(userId, validationResult.data);
      sendJson(res, { data: updatedUser, status: 200 });
      return;
    }

    // DELETE user
    if (method === 'DELETE' && userId) {
      if (!uuidValidate(userId)) {
        sendJson(res, { data: { message: 'Invalid user id' }, status: 400 });
        return;
      }

      const deleted = deleteUser(userId);
      if (!deleted) {
        sendJson(res, { data: { message: 'User not found' }, status: 404 });
        return;
      }

      res.writeHead(204);
      res.end();

      return;
    }

    // Unknown endpoint
    sendJson(res, { data: { message: 'Endpoint not found' }, status: 404 });
  } catch (err) {
    console.error('Unhandled error:', err);
    sendJson(res, { data: { message: 'Server error' }, status: 500 });
  }
};
