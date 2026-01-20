import fs from 'fs'
const constant = {
    name: "Manoj",
    rollno: 5
}
const constant2 = JSON.stringify(constant)//stringify(data,null,space)
fs.appendFile('p1.txt', constant2 ,'utf-8',(err)=>{
    if(err) return console.log(err);
    console.log('no err')
    fs.readFile('p1.txt','utf-8', (err,data)=>{
            if(err) return console.log(err);
            const readdata =JSON.parse(data)
            console.log(readdata);
    })
    fs.rename('p1.txt','renamed.txt',(err)=>{
        if(err) return console.log(err);
        console.log('renaming done')
    })
})
fs.copyFile('renamed.txt','copied.txt',(err)=>{
    if(err) return console.log(err);
    console.log('copied')
})