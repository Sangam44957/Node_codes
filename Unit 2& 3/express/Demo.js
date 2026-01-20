import express from 'express';
const app = express();
import cookieSession from 'cookie-session';
app.use(cookieSession({
    name: 'visitSession',
    keys: ['secret key'],
    maxAge : 24*60*60*1000
}))
app.get('/',(req,res)=>{
    if(req.session.visit){
        req.session.visit++;
    }else{
        req.session.visit = 1;
    }
    res.send(`

        <h1> Welcome to the page</h1>
        <p> You have visited this page <strong>${req.session.visit}</strong></p>
        <a href = '/reset'>Reset</a> 
        
    `)
})
app.get('/reset',(req,res)=>{
    req.session = null;
    res.send('<a href = "/" >GO back simon</a>')
})

app.listen(3000,()=>{
    console.log('server is running at http://localhost:3000');
})