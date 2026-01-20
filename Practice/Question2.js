import http from 'http';
import { MongoClient } from 'mongodb';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let db;

const server = http.createServer(async (req, res) => {
    const { method, url } = req;
    res.setHeader('Content-Type', 'application/json');
    
    const col = db.collection('inventory');

    // Part(a): CRUD Routes
    if (method === 'GET' && url === '/') {
        res.setHeader('Content-Type', 'text/html');
        res.end(fs.readFileSync(path.join(__dirname, 'inventory.html')));
    }
    else if (method === 'GET' && url === '/products') {
        const data = await col.find({}).toArray();
        res.end(JSON.stringify(data));
    }
    else if (method === 'POST' && url === '/products') {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', async () => {
            const productData = JSON.parse(body);
            await col.insertOne(productData);
            res.end(JSON.stringify({ msg: 'Product created' }));
        });
    }
    else if (method === 'PUT' && url === '/update') {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', async () => {
            const { product, quantity } = JSON.parse(body);
            // Part(b): MongoDB Update Query
            await col.updateOne(
                { product: product },
                { $set: { quantity: quantity } }
            );
            res.end(JSON.stringify({ msg: 'Updated' }));
        });
    }
    else if (method === 'DELETE' && url === '/delete') {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', async () => {
            const { product } = JSON.parse(body);
            await col.deleteOne({ product: product });
            res.end(JSON.stringify({ msg: 'Product deleted' }));
        });
    }
    else {
        res.statusCode = 404;
        res.end(JSON.stringify({ msg: 'Not Found' }));
    }
});

const start = async () => {
    const client = new MongoClient('mongodb://localhost:27017');
    await client.connect();
    db = client.db('storedb');
    
    // Add sample data
    const col = db.collection('inventory');
    await col.deleteMany({});
    await col.insertMany([
        { product: 'Laptop', quantity: 10 },
        { product: 'Phone', quantity: 25 }
    ]);
    
    server.listen(3000, () => console.log('Server: http://localhost:3000'));
};

start();