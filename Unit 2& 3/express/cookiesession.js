import express from 'express';
const app = express();
import cookieParser from 'cookie-parser';
import cookieSession from 'cookie-session';
app.use(cookieParser());
app.use(cookieSession({
    name: 'session',
    keys: ['key1'],
    maxAge: 300000
}))
app.get('/login',(req,res)=>{
    req.session.user = 'Sangam';
    res.send('User Logged In');
})
app.get('/dashboard',(req,res)=>{   
    if(req.session.user){
        res.send(`Welcome to your dashboard, ${req.session.user}`);
    }
    else{
        res.send('Please login to access the dashboard');
    }
})
app.get('/logout',(req,res)=>{
    req.session = null;
    res.send('User Logged Out');
})
app.listen(3000,()=>{
    console.log("Server running on http://localhost:3000");
});
