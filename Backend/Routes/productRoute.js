import express from "express";


import  {createProduct,getAllProducts,getProductById,deleteProduct,uploadImages,getProductByCatId,getProductsByCatName}  from "../Controller/product.js";
import upload from '../middleware/multer.js'
const productRoute = express.Router()

productRoute.post("/create", createProduct);
productRoute.get("/", getAllProducts);
productRoute.get('/getProductsByCatName/:catName',getProductsByCatName);
productRoute.get("/getProductById/:id", getProductById);
productRoute.get("/getProductByCatId/:id", getProductByCatId);
productRoute.delete("/:id", deleteProduct);
productRoute.post('/uploadImages',upload.array('images'),uploadImages)

export default productRoute;
