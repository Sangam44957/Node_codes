// Q2a: Express application for arithmetic operations with URL params

import express from 'express';

const app = express();

app.get('/', (req, res) => {
    res.send(`
        <h2>Arithmetic Calculator</h2>
        <input type="number" id="num1" placeholder="First number">
        <input type="number" id="num2" placeholder="Second number">
        <button onclick="calculate()">Calculate</button>
        <div id="result"></div>
        <script>
            function calculate() {
                const num1 = document.getElementById('num1').value;
                const num2 = document.getElementById('num2').value;
                if (num1 && num2) {
                    fetch('/calc/' + num1 + '/' + num2)
                        .then(r => r.text())
                        .then(data => document.getElementById('result').innerHTML = data);
                }
            }
            
        </script>
    `);
});

app.get('/calc/:num1/:num2', (req, res) => {
    const { num1, num2 } = req.params;
    const a = parseFloat(num1);
    const b = parseFloat(num2);
    
    const results = `
        <h3>Results:</h3>
        Addition: ${a} + ${b} = ${a + b}<br>
        Subtraction: ${a} - ${b} = ${a - b}<br>
        Multiplication: ${a} × ${b} = ${a * b}<br>
        Division: ${a} ÷ ${b} = ${b !== 0 ? a / b : 'Cannot divide by zero'}
    `;
    
    res.send(results);
});

app.listen(3000, () => console.log('Server: http://localhost:3000'));