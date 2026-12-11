const express = require('express')
const router = express.Router()

const{addFoods,Foods,getFoodByName,deleteFood} = require('../controllers/foodController')

const{Middleware,adminMiddleware}= require('../Middlewares/authMiddleware')


router.get("/getfoods",Middleware,Foods)
router.get("/getfoods/:name",Middleware,getFoodByName)
router.post("/addNewfoods",Middleware,adminMiddleware,addFoods)
router.delete("/deletefood",Middleware,adminMiddleware,deleteFood)

module.exports = router;