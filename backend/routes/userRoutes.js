
const express = require('express');
const route = express.Router();
const userController= require('../controller/userController.js');

route.post("/uploadproduct", userController.UploadProduct);
route.post("/userRegister", userController.userRegister);
route.post("/userLogin", userController.userLogin);
route.get("/getproducts", userController.getproducts);


module.exports = route;