require('dotenv').config();
const mongoose = require('mongoose');
const app = require("./app");
const {MONGODB_URL, PORT, HOST}=require("./util/config")
mongoose.connect(MONGODB_URL)
.then(()=>{
    console.log("Database connected");
    app.listen(PORT,HOST,()=>{
    console.log(`Server is running at http://localhost:${PORT}`);
})
})
.catch((error)=>{
    console.log("error in connection",error.message);
})