// Create a program that compresses and decompresses data using Zlib and show the file size difference on a front-end page.// server.js
import http from 'http';
import fs from 'fs';
import zlib from 'zlib';

const compressFile = () => {
  const gzip = zlib.createGzip();
  fs.createReadStream('input.txt')
    .pipe(gzip)
    .pipe(fs.createWriteStream('input.txt.gz'));
};

const decompressFile = () => {
  const gunzip = zlib.createGunzip();
  fs.createReadStream('input.txt.gz')
    .pipe(gunzip)
    .pipe(fs.createWriteStream('output.txt'));
};

compressFile();
decompressFile();

const server = http.createServer((req, res) => {
  if (req.url === '/sizes') {
    const normal = fs.statSync('input.txt').size;
    const zipped = fs.statSync('input.txt.gz').size;

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ normal, zipped }));
  } else {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
      <h2>File Size Difference</h2>
      <pre id="out"></pre>
      <script>
        fetch('/sizes').then(r => r.json()).then(d => {
          document.getElementById('out').innerText =
            "Original: " + d.normal + " bytes\\nCompressed: " + d.zipped + " bytes";
        });
      </script>
    `);
  }
});

server.listen(3000);
