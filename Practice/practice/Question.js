// Write a program to append  the string "Hello there" into a file named "data.txt" asynchronusly  
// Now , rename this file to "newdata.txt" synchronusly.


import fs from 'fs'
const content = "Hello there";

fs.appendFile('data.txt',content,'utf-8',(err)=>{
    if(err)return console.log("Append Error",err);
    console.log("No error");

    fs.renameSync('data.txt','newdata.txt')
    console.log("Rename done");

});


