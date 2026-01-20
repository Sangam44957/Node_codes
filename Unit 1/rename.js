import fs from 'fs'
const constant = "this is a data "
// this will create the file if the file is not available and it will add the data to the existing data
fs.appendFile('appendfile.txt',constant,'utf-8',(err)=>{
    if(err) return console.log(err);
    console.log("no error")
    let data = fs.readFileSync('appendfile.txt','utf8')
    console.log(data)
})