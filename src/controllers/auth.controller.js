const userModel = require("../model/user.model")
const jwt = require("jsonwebtoken")
async function  registerUser(req,res){
    const {userName,email,password}=req.body;
    const userAlreadyExist=await userModel.findOne({email:email})
    if(userAlreadyExist){
        res.status(409).json({
            message:"User Already Exists"
        })
        return
    }
    const user = await userModel.create({
        userName,email,password
    })
const token = jwt.sign({
    id:user._id,
},process.env.JWT_SECRET)
res.cookie("token",token)
res.status(201).json({
    message:"User Created Successfully",
    user,
    
})
}


module.exports={registerUser};