const { default: mongoose } = require("mongoose");
const userModel = require("./userSchema");

let trackSchema = mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users",
        required:[true,"userId is Mandatory"]
    },
    foodId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"foods",
        required:[true,"foodIdcis Mandatory"]
    },
    date:{
        type:String,
        default:new Date().toLocaleDateString()
    },
    quantity:{
        type:Number,
        required:[true,"Quantity is Mandatory"]
    }

},{timestamps:true})

let trackModel = mongoose.model("tracks",trackSchema)

module.exports = trackModel;