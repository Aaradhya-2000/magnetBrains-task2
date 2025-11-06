const Product = require("../model/productModel")
const User = require("../model/userModel")
const jwt = require('jsonwebtoken');
const UploadProduct = async(req, res) => {
  const{ name, description, price } = req.body;
  const product = await Product.create({
    name:name,
    description:description,
    price:price
  })
  await product.save();
    res.status(201).json({message:"Product Uploaded Successfully"})
}
const getproducts = async(req, res) => {
    const products = await Product.find();
    res.status(200).send({msg:"Products fetched successfully", product:products});
}
const userRegister = async(req, res) => {
  const{ name, email, password } = req.body;
   const user = await User.create({
    name:name,
    email:email,
    password:password
  })
  await user.save();
    res.status(201).json({message:"User Registered Successfully"})
}  
const userLogin = async(req, res) => {
    const{ email, password } = req.body;
    const user = await User.findOne({ email:email });
    if(!user){
        return res.status(404).json({message:"User not found"});
    }   
    // console.log(user)   
    // res.send("OKK")     
    if(user.password !== password){
        return res.status(401).json({message:"Invalid Credentials"});
    }   
    const token = jwt.sign({ id: user._id, email: user.email }, 'Aaradhya',{ expiresIn: '1h' });
    res.status(200).json({message:"Login Successful", token:token});
        
}
module.exports = { 
    UploadProduct,
    getproducts,
    userRegister,
    userLogin

 };