// Q2b: Node.js application with writable stream for prime numbers

import fs from 'fs';

function isPrime(num) {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

const writeStream = fs.createWriteStream('sample.txt');

writeStream.write('Prime numbers up to 100:\n');

for (let i = 2; i <= 100; i++) {
    if (isPrime(i)) {
        writeStream.write(i + ' ');
    }
}

writeStream.end('\n');

writeStream.on('finish', () => {
    console.log('Task Completed');
});