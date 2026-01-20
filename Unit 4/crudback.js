import express from "express";
const app = express();
import path from 'path';
import {fileURLToPath} from 'url'
import { dirname } from "path";
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename)
import mongoose from "mongoose";
mongoose.connect("mongodb://localhost:27017/shop")
const productSchema = new mongoose.Schema({
    name:String,
    price:Number
})
const Product = mongoose.model("product",productSchema)
app.use(express.json());
app.use(express.urlencoded({extended:true}));   