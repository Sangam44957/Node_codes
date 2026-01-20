// Q5a: Readable stream with employee.txt file

import http from 'http';
import fs from 'fs';

// Create employee.txt file with sample data
fs.writeFileSync('employee.txt', `ID: 101, Name: John Doe, Position: Developer, Salary: 50000
ID: 102, Name: Jane Smith, Position: Manager, Salary: 60000
ID: 103, Name: Bob Johnson, Position: Analyst, Salary: 45000`);

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.writeHead(200, {'Content-Type': 'text/html'});
        
        // Create readable stream
        const readStream = fs.createReadStream('employee.txt', 'utf8');
        
        res.write('<h2>Employee Details</h2><pre>');
        
        readStream.on('data', (chunk) => {
            res.write(chunk);
        });
        
        readStream.on('end', () => {
            res.write('</pre>');
            res.end();
        });
        
        readStream.on('error', (err) => {
            res.end('Error reading file');
        });
    }
});

server.listen(3000, () => console.log('Server: http://localhost:3000'));