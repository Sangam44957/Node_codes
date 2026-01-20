// Question 4: a. Create a Node.js script to read data from a text file named "notes.txt". 
// Perform text analysis by counting the number of words, sentences, and paragraphs in the file, and display the results.
// b. In MongoDB, write a query to find all documents in the "tasks" collection where the "status" field is set to "pending". 
// Implement a frontend interface to display these pending tasks

import http from 'http';
import { MongoClient } from 'mongodb';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let db;

// Part a: Text Analysis Function
function analyzeText(text) {
    const words = text.trim().split(/\s+/).filter(word => word.length > 0).length;
    const sentences = text.split(/[.!?]+/).filter(sentence => sentence.trim().length > 0).length;
    const paragraphs = text.split(/\n\s*\n/).filter(paragraph => paragraph.trim().length > 0).length;
    
    return { words, sentences, paragraphs };
}

const server = http.createServer(async(req, res) => {
    const { method, url } = req;
    res.setHeader('Content-Type', 'application/json');
    
    const col = db.collection('tasks');

    if (method === 'GET' && url === '/') {
        res.setHeader('Content-Type', 'text/html');
        res.end(fs.readFileSync(path.join(__dirname, 'pending-tasks.html')));
    }
    // Part a: Text analysis endpoint
    else if (method === 'GET' && url === '/analyze') {
        try {
            const text = fs.readFileSync(path.join(__dirname, 'notes.txt'), 'utf8');
            const analysis = analyzeText(text);
            res.end(JSON.stringify(analysis));
        } catch (error) {
            res.statusCode = 404;
            res.end(JSON.stringify({error: 'notes.txt not found'}));
        }
    }
    // Part b: Get pending tasks
    else if (method === 'GET' && url === '/pending-tasks') {
        const pendingTasks = await col.find({status: 'pending'}).toArray();
        res.end(JSON.stringify(pendingTasks));
    }
    else {
        res.statusCode = 404;
        res.end(JSON.stringify({msg: 'Not found'}));
    }
});

const start = async() => {
    const client = new MongoClient('mongodb://localhost:27017');
    await client.connect();
    db = client.db('taskdb');
    
    const col = db.collection('tasks');
    await col.deleteMany({});
    await col.insertMany([
        {title: 'Review code', status: 'pending'},
        {title: 'Write tests', status: 'completed'},
        {title: 'Deploy app', status: 'pending'}
    ]);
    
    server.listen(3000, () => console.log('Server: http://localhost:3000'));
};

start();