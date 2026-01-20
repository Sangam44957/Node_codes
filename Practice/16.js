// 16.js: Temperature Converter
import http from 'http';

http.createServer((req, res) => {
    let result = '';
    if (req.url.includes('?c=')) {
        const c = req.url.split('c=')[1];
        const f = (c * 9/5 + 32).toFixed(2);
        result = `<h3>Result: ${c}°C = ${f}°F</h3>`;
    }
    if (req.url.includes('?f=')) {
        const f = req.url.split('f=')[1];
        const c = ((f - 32) * 5/9).toFixed(2);
        result = `<h3>Result: ${f}°F = ${c}°C</h3>`;
    }
    res.end(`
<h1>Temperature Converter</h1>
<form action="/?c=" method="GET">
    <input name="c" type="number" placeholder="Enter °C">
    <input type="submit" value="To °F">
</form>
<form action="/?f=" method="GET">
    <input name="f" type="number" placeholder="Enter °F">
    <input type="submit" value="To °C">
</form>
<div>${result}</div>`);
}).listen(3001,()=> console.log("http://localhost:3001"));