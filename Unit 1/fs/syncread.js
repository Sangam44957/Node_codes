import fs from 'fs'
let filename = 'read.txt'
let data = fs.readFileSync(filename,'utf8')
console.log(data)
console.log("this is new")


