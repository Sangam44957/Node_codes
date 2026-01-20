// Q7b: HTTP server for factorial numbers up to given number

import http from 'http';
import { parse } from 'url';

function factorial(n) {
    return n <= 1 ? 1 : n * factorial(n - 1);
}

function factorialSeries(n) {
    const series = [];
    for (let i = 1; i <= n; i++) {
        series.push(`${i}! = ${factorial(i)}`);
    }
    return series;
}

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end(`
            <h2>Factorial Calculator</h2>
            <input type="number" id="num" placeholder="Enter number" min="1" max="10">
            <button onclick="calculate()">Calculate Factorials</button>
            <div id="result"></div>
            <script>
                function calculate() {
                    const num = document.getElementById('num').value;
                    if (num && num > 0) {
                        fetch('/factorial?n=' + num)
                            .then(r => r.text())
                            .then(data => document.getElementById('result').innerHTML = data);
                    }
                }
            </script>
        `);
    } else if (req.url.startsWith('/factorial')) {
        const n = parseInt(parse(req.url, true).query.n);
        if (n > 0 && n <= 10) {
            const factorials = factorialSeries(n);
            res.end(`<h3>Factorials from 1 to ${n}:</h3><p>${factorials.join('<br>')}</p>`);
        } else {
            res.end('<p>Please enter a number between 1 and 10</p>');
        }
    }
});

server.listen(3000, () => console.log('Server: http://localhost:3000'));