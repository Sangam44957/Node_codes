import {gzip , gunzip, Z_ASCII} from 'zlib'
const data = "this is node js class"
gzip(data, (err, buffer)=>{
    if(err) return console.log(err)
    console.log(buffer.toString('base64'))
gunzip(buffer, (err, buffer)=>{
    if(err) return console.log(err)
    console.log(buffer.toString())
})
})