// Q5a: MongoDB House collection with sorting
// Install: npm install mongodb

import { MongoClient } from 'mongodb';

const client = new MongoClient('mongodb://localhost:27017');

async function run() {
    await client.connect();
    const db = client.db('houseDB');
    const houses = db.collection('House');

    // Add multiple house documents
    await houses.insertMany([
        { Hno: 101, rooms: 3, furniture: 'Yes', rent: 15000 },
        { Hno: 102, rooms: 2, furniture: 'No', rent: 12000 },
        { Hno: 103, rooms: 4, furniture: 'Yes', rent: 20000 },
        { Hno: 104, rooms: 1, furniture: 'No', rent: 8000 }
    ]);

    // Sort by rent in ascending order and display
    const sortedHouses = await houses.find().sort({ rent: 1 }).toArray();
    console.log('Houses sorted by rent (ascending):');
    sortedHouses.forEach(house => console.log(house));

    await client.close();
}

run().catch(console.error);