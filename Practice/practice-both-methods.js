// Method 1: Using ?c and ?f only (your way)
import http from 'http';

const server = http.createServer((req,res)=>{
    let result = '';
    
    if(req.url.includes('?c')){
        const c = req.url.split('?c')[1]; // Gets the value after ?c
        const f = (c * 9/5 + 32).toFixed(2);
        result = `<h3>Result: ${c}°C = ${f}°F</h3>`;
    }
    if(req.url.includes('?f')){
        const f = req.url.split('?f')[1]; // Gets the value after ?f
        const c = ((f - 32) * 5/9).toFixed(2);
        result = `<h3>Result: ${f}°F = ${c}°C</h3>`;
    }
    
    res.end(`
        <h2>Temperature Converter</h2>
        <form method='GET' action='/?c'>
            <input name='c' type='number' placeholder='Celsius'>
            <input type='submit' value='C to F'>
        </form>
        <form method='GET' action='/?f'>
            <input name='f' type='number' placeholder='Fahrenheit'>
            <input type='submit' value='F to C'>
        </form>
        <div>${result}</div>
    `);
});
server.listen(3002,()=>console.log('http://localhost:3002'));

/* 
Method 2: Using ?c= and ?f= (standard way)
- URL becomes: /?c=25 or /?f=77
- More standard and clear

Method 1: Using ?c and ?f only (your way)  
- URL becomes: /?c25 or /?f77
- Works but less standard

Both work! Choose what you prefer for exam.
*/