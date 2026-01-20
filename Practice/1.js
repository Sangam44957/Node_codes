// Question: Include http module to create a server application and use the fs module to duplicate the original.txt file as duplicate.txt in the server with the client (user) request from the browser. Create a source.txt file and add personal information (name, city, state) in the server system for duplication.

import http from 'http';
import fs from 'fs';

const server = http.createServer((req, res) => {
    if (req.url === '/duplicate') {
        fs.copyFile('source.txt', 'duplicate.txt', (err) => {
            if (err) {
                res.end('Error duplicating file');
            } else {
                res.end('File duplicated successfully');
            }
        });
    } else {
        res.end('Visit /duplicate to duplicate the file');
    }
});

server.listen(3000, () => console.log('Server running on http://localhost:3000'));