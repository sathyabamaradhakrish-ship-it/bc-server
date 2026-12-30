const express=require('express')
const torouter=require('./Router/torouter');
const authrouter=require('./Router/authrouter');
const bodyParser = require('body-parser');
const cookieparser=require('cookie-parser');
const logger=require('./Middleware/logger');
const errorHandler = require('./Middleware/errorHandler');
const app=express();
app.use(cookieparser());
app.use(express.json());
// app.use(bodyParser.json());
app.use(logger);
app.use('/todos',torouter);
app.use('/auth',authrouter);
app.use(errorHandler);
module.exports=app;