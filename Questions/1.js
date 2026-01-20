
// Q1. Create a Node.js program that reads and writes data to a JSON file using the fs module. Display the output on a simple front-end HTML page.
// server.js  (ES6)
import http from 'http';
import fs from 'fs';

const server = http.createServer((req, res) => {
  if (req.url === '/data') {
    // 1. Create an object and write it to JSON file
    const user = { name: 'Sangam', age: 20 };
    fs.writeFileSync('user.json', JSON.stringify(user));

    // 2. Read the JSON file
    const fileData = fs.readFileSync('user.json', 'utf-8');
    const obj = JSON.parse(fileData);

    // 3. Send JSON to front-end
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(obj));
  } else {
    // simple HTML page
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
      <h1>User Data</h1>
      <pre id="out"></pre>
      <script>
        fetch('/data')
          .then(r => r.json())
          .then(d => document.getElementById('out').innerText = JSON.stringify(d, null, 2));
      </script>
    `);
  }
});

server.listen(3000, () => console.log('Server on http://localhost:3000'));
