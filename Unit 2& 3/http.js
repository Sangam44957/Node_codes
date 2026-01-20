import http from 'http';

const server = http.createServer((req, res) => {
    res.end("<h1 style=color:red> Hello Server </h1>");
});
server.listen(3000,()=>{
    console.log("Server is running at port 3000");
});