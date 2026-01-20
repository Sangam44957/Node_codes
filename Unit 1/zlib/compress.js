import zlib from 'zlib'
import fs from 'fs'
const readstream = fs.createReadStream("test.txt")
const writestream = fs.createWriteStream("test.txt.gz")
const gzip = zlib.createGzip()
readstream.pipe(gzip).pipe(writestream)