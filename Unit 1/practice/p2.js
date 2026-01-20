import fs from 'fs'
const constant = 'hello there'
fs.appendFile("p2.txt",constant,(err)=>{
    if(err) return console.log(err);
    fs.renameSync("p2.txt","p2new.txt")
    console.log('renaming done')
})