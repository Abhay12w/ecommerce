import mongoose from "mongoose"

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    categoryName: {
        type: String,
        required: true
    },

    categoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true
    },

    price: {
        type: Number,
        required: true
    },
    
    size: {
        type: String
        // required: true
    },

    images: [
        {
            type: String,
            required: true
        }
    ],
})

const Product = mongoose.model("Product", productSchema)
export default Product