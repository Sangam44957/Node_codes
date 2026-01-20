// Q7a: MongoDB Car collection with employee salary query
// Install: npm install mongodb

import { MongoClient } from 'mongodb';

const client = new MongoClient('mongodb://localhost:27017');

async function run() {
    await client.connect();
    const db = client.db('carDB');
    const cars = db.collection('Car');

    // Add multiple car documents with employee data
    await cars.insertMany([
        { Model: 'Civic', Company: 'Honda', Mileage: 15, Color: 'White', Owner: { name: 'John', salary: 55000 }},
        { Model: 'Corolla', Company: 'Toyota', Mileage: 18, Color: 'Blue', Owner: { name: 'Jane', salary: 45000 }},
        { Model: 'Accord', Company: 'Honda', Mileage: 14, Color: 'Black', Owner: { name: 'Bob', salary: 65000 }},
        { Model: 'Camry', Company: 'Toyota', Mileage: 16, Color: 'Red', Owner: { name: 'Alice', salary: 40000 }}
    ]);

    // Query employees with salary > 50000
    const highSalaryCars = await cars.find({ 'Owner.salary': { $gt: 50000 }}).toArray();
    
    console.log('Cars owned by employees with salary > 50000:');
    highSalaryCars.forEach(car => {
        console.log(`${car.Owner.name} (Salary: ${car.Owner.salary}) owns ${car.Model} - ${car.Company}`);
    });

    await client.close();
}

run().catch(console.error);