import express from 'express';
const PORT = 5000
import mongoose from 'mongoose'
import cors from 'cors'




////////////////////////////////////////////////////////////////
import userRoutes from './Routes/userRoutes.js';
import categoryRoute from './Routes/categoryRoute.js'
import productRoute from './Routes/productRoute.js'
///////////////////////////////////////////////////////////////

const app = express()
app.use(express.json())
app.use(cors());

////////////////////////////////////////////////////////////
app.use("/api/users",userRoutes)
app.use("/api/category",categoryRoute)
app.use("/api/product",productRoute)
/////////////////////////////////////////////////////////////////

app.listen(PORT,() => {
    console.log(`App is listening on ${PORT}`)
})

mongoose.connect("mongodb+srv://abhaykoundal52_db_user:abhay4949@cluster0.yhgdfsc.mongodb.net/RalphLauren?retryWrites=true&w=majority")

const db = mongoose.connection;
db.on('connected',() =>{
    console.log("MOngoDB is connected")
} )

db.on("disconnected", () => {
    console.log("MongoDB is Dissconnected")
})

db.on('error', () => {
    console.log("mongoDB having error")
})    