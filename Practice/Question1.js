/*
Question 1: 
a. Develop a Node.js script that reads data from a CSV file named "employees.csv". 
   Parse the CSV data, perform basic data validation, such as checking for missing fields, 
   and then insert the validated data into a MongoDB collection named "employees".

b. In MongoDB, write a query to find all employees with salaries greater than $50,000 
   and sort them in descending order based on their salary. Display the names and 
   salaries of these employees in the frontend.
*/

import express from 'express';
import { MongoClient } from 'mongodb';
import fs from 'fs';
import csv from 'csv-parser';

const app = express();              
 const mongoUrl = 'mongodb://localhost:27017';
const dbName = 'companydb';
let db;

app.use(express.static('public'));

// Validation function
const validateEmployee = (emp) => {
    const errors = [];
    if (!emp.name || emp.name.trim() === '') errors.push("Name missing");
    if (!emp.email || emp.email.trim() === '') errors.push("Email missing");
    if (!emp.department || emp.department.trim() === '') errors.push("Department missing");
    if (!emp.salary || isNaN(emp.salary)) errors.push("Salary missing/invalid");
    
    return { isValid: errors.length === 0, errors };
};

// Import CSV data
app.get('/import', (req, res) => {
    const validRecords = [];
    const invalidRecords = [];

    fs.createReadStream('employees.csv')
        .pipe(csv())
        .on('data', (row) => {
            const validation = validateEmployee(row);
            
            if (validation.isValid) {
                validRecords.push({
                    name: row.name.trim(),
                    email: row.email.trim(),
                    department: row.department.trim(),
                    salary: parseFloat(row.salary)
                });
            } else {
                invalidRecords.push({ ...row, errors: validation.errors });
            }
        })
        .on('end', async () => {
            const collection = db.collection('employees');
            await collection.deleteMany({});
            
            if (validRecords.length > 0) {
                await collection.insertMany(validRecords);
            }
            
            res.json({
                message: `Imported ${validRecords.length} valid records, ${invalidRecords.length} invalid records`,
                invalidRecords
            });
        });
});

// Get high salary employees (>$50,000)
app.get('/high-salary', async (req, res) => {
    const collection = db.collection('employees');
    
    const employees = await collection
        .find({ salary: { $gt: 50000 } })
        .sort({ salary: -1 })
        .project({ name: 1, salary: 1, _id: 0 })
        .toArray();
    
    res.json(employees);
});

// Start server
const startServer = async () => {
    const client = new MongoClient(mongoUrl);
    await client.connect();
    console.log('MongoDB connected');
    
    db = client.db(dbName);
    
    app.listen(3000, () => {
        console.log('Server running on http://localhost:3000');
    });
};

startServer();