const jwt=require('jsonwebtoken')
const { JWT_SECRET } = require("../util/config");
const User = require('../model/User');

const isAuthentication=(req,res,next)=>{
     try{
                const token=req.cookies.token;
            if(!token){
                return res.status(401).json({message:"user not logging in"});
            }
            const decoded=jwt.verify(token,JWT_SECRET);
            const userId=decoded.userId;
            req.userId=userId;
            next();
        }catch(error){
            res.status(500).json({message:"user not difine"})
        }
}
const allowuser = (roles) => {
    return async (req, res, next) => {
        const userId = req.userId;

        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized user"
            });
        }

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        if (!roles.includes(user.role)) {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        next();
    };
};

module.exports = {
    isAuthentication,
    allowuser
};
