import mongoose from 'mongoose';
const userSchema = new mongoose.Schema({
   
    //     type: String,
    //     default: "https://icon-library.com/images/anonymous-avatar-icon/anonymous-avatar-icon-25.jpg"
     name:{
        type: String,
        required: true
    },

    email:{
        type: String,
        required: true
    },

    password:{
        type: String,
        required: true
    },

      mobile: {
        type: Number,
       required: true
    },
    
    role:{
        type: String,
        enum: ["user", "admin", "seller"],
        default: "user"
    },
    
    token:{
        type:String
    }
    
})            //{ timestamps: true })  ????

const User = mongoose.model("User", userSchema);
export default User;