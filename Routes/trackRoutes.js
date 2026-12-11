const express = require('express')
const router = express.Router()


const{addFoodTrack,SearchTrackById,SearchTrackByIdandDate} = require('../controllers/trackController')
const{Middleware,adminMiddleware} = require('../Middlewares/authMiddleware')


router.post("/addfoodTrack",Middleware,addFoodTrack)
router.get("/myTrack/:id",Middleware,SearchTrackById)
router.get("/myTrack/:id/:date",Middleware,SearchTrackByIdandDate)


module.exports = router;