import {Transform} from 'stream'
const upperCaseTranform = new Transform({
    transform(chunk, encoding, callback){
        callback(null,chunk.toString().toUpperCase())
    }
})
process.stdin.pipe(upperCaseTranform).pipe(process.stdout)