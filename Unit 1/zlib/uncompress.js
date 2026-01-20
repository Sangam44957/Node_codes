import zlib from 'zlib'
import fs from 'fs'
const readstream = fs.createReadStream("test.txt.gz")
const writestream = fs.createWriteStream("testunc.txt")
const gunzip = zlib.createGunzip()
readstream.pipe(gunzip).pipe(writestream)