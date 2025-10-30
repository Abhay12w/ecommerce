// import User from '../Models/User'
// const bcrypt = require('bcrypt')
// const jwt = require('jsonwebtoken')
// const create = async(req,res)=>{
//     try{
//         const {name,email, password,mobile,role,token} = req.body
        
//         const existingUser = await User.findOne({email})
//         if(existingUser){
//             res.status(404).json({message: "email already exist"})
//         }
//         const hashedPassword = await bcrypt.hash(password,10)
        
//         const newUser = await new User({
//             name,
//             email,
//             password: hashedPassword,
//             mobile,
//             role,
//             token
//         })
//         await newUser.save()
//         res.status(201).json({newUser})
//     } catch (error) {
//         res.status(500).json(error.message)
//     }

// }

// const login = async(req,res)=> {
//     try{
//         const { email,password} = req.body;
//         const user = await User.findOne({email})
//         if (!user) {
//             res.status(404).json({message: "user not found"})
//         }
//         const passwordMatch = await bcrypt.compare(password,user.password);
        
//         if(!passwordMatch) {
//             res.status(401).json({message: "invalid credentials"})
//         }
//         const token = jwt.sign(
//             {id: user.id, role: user.role},
//             "jviusdvu",
//             { expiresIn: "10h"}
//         );
//         user.token = token;
//         // console.log(token);
//         await user.save();

//         res.json({message:"login successfull",token,user:{
//             _id: user._id,
//         name: user.name,
//         email: user.email,
//         role: user.role
//         }})
//     } catch (error) {
//         res.status(500).json({message: error.message})
//     }
// };

// module.exports = {create, login}

import User from '../Models/User.js';
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// ✅ Register (Create) User
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, mobile, role } = req.body;

    // check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create new user
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      mobile,
      role,
    });

    await newUser.save();
    res.status(201).json({ message: "User registered successfully", user: newUser });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error", error });
  }
};

// ✅ Login User
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // check if user exists
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    // compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password" });

    // create JWT token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      "mySecretKey", // replace with process.env.JWT_SECRET in production
      { expiresIn: "7d" }
    );

    // optionally save token in DB
    user.token = token;
    await user.save();

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error", error });
  }
};
