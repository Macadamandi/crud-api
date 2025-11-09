import { User } from '@/types/userInterface';

type ValidationSuccess = { data: Partial<User> };
type ValidationError = { error: string };

export const filterAndValidateUserUpdate = (
  data: unknown,
): ValidationSuccess | ValidationError => {
  if (typeof data !== 'object' || data === null) {
    return { error: 'Invalid body or fields' };
  }

  const input = data as Record<string, unknown>;
  const result: Partial<User> = {};

  const allowedKeys = new Set<keyof User>(['username', 'age', 'hobbies']);

  for (const key of Object.keys(input)) {
    if (!allowedKeys.has(key as keyof User)) {
      return { error: 'Invalid fields or types' };
    }

    const value = input[key];

    switch (key) {
      case 'username':
        if (typeof value !== 'string')
          return { error: 'Invalid fields or types' };
        result.username = value;
        break;
      case 'age':
        if (typeof value !== 'number')
          return { error: 'Invalid fields or types' };
        result.age = value;
        break;
      case 'hobbies':
        if (
          !Array.isArray(value) ||
          !value.every((v) => typeof v === 'string')
        ) {
          return { error: 'Invalid fields or types' };
        }
        result.hobbies = value;
        break;
    }
  }

  return { data: result };
};
