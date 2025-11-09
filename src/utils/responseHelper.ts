import { ServerResponse } from 'http';

type JsonResponse<T> = {
  status?: number;
  data: T;
};

export const sendJson = <T>(
  res: ServerResponse,
  { data, status = 200 }: JsonResponse<T>,
): void => {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
};
