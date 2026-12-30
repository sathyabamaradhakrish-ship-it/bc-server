const mongoose=require('mongoose');
const abschema=new mongoose.Schema({
    "author": String,
    "category": {
        type:String
    },
    "language":{
        type:String
    }
})
module.exports=mongoose.model('Todo',abschema,'todos');