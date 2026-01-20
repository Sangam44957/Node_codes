// 11.js: Socket.io Student Details + Odd Visitor Count
import express from 'express';
import http from 'http';
import { Server } from 'socket.io';

const app = express();
const server = http.createServer(app);
const io = new Server(server);

let visitorCount = 0;

// Serve HTML page with inline HTML
app.get('/', (req, res) => {
    res.send(`
<script src="/socket.io/socket.io.js"></script>
<h2>Socket.io Client - Student Details</h2>
<p>Connected to server. Check server console for student details.</p>
<h3>Odd Visitor Notifications:</h3>
<div id="visitors"></div>
<script>
const socket = io();
socket.on('oddVisitor', function(count) {
    document.getElementById('visitors').innerHTML += '<p>Visitor ' + count + ' connected!</p>';
});
</script>`);
});

// Socket connection
io.on('connection', (socket) => {
    visitorCount++;
    
    // Display student details in server console
    console.log('===== STUDENT DETAILS =====');
    console.log('Name: Your Name');
    console.log('Roll No: Your Roll Number');
    console.log('Branch: Your Branch');
    console.log('Visitor Count:', visitorCount);
    console.log('===========================\n');
    
    // Broadcast only if visitor count is ODD
    if (visitorCount % 2 !== 0) {
        io.emit('oddVisitor', visitorCount);
        console.log(`Broadcasting ODD visitor count: ${visitorCount}`);
    }
});

server.listen(3000);