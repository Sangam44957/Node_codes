import fs from 'fs'
const content = {
    name :"Manoj",
    rollno :89
}
const content1 = JSON.stringify(content);

fs.writeFile('read.txt',content1,'utf-8',(err)=>{
    if(err)return console.log("Error",err);
    console.log("No error");

    fs.readFile('read.txt','utf-8',(err,data)=>{
        if(err)return console.log("error",err);
        const readdata = JSON.parse(data)
        console.log(readdata);
    })
    fs.rename('read.txt','tst.txt',(err)=>{
        if(err)return console.log("Error",err);
        console.log("Rename done");
    })

});
fs.copyFile('tst.txt','copy.txt',(err)=>{
    if(err)return console.log("Error",err);
    console.log("Copy done");
})
