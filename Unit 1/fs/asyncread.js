import fs from 'fs'
let filepath= "read.txt"
fs.readFile(filepath,'utf8', function(err,data){
    if(err) console.log(err);
    console.log(data);
})
console.log("this is new")
// either use utf8 for encoding or use console.log(data.tostring())
