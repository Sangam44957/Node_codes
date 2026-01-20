import express from 'express'
const app = express();
app.use(express.json());
import mongoose from 'mongoose';
mongoose.connect('mongodb://localhost:27017/shop')
const productSchema = new mongoose.Schema({
    name:String,
    price:Number
})
const Product = mongoose.model("product",productSchema)
app.post("/product",async(req,res)=>{
    let data = Product({name:req.body,price:req.body})
    let result = await data.save()
    res.send(result)
    })
app.listen(3000);