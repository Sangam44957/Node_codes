// Q5b: HTTP server for Fibonacci numbers up to given number

import http from 'http';
import { parse } from 'url';

function fibonacci(n) {
    let a = 0, b = 1;
    const fib = [0];
    
    while (b <= n) {
        fib.push(b);
        [a, b] = [b, a + b];
    }
    
    return fib;
}

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end(`
            <h2>Fibonacci Generator</h2>
            <input type="number" id="num" placeholder="Enter number">
            <button onclick="generate()">Generate Fibonacci</button>
            <div id="result"></div>
            <script>
                function generate() {
                    const num = document.getElementById('num').value;
                    if (num) {
                        fetch('/fib?n=' + num)
                            .then(r => r.text())
                            .then(data => document.getElementById('result').innerHTML = data);
                    }
                }
            </script>
        `);
    } else if (req.url.startsWith('/fib')) {
        const n = parseInt(parse(req.url, true).query.n);
        const fibNumbers = fibonacci(n);
        res.end(`<h3>Fibonacci numbers up to ${n}:</h3><p>${fibNumbers.join(', ')}</p>`);
    }
});

server.listen(3000, () => console.log('Server: http://localhost:3000'));