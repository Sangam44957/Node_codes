// Q8a: Socket.io Student Details + Even Numbers
import express from 'express';
import http from 'http';
import {Server} from 'socket.io';

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.get('/', (req, res) => {
    res.send(`
<script src="/socket.io/socket.io.js"></script>
<h1>Even Numbers Display</h1>
<div id="numbers"></div>
<script>
const socket = io();
socket.on('evenNumber', (num) => {
    document.getElementById('numbers').innerHTML += num + ' ';
});
</script>`);
});

io.on('connection', (socket) => {
    console.log('===Student Details===');
    console.log('Name: Your Name');
    console.log('Reg No: Your Reg No');
    console.log('Roll No: Your Roll No');
    
    let count = 2;
    const interval = setInterval(() => {
        socket.emit('evenNumber', count);
        count += 2;
    }, 2000);
    
    socket.on('disconnect', () => {
        console.log('Thank you');
        clearInterval(interval);
    });
});

server.listen(3000, () => console.log('Server at http://localhost:3000'));