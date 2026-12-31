require('dotenv').config();

const MONGODB_URL=process.env.MONGODB_URL;
const PORT=process.env.PORT|| 3001;
const HOST = process.env.HOST || '0.0.0.0';
const JWT_SECRET = process.env.JWT_SECRET
const NODE_ENV = process.env.NODE_ENV;
module.exports={
    MONGODB_URL,
    PORT,
    HOST,
    JWT_SECRET,
    NODE_ENV
}