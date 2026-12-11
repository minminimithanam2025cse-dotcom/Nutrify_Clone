//step 1 : import all requirments
const express = require('express')
const mongoose = require('mongoose')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const userModel = require('./Schema/userSchema')
const foodModel = require('./Schema/foodSchema')
const trackModel = require('./Schema/trackSchema')
require('dotenv').config();
const helmet = require('helmet')
const limiter = require('express-rate-limit')
const cors = require('cors')







