const jwt = require('jsonwebtoken')

//Middleware
const Middleware = (req,res,next)=>{
    let auth = req.headers.authorization;
    if(!auth){
        res.status(401).send({"message":"Unauthorized User"})
    }
    else{
        let token = auth.split(" ")[1];
        if(!token){
          res.status(401).send({"message":"Unauthorized User"})
        }
        else{
            jwt.verify(token,process.env.secret_Key,(err,success)=>{
                if(success){
                    req.users = success;
                    console.log(success)
                    next()
                }
                else{
                    res.status(401).send({"message":"Invalid Token"})
                }
            })
 
        }
        
    }

}



const adminMiddleware = (req,res,next)=>{
    if(req.users.role != "admin"){
        res.status(401).send({"message":"Only Admins are Allowed"})
    }
    else{
        next()
        console.log(req.users.role)
    }
}

module.exports = {Middleware,adminMiddleware};