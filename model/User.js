const mongoose=require('mongoose');
const { applyTimestamps } = require('./Todo');
const userSchema=new mongoose.Schema({
    name:{
        type:String
    },
    email:{
        type:String
    },
    password:String,
    role:{
        type:String,
        Enum:['admin','user'],
        default:'user'
        }
},{
    timestamps:true
});
module.exports=mongoose.model('user',userSchema,'Users');