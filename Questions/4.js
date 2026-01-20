// Implement a module-based structure in Node.js (local modules + core modules) and use it to serve dynamic text on a web page.// math.js (local module)
export const add = (a, b) => a + b;

// server.js
import http from 'http';
import { add } from './math.js';

const server = http.createServer((req, res) => {
  const sum = add(10, 15);
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(`<h1>Sum is ${sum}</h1>`);
});

server.listen(3000);
