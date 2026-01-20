// Build a Node.js program that reads console input ,converts it to uppercase using a Transform stream,
//  and then writes it to a file then reads and prints the file contents.

import fs from "fs";
import { Transform } from "stream";

const uppercaseTransform = new Transform({
  transform(chunk,encoding,callback){
    const upper = chunk.toString().toUpperCases();
    callback(null,upper);
  }
});

process.stdout.write("Enter some text: ");
process.stdin.once("data",(data)=>{
  const writeStream = fs.createReadStream("data1.txt");

  uppercaseTransform.write(data);
  uppercaseTransform.pipe(writeStream);
});

  writeStream.on("finish",()=>{
    fs.readFile("data.txt","utf8",(err,fileData)=>{
      if(err) throw err;
      console.log("File Content:",fileData);
    });
  });
  console.log("File Content:",fileData);