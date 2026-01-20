import express from 'express';
import {createServer} from 'http';
import {Server} from 'socket.io';
const app = express();
const http = createServer(app);
const io = new Server (http);
import path from 'path';
import {fileURLToPath} from 'url';
import { loadEnvFile } from 'process';
import { Socket } from 'dgram';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname,"chatclient.html"
    ))
})
io.on("connection",(socket)=>{
    console.log("A client is connected ",socket.id)
    socket.on('chat',(msg)=>{
        console.log("Message:",msg);
        io.emit('chat',msg);
    })
    socket.on("disconnect",()=>{
        console.log('A client disconnect',socket.id)
    })
})
http.listen(3000,()=>{
    console.log("Server is running at http://localhost:3000");
})
