const express= require("express");
const { getalltodo, getid, createTodo, updateTodo, deleteTodo } = require("../Controller/Controller");
const torouter=express.Router();
torouter.get('/',getalltodo);
torouter.get('/:id',getid);
torouter.post('/',createTodo);
torouter.put('/:id',updateTodo);
torouter.delete('/:id',deleteTodo);

module.exports=torouter;