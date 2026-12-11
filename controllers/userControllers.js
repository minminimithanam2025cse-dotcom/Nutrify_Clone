const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const userModel = require('../Models/userSchema')

//Step 10 : Register API endpoints
const Register = async (req, res) => {
    let userDetails = { ...req.body };
    try {
        if (userDetails.role === "admin") {
            const existingAdmin = await userModel.findOne({ role: "admin" });
            if (existingAdmin) {
                return res.status(403).send({ message: "Only one admin account is allowed" });
            }
        }
        const hashP = await bcrypt.hash(userDetails.password, 10);
        userDetails.password = hashP;
        let data = await userModel.create(userDetails);
        res.status(201).send({ "message": "User Created Succesfully" });
    }
    catch (err) {
        console.log(err);
        res.status(400).send({ message: err.message || "Registration failed" });
    }
}


const Login = async(req,res)=>{ 
    let userDetails = req.body;
    try{
        let data = await userModel.findOne({email:userDetails.email})
        if(data){
            bcrypt.compare(userDetails.password,data.password,(err,success)=>{
                if(success){
                    jwt.sign({id:data._id,role:data.role,email:data.email},process.env.secret_Key,(err,token)=>{
                        if(token){
                            res.send({message:"Login successfully","Token" : token})

                        }
                        else{
                            res.send({message:"Token Not Generated"})
                        }
                    })

                }
                else{
                     res.send({message:"Incorrect Password"})
                    
                }
            })

        }
        else{
            res.send({message:"User Not Found"})
        }

    }
    catch(err){
        console.log(err)

    }
}


const getUser = async (req,res)=>{
    
    try{
        let data = await userModel.find()
        res.status(200).send(data)     
    }
    catch(err){
        res.status(500).send({"message":"Server Failed to Load"})
        console.log(err)
    }
}

module.exports = {Register,Login,getUser};