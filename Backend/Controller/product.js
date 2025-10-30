import Product from '../Models/Product.js'
import { v2 as cloudinary } from 'cloudinary'
import fs from 'fs';

cloudinary.config({
  cloud_name: "dch2shi4w",
  api_key: "368925883177695",
  api_secret: "NwU5hUxabXUjzsxPer0T8jLP0o4",
  secure: true
});

var imagesArr = []
export const uploadImages = async (req, res) => {

  try {
    imagesArr = []

    const images = req.files;
    // console.log(images)



    const options = {
      use_filename: true,
      unique_filename: false,
      overwrite: false
    };

    for (let i = 0; i < images.length; i++) {
      const img = await cloudinary.uploader.upload(images[i].path, options);
      imagesArr.push(img.secure_url);
      fs.unlinkSync(images[i].path);
      //fs.unlinkSync - deletes the image from loca device after it gets uploaded on cloud

    }

    return res.status(200).json({ images: imagesArr });


  } catch (err) {
    console.error(err);

    return res.status(500).json(err.message)
  }

}

// ✅ Create a new product
export const createProduct = async (req, res) => {
  try {
    const { name, categoryName, categoryId, price, size, images } = req.body;



    // Check if product already exists
    const existingProduct = await Product.findOne({ name });
    if (existingProduct) {
      return res.status(400).json({ message: "Product already exists" });
    }

    // Create new product
    const newProduct = new Product({
      name,
      categoryName,
      categoryId,
      price,
      size,
      images
    });

    await newProduct.save();
    res.status(201).json({
      message: "Product created successfully",
      product: newProduct,
    });
  } catch (error) {
    console.error("Error creating product:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

// get products by category name

export const getProductsByCatName = async (req, res) => {
  try {
    const categoryName = req.params.catName; 
    console.log(categoryName)// or req.query.name depending on your route
    const products = await Product.find({ categoryName:categoryName });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "Error fetching products by category name", error });
  }
};


// ✅ Get all products
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

// ✅ Get a single product by ID
export const getProductByCatId = async (req, res) => {
  try {
    const categoryId = req.params.id;

    const products = await Product.find({ categoryId: categoryId });

    if (!products || products.length === 0) {
      return res.status(404).json({ message: "No products found in this category" });
    }

    res.status(200).json(products);
  } catch (error) {
    console.error("Error fetching product:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

///// Get Product By Id 

export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(id)
    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
  } catch (error) {
    console.error("Error fetching product:", error);
    res.status(500).json({ message: "Server error", error });
  }
};
// ✅ Delete a product
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).json({ message: "Server error", error });
  }
};



