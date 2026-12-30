const express=require("express");
const { registeruser, loginUser, me, logoutuser } = require("../Controller/authcontroller");
const authrouter=express.Router();
authrouter.post('/register',registeruser);
authrouter.post('/login',loginUser);
authrouter.get('/me',me);
authrouter.post('/logoutuser',logoutuser);

module.exports=authrouter;