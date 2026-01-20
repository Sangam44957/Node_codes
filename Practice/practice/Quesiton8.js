// Using Socket.io, send a message from server to client after every 2 seconds
import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const server = createServer(app);
const io = new Server(server);

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/client.html');
});

io.on('connection', (socket) => {
  console.log('Client connected');
  
  const interval = setInterval(() => {
    socket.emit('message', `Server message at ${new Date().toLocaleTimeString()}`);
  }, 2000);
  
  // Auto-stop after 10 seconds
  const timeout = setTimeout(() => {
    clearInterval(interval);
    socket.emit('message', 'Timer stopped after 10 seconds');
    console.log('Timer stopped after 10 seconds');
  }, 10000);
  
  socket.on('disconnect', () => {
    clearInterval(interval);
    clearTimeout(timeout);
    console.log('Client disconnected');
  });
});

server.listen(3000, () => {
  console.log('Server running on port 3000');
});
