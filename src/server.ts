import http from 'node:http';
import dotenv from 'dotenv';
import { userRouter } from '@/router/userRouter';

dotenv.config();

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;

const server = http.createServer((req, res) => {
  if (req.url?.startsWith('/api/users')) {
    userRouter(req, res);
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'Route not found' }));
  }
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
