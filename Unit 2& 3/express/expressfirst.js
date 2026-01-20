import express from 'express';
const app = express();
app.get('/', (req, res) => {
    res.send("This is some page");
})
app.get('/home',(req,res)=>{
    res.send("This is home page");
})
app.listen(30000,()=>{
    console.log("Server is running at 3000")
})