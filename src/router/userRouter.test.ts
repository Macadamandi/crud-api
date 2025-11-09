import * as usersDB from '@/db/usersDB';
import { filterAndValidateUserUpdate } from '@/utils/filterAndValidateUserUpdate';

let uuidCounter = 1;
jest.mock('uuid', () => ({
  v4: () => `mocked-uuid-${uuidCounter++}`,
}));

describe('User API simple tests', () => {
  it('GET all users returns array of User', () => {
    const mockUser = usersDB.addUser({
      username: 'Test',
      age: 20,
      hobbies: ['coding'],
    });
    const users = usersDB.getUsers();
    expect(users).toContainEqual(mockUser);
    for (const user of users) {
      expect(user).toHaveProperty('id');
      expect(user).toHaveProperty('username');
      expect(user).toHaveProperty('age');
      expect(user).toHaveProperty('hobbies');
    }
  });

  it('GET user by id returns the correct user', () => {
    const mockUser = usersDB.addUser({
      username: 'Test',
      age: 20,
      hobbies: ['coding'],
    });
    const user = usersDB.getUserById(mockUser.id);
    expect(user).toEqual(mockUser);
  });

  it('POST creates a new user', () => {
    const newUserData = { username: 'Alice', age: 25, hobbies: ['reading'] };
    const newUser = usersDB.addUser(newUserData);
    expect(newUser).toHaveProperty('id');
    expect(newUser.username).toBe('Alice');
    expect(newUser.age).toBe(25);
    expect(newUser.hobbies).toEqual(['reading']);
  });

  it('PUT updates a user', () => {
    const mockUser = usersDB.addUser({
      username: 'Test',
      age: 20,
      hobbies: ['coding'],
    });
    const updateData = { age: 30 };
    const validation = filterAndValidateUserUpdate(updateData);

    if ('data' in validation) {
      const updated = usersDB.updateUser(mockUser.id, validation.data);
      expect(updated).not.toBeNull();
      expect(updated?.age).toBe(30);
    }
  });

  it('DELETE removes a user', () => {
    const mockUser = usersDB.addUser({
      username: 'ToDelete',
      age: 22,
      hobbies: ['test'],
    });
    const result = usersDB.deleteUser(mockUser.id);
    expect(result).toBe(true);
    const afterDelete = usersDB.getUserById(mockUser.id);
    expect(afterDelete).toBeUndefined();
  });
});
