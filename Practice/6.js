import http from 'http';
import { parse } from 'url';

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end(`
            <h2>Array Sorter</h2>
            <input type="text" id="values" placeholder="Enter numbers: 5,2,8,1">
            <button onclick="sortValues()">Sort</button>
            <div id="result"></div>
            <script>
                function sortValues() {
                    const values = document.getElementById('values').value;
                    if (values) {
                        fetch('/sort?values=' + encodeURIComponent(values))
                            .then(r => r.text())
                            .then(data => document.getElementById('result').innerHTML = data);
                    }
                
            </script>
        `);
    } else if (req.url.startsWith('/sort')) {
        const queryValues = parse(req.url, true).query.values;
        
        // Split by comma OR space
        const numbers = queryValues.split(/[,\s]+/).map(n => parseFloat(n.trim())).filter(n => !isNaN(n));
        
        // Create a copy before sorting
        const sorted = [...numbers].sort((a, b) => a - b);
        
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end(`
            <h3>Sorting Results:</h3>
            <p><strong>Original:</strong> ${numbers.join(', ')}</p>
            <p><strong>Sorted (Ascending):</strong> ${sorted.join(', ')}</p>
        `);
    }
});

server.listen(3000, () => console.log('Server: http://localhost:3000'));