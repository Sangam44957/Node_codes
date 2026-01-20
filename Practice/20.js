// 20.js: HTTP URL Parsing File Server (Simple Form)
import http from 'http';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Create test.txt file
fs.writeFileSync(path.join(__dirname, 'test.txt'), 'Name: Your Name\nRoll No: Your Roll No\nPersonal Info: Student Details');

http.createServer((req, res) => {
    if (req.url.includes('?file=')) {
        const filename = req.url.split('file=')[1];
        const filepath = path.join(__dirname, filename);
        
        if (fs.existsSync(filepath)) {
            const content = fs.readFileSync(filepath, 'utf8');
            res.writeHead(200, {'Content-Type': 'text/plain'});
            res.end(content);
        } else {
            res.writeHead(200, {'Content-Type': 'text/html'});
            res.end(`
<h2>File '${filename}' not found!</h2>
<p>Available files: test.txt</p>
<a href="/">Back</a>`);
        }
    } else {
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end(`
<h1>File Reader</h1>
<form action="/" method="GET">
    <input type="text" name="file" placeholder="Enter filename (e.g., test.txt)">
    <button type="submit">Read File</button>
</form>`);
    }
}).listen(3000);