import http from 'http';
import fs from 'fs'
const server = http.createServer((req, res) => {
    if(req.url == '/login'){
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.write("<h2 style=color:green>Welcome to login page");
        const longmsg = `User logged in at ${new Date().toLocaleString()}\n`
        fs.appendFile("log.txt",longmsg,(err)=>{
            if(err) return console.log(err)
                console.log(err)
        })
        res.end();
    }
    else if(req.url == '/home'){
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.write("<h2>Welcome to Home page");
        const longmsg = `User logged in at ${new Date().toLocaleString()}\n`
        fs.appendFile("home.txt",longmsg,(err)=>{
            if(err) return console.log(err)
                console.log(err)
        })
        res.end();
    }
    else if(req.url == '/about'){
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.write("<h2>Welcome to About page");
        const longmsg = `User logged in at ${new Date().toLocaleString()}\n`
        fs.appendFile("about.txt",longmsg,(err)=>{
            if(err) return console.log(err)
                console.log(err)
        })
        res.end();
    }
});
server.listen(3000, ()=>{
    console.log("Server is running at the port 3000")
})