import express, { Router } from "express"

import { createCategory,deleteCategory,getAllCategories,getCategoryById } from "../Controller/category.js";

const categoryRoute = express.Router();

categoryRoute.post("/create", createCategory);
categoryRoute.get("/", getAllCategories);
categoryRoute.get("/:id", getCategoryById);
categoryRoute.delete("/:id", deleteCategory);

export default categoryRoute;