import fs from 'fs'
const readstream = fs.createReadStream('test.txt',{encoding:'utf-8', start:0, end:3})
readstream.on('data', (chunk)=>{
    console.log("the data is ",chunk)
})
readstream.on('error', (err)=>{
    console.log("error in reading the file: ",err)
})