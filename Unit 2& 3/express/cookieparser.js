import express from 'express'
const app = express()
import cookieParser from 'cookie-parser'
app.use(cookieParser())
app.get('/set',(req,res) =>{
    res.cookie('coursecode','INT222',{maxAge:30000})
    res.send("The cookie is set")
})
app.get('/get',(req,res)=>{
    console.log(req.cookies)
    res.send(req.cookies)
})
app.get('/clear',(req,res)=>{
    res.clearCookie('coursecode')
    res.send('Cookie is deleted')
})
app.listen(3000,()=>{
    console.log("Server running on http://localhost:3000");
})