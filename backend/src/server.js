import http from 'http';
import { Server } from 'socket.io';
import app from './app.js';
import { connectDB } from './config/db.js';
import env from './config/env.js';

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

io.on('connection', (socket) => {
  socket.on('join-room', ({ roomId }) => socket.join(roomId));
  socket.on('signal', ({ roomId, payload }) => socket.to(roomId).emit('signal', payload));
});

const start = async () => {
  await connectDB();
  server.listen(env.port, () => {
    console.log(`SHAPTS backend running on port ${env.port}`);
  });
};

start();

