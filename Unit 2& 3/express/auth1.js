import express from 'express'
import authmiddle from './authmiddle.js'
const app = express()
app.get('/user',authmiddle,(req,res)=>{
    res.send("Welcome admin");
    console.log("Welcome Admin");
})
app.listen(3000, () => {
    console.log('Server running on http://localhost:3000/user');
});