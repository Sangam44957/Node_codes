// Question 5a: Factorial Calculator with Error Handling
import http from 'http';
import url from 'url';

function factorial(n) {
    if (n < 0) throw new Error('Negative numbers not allowed');
    if (n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
}

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    
    if (parsedUrl.pathname === '/') {
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end(`
<!DOCTYPE html>
<html>
<head><title>Factorial & Products</title></head>
<body>
    <h2>Factorial Calculator</h2>
    <input type="number" id="num" placeholder="Enter number">
    <button onclick="calcFactorial()">Calculate Factorial</button>
    <div id="factResult"></div>
    
    <hr>
    
    <h2>Products Under $50</h2>
    <select id="category" onchange="filterProducts()">
        <option value="">All Categories</option>
        <option value="electronics">Electronics</option>
        <option value="clothing">Clothing</option>
        <option value="books">Books</option>
    </select>
    <button onclick="loadProducts()">Load Products</button>
    <div id="products"></div>
    
    <script>
        function calcFactorial() {
            const n = document.getElementById('num').value;
            fetch('/factorial?n=' + n)
                .then(r => r.text())
                .then(d => document.getElementById('factResult').innerHTML = d);
        }
        
        function loadProducts() {
            const category = document.getElementById('category').value;
            fetch('/products?category=' + category)
                .then(r => r.text())
                .then(d => document.getElementById('products').innerHTML = d);
        }
        
        function filterProducts() {
            loadProducts();
        }
    </script>
</body>
</html>`);
    } 
    else if (parsedUrl.pathname === '/factorial') {
        try {
            const n = parseInt(parsedUrl.query.n);
            if (isNaN(n)) throw new Error('Invalid input');
            if (n > 20) throw new Error('Number too large');
            
            const result = factorial(n);
            res.writeHead(200, {'Content-Type': 'text/html'});
            res.end(`Factorial of ${n} = ${result}`);
        } catch (error) {
            res.writeHead(400, {'Content-Type': 'text/html'});
            res.end(`Error: ${error.message}`);
        }
    }
    else if (parsedUrl.pathname === '/products') {
        // Mock MongoDB query: db.products.find({"price": {$lt: 50}})
        const mockProducts = [
            {name: 'Phone Case', price: 25, category: 'electronics'},
            {name: 'T-Shirt', price: 30, category: 'clothing'},
            {name: 'Novel', price: 15, category: 'books'},
            {name: 'Headphones', price: 45, category: 'electronics'},
            {name: 'Jeans', price: 40, category: 'clothing'}
        ];
        
        const category = parsedUrl.query.category;
        const filtered = category ? 
            mockProducts.filter(p => p.category === category) : 
            mockProducts;
        
        const html = filtered.map(p => 
            `<div style="border:1px solid #ccc; margin:5px; padding:10px;">
                <h4>${p.name}</h4>
                <p>Price: $${p.price}</p>
                <p>Category: ${p.category}</p>
            </div>`
        ).join('');
        
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end(html || 'No products found');
    }
});

server.listen(3000, () => console.log('Server at http://localhost:3000'));

/* MongoDB Query for Question 5b:
   db.products.find({"price": {$lt: 50}})
   
   With category filter:
   db.products.find({"price": {$lt: 50}, "category": "electronics"})
*/