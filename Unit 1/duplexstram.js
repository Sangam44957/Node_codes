import fs, { write } from 'fs'

const writestream = fs.createWriteStream('text.txt')
writestream.write("this is a duplex stream")
writestream.end(() => {
    console.log("end of writestream")
})

const readstream = fs.createReadStream('text.txt', { encoding: 'utf-8', start: 0 })
readstream.on('data', (chunk) => {
    console.log("data is read : ", chunk)
})
