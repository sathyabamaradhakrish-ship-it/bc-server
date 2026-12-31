const mongoose=require('mongoose');
const abschema=new mongoose.Schema({
    "author": String,
    "category": {
        type:String
    },
    "language":{
        type:String
    },
},
{
    timestamps:true
});
module.exports=mongoose.model('Todo',abschema,'todos');