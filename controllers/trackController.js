const trackModel = require('../Models/trackSchema')


//Add Food Data into Track
const addFoodTrack = async (req,res)=>{
    let userTrack = req.body;
    try{
        let data =await trackModel.create(userTrack)
        res.status(201).send({"message":"Data Added Succesfully"})

    }
    catch(err){
        res.status(500).send({"message":"Server Failed to Load"})
        console.log(err)
    }

}


const SearchTrackById = async (req,res)=>{
    let Id = req.params.id;
    try{
        let data = await trackModel.findOne({userId:Id})
        if(data){
        res.status(200).send(data)
        }
        else{
         res.status(404).send({"message":"Cannot Track Id"})
        }
    }
    catch(err){
        res.status(500).send({"message":"Server Failed to Load"})
        console.log(err)
    }

}

const SearchTrackByIdandDate = async (req,res)=>{
    let id = req.params.id;
    let userDate =new Date(req.params.date)
    let stringDate = userDate.getDate()+"/"+(userDate.getMonth()+1)+"/"+userDate.getFullYear()
    
    try{
        let data = await trackModel.find({userId:id,date:stringDate}).populate('userId').populate('foodId')
        if(data){
        res.status(200).send(data)
        }
        else{
         res.status(404).send({"message":"Cannot Track Id"})
        }
    }
    catch(err){
        res.status(500).send({"message":"Server Failed to Load"})
        console.log(err)
    }

}

module.exports = {addFoodTrack,SearchTrackById,SearchTrackByIdandDate};