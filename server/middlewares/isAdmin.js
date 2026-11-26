import { User } from "../models/User.model.js";
export const isAdmin = async (req, res, next) => {
    try {
        const userId = req.userId
        const user = await User.findById(userId)
        if(!user){
            return res.status(404).json({
                success:false,
                message:"User not found"
            })
        }
        if(user.role !== "Admin"){
            return res.status(403).json({
                success:false,
                message:"Not Authorized as Admin"
            })
        }
        next();
    } catch (error) {
         return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
