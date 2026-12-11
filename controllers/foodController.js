const foodModel = require('../Models/foodSchema')




const addFoods = async (req,res)=>{
    let NewDish = req.body;
    try{
        let data = await foodModel.create(NewDish)
        res.status(201).send({"message":"NewDish Added Succesfully"})

    }
    catch(err){
        res.status(500).send({"message":"Server Failed to Load"})
        console.log(err)
    }
}

const Foods = async(req,res)=>{

    try{
    let data = await foodModel.find()
    res.send(data)
    }
    catch(err){
        console.log(err)
    }
}

const getFoodByName = async (req,res)=>{
    let userfood = req.params.name;
    try{
        let data =await foodModel.find({name:{$regex:userfood,$options:'i'}})
        if(!data){
            res.status(404).send({"message":"Food Item Not found"})
        }
        else{
            res.status(200).send(data)
        }

    }
    catch(err){
        res.status(500).send({"message":"Server Failed to Load"})
        console.log(err)
    }
}

const deleteFood = async (req,res)=>{
    try{
        const deleted = await foodModel.findByIdAndDelete(req.params.id)
        if(!deleted){
            return res.status(404).send({"message":"Food Item Not Found"})
        }
        await trackModel.deleteMany({foodId:req.params.id})
        res.status(200).send({"message":"Food Item Deleted Successfully"})
    }
    catch(err){
        res.status(500).send({"message":"Server Failed to Load"})
        console.log(err)
    }
}

module.exports = {addFoods,Foods,getFoodByName,deleteFood};