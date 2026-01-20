// Question 3: a. Develop a Node.js script to implement managing a list of tasks.
//  Allow users to add, list, update, and delete // tasks from a MongoDB database.
// b. In MongoDB, write a query to delete completed tasks from the "tasks" collection. 
// Implement a frontend interface to display the list of tasks and provide an option to delete completed tasks.

import http from 'http';
import { MongoClient, ObjectId } from 'mongodb';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let db;
const server = http.createServer(async(req, res) => {
    const{ method, url } = req;
    res.setHeader('Content-Type', 'application/json');
    
    const col = db.collection('tasks');

    if (method === 'GET' && url === '/') {
        res.setHeader('Content-Type', 'text/html');
        res.end(fs.readFileSync(path.join(__dirname, 'tasks.html')));
    }
    else if (method === 'GET' && url === '/tasks') {
        const data = await col.find({}).toArray();
        res.end(JSON.stringify(data));
    }
    else if (method === 'POST' && url === '/tasks') {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', async() => {
            const taskData = JSON.parse(body);
            await col.insertOne(taskData);
            res.end(JSON.stringify({msg: 'Task added'}));
        });
    }
    else if (method === 'PUT' && url === '/tasks') {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', async() => {
            const { id, ...updates } = JSON.parse(body);
            await col.updateOne({_id: new ObjectId(id)}, {$set: updates});
            res.end(JSON.stringify({msg: 'Task updated'}));
        });
    }
    else if (method === 'DELETE' && url === '/tasks') {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', async() => {
            const { id } = JSON.parse(body);
            await col.deleteOne({_id: new ObjectId(id)});
            res.end(JSON.stringify({msg: 'Task deleted'}));
        });
    }
    // Part b: Delete completed tasks
    else if (method === 'DELETE' && url === '/completed') {
        await col.deleteMany({completed: true});
        res.end(JSON.stringify({msg: 'Completed tasks deleted'}));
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
        {title: 'Learn Node.js', completed: false},
        {title: 'Complete assignment', completed: true}
    ]);
    
    server.listen(3000, () => console.log('Server: http://localhost:3000'));
};

start();