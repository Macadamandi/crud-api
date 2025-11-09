import { User } from '@/types/userInterface';

const users: User[] = [];

export const getUsers = (): User[] => users;

export const getUserById = (userId: string): User | undefined =>
  users.find((user) => user.id === userId);

export const addUser = (user: User): User => {
  users.push(user);
  return user;
};

export const updateUser = (userId: string, data: Partial<User>) => {
  const index = users.findIndex((user) => user.id === userId);
  if (index === -1) return null;
  users[index] = { ...users[index], ...data } as User;
  return users[index];
};

export const deleteUser = (userId: string): User | boolean => {
  const index = users.findIndex((user) => user.id === userId);
  if (index === -1) return false;
  const [deletedUser] = users.splice(index, 1);
  return deletedUser ?? false;
};
