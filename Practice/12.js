// 12.js: Sum of Digits Calculator
import http from 'http';

http.createServer((req, res) => {
    if (req.url === '/') {
        res.end(`
<input type="number" id="n">
<button onclick="fetch('/calc?n='+document.getElementById('n').value).then(r=>r.text()).then(d=>document.getElementById('r').innerHTML=d)">Calculate</button>
<div id="r"></div>`);
    } else {
        const n = req.url.split('=')[1];
        const sum = n.split('').reduce((s, d) => s + +d, 0);
        res.end('Sum: ' + sum);
    }
}).listen(3001);