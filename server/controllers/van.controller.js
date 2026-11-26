import { Van } from "../models/Van.model.js"

export const addVan = async(req,res)=>{
    try {
        const driver = req.userId
        if(driver.role !== "Driver"){
            return res.status(403).json({
                success:false,
                message:"Normal User can not add a Van"
            })
        }
        const {registrationNumber} = req.body
        const van = await Van.create({
            owner:driver,
            registrationNumber,
        })
        return res.status(201).json({
            success:true,
            message:"Van addedd successfully",
            data:van
        })
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}