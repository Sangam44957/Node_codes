import {Transform} from 'stream'
import fs from 'fs'

const writeStream = fs.createWriteStream("text.txt")
const readstream = fs.createReadStream("text.txt","utf-8")
const upperCaseTranform = new Transform({
    transform(chunk, encoding, callback){
        callback(null,chunk.toString().toUpperCase())
    }
})

process.stdin.pipe(upperCaseTranform).pipe(writeStream)
