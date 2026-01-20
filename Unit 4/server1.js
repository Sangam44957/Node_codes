import express from 'express';
import {createServer} from 'http';
import {Server} from 'socket.io';
const app = express();
const http = createServer(app);
const io = new Server (http);
import path from 'path';
import {fileURLToPath} from 'url';
import { loadEnvFile } from 'process';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname,'client.html'));
});
io.on('connection',(socket)=>{
    console.log('a user connected');
    socket.on('chat message',(msg)=>{
        io.emit('chat message',msg);
        console.log(`Recived message by client: ${msg}`);
    });
    socket.on('disconnect',()=>{
        console.log('user disconnected');
    });
}   );
http.listen(3000,()=>{
    console.log('listening on :3000 http://localhost:3000');
});

