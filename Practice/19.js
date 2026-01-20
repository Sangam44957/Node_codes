// 19.js: Express sendFile (Simple Form)
import express from 'express';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

// Create student info file
fs.writeFileSync(path.join(__dirname, 'student.txt'), 'Reg No: 12345\nName: Student Name\nGrade: A');

app.get('/', (req, res) => {
    res.send(`
<h1>File Viewer</h1>
<form action="/view" method="GET">
    <input type="text" name="file" placeholder="Enter filename (e.g., student.txt)">
    <button type="submit">View File</button>
</form>`);
});

app.get('/view', (req, res) => {
    const filename = req.query.file;
    const filepath = path.join(__dirname, filename);
    
    if (fs.existsSync(filepath)) {
        res.sendFile(filepath);
    } else {
        res.send(`
<h2>File '${filename}' not found!</h2>
<p>Available files: student.txt</p>
<a href="/">Back</a>`);
    }
});

app.listen(3000);