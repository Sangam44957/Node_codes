import express from 'express';
const app = express();
import session from 'express-session';
app.use(session({
    secret  : 'mysecretkey',
    saveUninitialized: false,
    resave: false,
    cookie: { maxAge: 300000 }
}));
app.get('/login',(req,res)=>{
    req.session.user = {username: 'Sangam',role: 'admin'};
    res.send('User Logged In');
});

app.get('/dashboard',(req,res)=>{
    if(req.session.user){
        res.send(`Welcome to your dashboard, ${req.session.user.username}`);
    }
    else{
        res.send('Please login to access the dashboard');
    }
});

app.get('/logout',(req,res)=>{
    req.session.destroy((err) => {
        if (err) {
            res.send('Error logging out');
        } else {
            res.send('User Logged Out');
        }
    });
});

app.listen(3000,()=>{
    console.log("Server running on http://localhost:3000");
}); 
