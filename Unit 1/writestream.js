import fs from 'fs'
const writestream = fs.createWriteStream('test.txt')
writestream.write ("this is a writestream")
writestream.end(()=>{
    console.log("Data has been written")
}) 
writestream.on("finish",()=>{
    console.group("no data left to be written")
})
writestream.on("error",(err)=>{
    console.log("error writitng into the file")
})