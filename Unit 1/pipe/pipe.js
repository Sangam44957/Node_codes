import fs, { WriteStream } from 'fs'
const readstream = fs.createReadStream('input.txt')
const writeStream = fs.createWriteStream('output.txt')