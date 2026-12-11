const express = require('express')
const helmet = require('helmet')
const cors = require('cors')


//Getting route Configurations
const userRoutes = require('./Routes/userRoutes')
const foodRoutes = require('./Routes/foodRoutes')
const trackRoutes = require('./Routes/trackRoutes')


//create server
const app = express()

//applying Middlewares and Security
app.use(express.json());
app.use(helmet());
app.use(cors());


//Routes
app.use("/api/users",userRoutes);
app.use("/api/foods",foodRoutes);
app.use("/api/track",trackRoutes);


module.exports = app;


