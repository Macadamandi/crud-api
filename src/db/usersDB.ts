import { v4 as uuidv4 } from 'uuid';
import { User } from '@/types/userInterface';

const users: User[] = [];

export const getUsers = (): User[] => users;

export const getUserById = (userId: string): User | undefined =>
  users.find((user) => user.id === userId);

export const addUser = (user: Omit<User, 'id'>): User => {
  const newUser: User = {
    id: uuidv4(),
    ...user,
  };
  users.push(newUser);
  return newUser;
};

export const updateUser = (
  userId: string,
  data: Partial<User>,
): User | null => {
  const index = users.findIndex((user) => user.id === userId);
  if (index === -1) return null;

  if ('id' in data) {
    throw new Error("You cannot change the user's id");
  }

  users[index] = { ...users[index], ...data } as User;
  return users[index];
};

export const deleteUser = (userId: string): boolean => {
  const index = users.findIndex((user) => user.id === userId);
  if (index === -1) return false;
  users.splice(index, 1);
  return true;
};
