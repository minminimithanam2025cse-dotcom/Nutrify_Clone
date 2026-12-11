//step 5
const { default: mongoose } = require("mongoose");

//step 6 : create schema
let userSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, "Please Enter Your Name"],
        minlength: [3, "Name must contain at least 3 characters"]
    },

    email: {
        type: String,
        required: [true, "Please Enter Your Email"],
        unique: [true,"Email Already Register"],
    
    },

    password: {
        type: String,
        required: [true, "Please Enter Your Password"],
        minlength: [8, "Password must contain at least 8 characters"]
    },

    age: {
        type: Number,
        required: [true, "Please Enter Your Age"],
        min: [18, "Minimum age should be 18"],
        max: [65, "Maximum age should be 65"]
    },

    mobile: {
        type: String,
        required: [true, "Please Enter Your Mobile Number"],
        unique: [true,"Mobile Number Already Register"],
        
    },
    height:{
        type:Number,
        required:[true,"Height Field is Mandatory"]
    },
    weight:{
        type:Number,
        required:[true,"Weight Field is Mandatory"]
    },
    role:{
        type:String,
        required:[true,"Role Field is Mandatory"],
        enum:["user","admin"]
    }


},{timestamps:true})

//step 7 : create model
let userModel = mongoose.model("users",userSchema);


//step 8 : export module
module.exports = userModel;
