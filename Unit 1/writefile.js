import fs from 'fs'
const content= "additional 123456 data"
//async write
fs.writeFile('writefile.txt', content, {encoding:'utf-8',flag:'a'}, (err)=>{
    if(err) return console.log(err);
    console.log("no error")
    //async read
    fs.readFile('writefile.txt','utf-8', function(err,data){
        if(err) console.log(err);
        console.log(data);
    })
    //sync read
    let data = fs.readFileSync('writefile.txt','utf8')
    console.log(data)
})
//this is a sync read as there is a async write above so it will wait for the task to complete so sync will work first then the async.
let data = fs.readFileSync('writefile.txt','utf8')
console.log(data)