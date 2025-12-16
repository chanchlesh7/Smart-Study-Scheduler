const bcrypt = require('bcrypt');
const express= require("express");
const router = express.Router();


//import controller
const {login,signup} = require("../controllers/Auth");


//define API Routes
router.post("/signup", signup);
router.post("/login", login);

module.exports = router;