import mongoose, { mongo } from "mongoose";
mongoose.connect ("mongodb://localhost:27017/shop")
const productSchema = new mongoose.Schema({
    name:String,
    price:Number
})
const saveInDB = async()=>{
    const Product  = mongoose.model("product",productSchema)
    let data = new Product({name:"Laptop",price:45000})
    let result = await data.save()
    console.log(result)
}
saveInDB()