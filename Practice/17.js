// 17.js: Express Middleware Arithmetic Operations
import express from 'express';
const app = express();

// Middleware function for arithmetic operations
const arithmetic = (req, res, next) => {
    const n = parseInt(req.query.n);
    req.results = {
        original: n,
        increment: n + 1,
        decrement: n - 1,
        square: n * n
    };
    next();
};

app.get('/', (req, res) => {
    res.send(`
<h1>Arithmetic Operations</h1>
<input type="number" id="num" placeholder="Enter number">
<button onclick="calc()">Calculate</button>
<div id="result"></div>
<script>
function calc() {
    const n = document.getElementById('num').value;
    fetch('/calc?n=' + n)
        .then(r => r.text())
        .then(d => document.getElementById('result').innerHTML = d);
}
</script>`);
});

app.get('/calc', arithmetic, (req, res) => {
    const {original, increment, decrement, square} = req.results;
    res.send(`
        Original: ${original}<br>
        Increment: ${increment}<br>
        Decrement: ${decrement}<br>
        Square: ${square}
    `);
});

app.listen(3000);