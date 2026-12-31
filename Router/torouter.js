const express= require("express");
const { getalltodo, getid, createTodo, updateTodo, deleteTodo } = require("../Controller/Controller");
const { isAuthentication, allowuser } = require('../Middleware/auth');
const torouter=express.Router();
torouter.use(isAuthentication);
torouter.get('/',allowuser(['admin','user']),getalltodo);
torouter.get('/:id',allowuser(['admin','user']),getid);
torouter.post('/',allowuser(['admin','user']),createTodo);
torouter.put('/:id',allowuser(['admin','user']),updateTodo);
torouter.delete('/:id',allowuser(['admin']),deleteTodo);

module.exports=torouter;