// Question: Create a Node.js web server application with the http module to perform the search operation on a given set of values. Accept a series of values from the input text fields of the client page and provide the output values as a response with the click event on a button.

import http from 'http';
import { parse } from 'url';

const data = ['apple', 'banana', 'cherry', 'date', 'elderberry'];

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end(`
            <input type="text" id="search" placeholder="Search...">
            <button onclick="search()">Search</button>
            <div id="result"></div>
            <script>
                function search() {
                    const query = document.getElementById('search').value;
                    fetch('/search?q=' + query)
                        .then(r => r.text())
                        .then(data => document.getElementById('result').innerHTML = data);
                }
            </script>
        `);
    } else if (req.url.startsWith('/search')) {
        const query = parse(req.url, true).query.q;
        const results = data.filter(item => item.includes(query));
        res.end(results.length ? results.join(', ') : 'No results found');
    }
});

server.listen(3000, () => console.log('Server: http://localhost:3000'));