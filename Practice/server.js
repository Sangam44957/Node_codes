import express from 'express';
import { MongoClient } from 'mongodb';
import fs from 'fs';
import csv from 'csv-parser';

const app = express();
const PORT = 3000;
const mongourl = 'mongodb://localhost:27017';
const dbName = 'companydb';

let db;

app.use(express.static('public'));

// Validation Function (FIXED)
const ValidateEmployee = (emp) => {
    const error = [];

    // FIXED: Added ! (NOT operator) and trim() with parentheses
    if (!emp.name || emp.name.trim() === '') {
        error.push("Name Missing");
    }
    if (!emp.email || emp.email.trim() === '') {
        error.push("Email Missing");
    }
    if (!emp.department || emp.department.trim() === '') {
        error.push("Department Missing");
    }
    if (!emp.salary || isNaN(emp.salary)) {
        error.push("Salary Missing");
    }

    return {
        isValid: error.length === 0,
        error
    };
};

// Route: Import CSV
app.get('/import', (req, res) => {
    const validRecords = [];
    const invalidRecords = [];

    // FIXED: Correct filename 'employees.csv'
    fs.createReadStream('employees.csv')
        .pipe(csv())
        .on('data', (row) => {
            const result = ValidateEmployee(row);

            if (result.isValid) {
                validRecords.push({
                    name: row.name.trim(),
                    email: row.email.trim(),
                    department: row.department.trim(),
                    salary: parseFloat(row.salary)  // FIXED: row.salary not salary
                });
            } else {
                invalidRecords.push(row);
                console.log("Invalid", row, result.error);
            }
        })
        .on('end', async () => {
            const collection = db.collection('employees');
            await collection.deleteMany({});

            // FIXED: validRecords.length not validRecords
            if (validRecords.length > 0) {
                await collection.insertMany(validRecords);
            }

            res.send(`Inserted: ${validRecords.length}, Invalid: ${invalidRecords.length}`);
        });
});

// Route: High Salary (FIXED)
app.get('/high-salary', async (req, res) => {
    const collection = db.collection('employees');

    // FIXED: employees variable name consistency
    const employees = await collection
        .find({ salary: { $gt: 50000 } })
        .sort({ salary: -1 })
        .project({ name: 1, salary: 1, _id: 0 })  // FIXED: _id not id
        .toArray();

    res.json(employees);
});

// Start Server
const start = async () => {
    const client = new MongoClient(mongourl);
    await client.connect();
    console.log('MongoDB Connected');
    
    db = client.db(dbName);
    
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
};

start();