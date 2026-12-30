const jwt = require('jsonwebtoken');
const User=require('../model/User');
const bcrypt=require("bcrypt");
const { JWT_SECRET, NODE_ENV } = require('../util/config');

const authcontroller={
    registeruser:async(req,res)=>{
        try{
            const {name,email,password}=req.body;
            const encryptpassword=await bcrypt.hash(password,10);
            const newUser=new User({
            name,
            email,
            password:encryptpassword
        });
        const exixtinguser=await User.findOne({email});
        if(exixtinguser){
            return res.status(500).json({'message':'user already existing'})
        }
        const saveuser=await newUser.save();
        const userdata=saveuser.toObject();
        delete userdata.password;
        delete userdata.__v;
        res.status(201).json({'message':'Register successfull',User:userdata})
        }catch(error){
             res.status(500).json({'message':'Error in registration',error:error.message});
        }
    },
    loginUser:async(req,res)=>{
        try{
            const {email,password}=req.body;
            const userd=await User.findOne({email});
            if(!userd){
                return res.status(500).json({message:'user doesnot exists'})
            }
            const doesnotmatchpassword=await bcrypt.compare(password,userd.password);
            if(!doesnotmatchpassword){
                return res.status(500).json({message:'password doesnt match'})
            }
            const token=jwt.sign({userId:userd._id},JWT_SECRET,{expiresIn:'1h'});
            // console.log("JWT_SECRET:", Boolean(JWT_SECRET));
            res.cookie('token',token,{
                httpOnly:true,
                Secure:NODE_ENV==='production',
                sameSite:'strict',
                maxAge:3600000
            })
            res.status(200).json({message:'login succesfully'})
        }catch(error){
            res.status(500).json({message:'failed to login',error:error.message});
        }
    },
    me:async(req,res)=>{
        try{
            const token=req.cookies.token;
        if(!token){
            return res.status(401).json({message:"user not logging in"});
        }
        const decoded=jwt.verify(token,JWT_SECRET);
        const userId=decoded.userId;
        const user=await User.findById(userId).select('-password -__v');
        if(!user){
            return res.status(404).json({message:'user not founded'});
        }
        res.status(200).json({user})
        }catch(error){
             res.status(500).json({message:'failed to login',error:error.message})
        }
    },
     logoutuser:async(req,res)=>{
            try{
                const token = req.cookies.token;
                 if(!token){
            return res.status(401).json({
                message:"User not logged in"
            });
        } res.clearCookie('token',{
                httpOnly:true,
                secure:NODE_ENV==='production',
                sameSite:'strict',
                })
                res.status(200).json({message:"logout successfully"})
            }catch(error){
                res.status(500).json({message:"Error loggingout user",error:error.message});
            }
        }

}
module.exports=authcontroller;