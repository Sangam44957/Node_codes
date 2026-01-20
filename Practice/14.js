// 14.js: Armstrong Numbers
import http from 'http';

http.createServer((req, res) => {
    let result = '';
    if (req.url.includes('?n=')) {
        const limit = req.url.split('n=')[1];
        let armstrong = [];
        for(let i = 1; i <= limit; i++) {
            let sum = 0, temp = i, digits = i.toString().length;
            while(temp > 0) {
                sum += Math.pow(temp % 10, digits);
                temp = Math.floor(temp / 10);
            }
            if(sum === i) armstrong.push(i);
        }
        result = `<h3>Armstrong numbers up to ${limit}: ${armstrong.join(', ')}</h3>`;
    }
    res.end(`
<h1>Armstrong Numbers</h1>
<form action="/?n=" method="GET">
    <input name="n" type="number" placeholder="Enter limit">
    <input type="submit" value="Find">
</form>
<div>${result}</div>`);
}).listen(3001);