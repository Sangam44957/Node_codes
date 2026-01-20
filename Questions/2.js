// Build a CLI tool using Node.js REPL that processes user input and sends results to a front-end UI via a local server.
// tool.js  (run this file)
import repl from 'repl';
import http from 'http';

let lastResult = null;

// HTTP server to show lastResult on a web page
const server = http.createServer((req, res) => {
  if (req.url === '/result') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ result: lastResult }));
  } else {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
      <h2>REPL Last Result:</h2>
      <pre id="res"></pre>
      <script>
        setInterval(() => {
          fetch('/result').then(r => r.json()).then(d => {
            document.getElementById('res').innerText = JSON.stringify(d);
          });
        }, 1000);
      </script>
    `);
  }
});
server.listen(4000);

// REPL CLI
const r = repl.start('calc> ');
r.context.add = (a, b) => {
  lastResult = a + b;
  return lastResult;
};
