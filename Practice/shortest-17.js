// SHORTEST Express Middleware Solution
import express from 'express';
const app = express();

const arithmetic = (req, res, next) => {
    const n = +req.query.n;
    req.r = {o: n, i: n+1, d: n-1, s: n*n};
    next();
};

app.get('/', (req, res) => {
    let result = '';
    if (req.query.n) {
        const n = +req.query.n;
        result = `<h3>Original: ${n}<br>Increment: ${n+1}<br>Decrement: ${n-1}<br>Square: ${n*n}</h3>`;
    }
    res.send(`<input type="number" id="n"><button onclick="location='/?n='+document.getElementById('n').value">Calculate</button><div>${result}</div>`);
});

app.listen(3000);