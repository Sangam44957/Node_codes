// 3. Develop a Node.js script using Streams to serve a large video or image file to a browser without loading it fully in memory.
// server.js
import http from 'http';
import fs from 'fs';

const server = http.createServer((req, res) => {
  if (req.url === '/video') {
    const stream = fs.createReadStream('movie.mp4'); // big file
    res.writeHead(200, { 'Content-Type': 'video/mp4' });
    stream.pipe(res);     // streaming
  } else {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<video src="/video" controls></video>');
  }
});

server.listen(3000, () => console.log('http://localhost:3000'));
