import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  head: String,
  image: String,
  name: String,

  price: String,    
  oldprice: String,   

  thumb1: String,
  thumb2: String,
  thumb3: String,
  thumb4: String,
});

const Product = mongoose.model("Product", productSchema);
export default Product;
