const mongoose = require('mongoose')


//step 4 : connect DB
const connectDB = async ()=>{
    try{
    let data = await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected To Database")
}

catch(err){
    console.log(err,"Failed to Connect")
}
}

module.exports = connectDB;
