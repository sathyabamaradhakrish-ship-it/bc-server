const express=require("express");
const { registeruser, loginUser, me, logoutuser } = require("../Controller/authcontroller");
const { isAuthentication } = require("../Middleware/auth");
const authrouter=express.Router();
// public
authrouter.post('/register',registeruser);
authrouter.post('/login',loginUser);
// protected
authrouter.get('/me',isAuthentication,me);
authrouter.post('/logoutuser',isAuthentication,logoutuser);

module.exports=authrouter;