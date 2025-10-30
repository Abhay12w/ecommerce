import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    parentCategoryName: {
        type: String,
        // required: true
    },

    parentCategoryId: {
        type: String,
        // required: true
    },

    description : {
        type: String,
        required: true
    },
})

const Category = mongoose.model("Category", categorySchema);
export default Category;