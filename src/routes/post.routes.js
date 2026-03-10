const express=require("express");
const jwt=require('jsonwebtoken')
const userModel=require('../model/user.model')

const router= express.Router();


router.post('/create-post',async (req,res)=>{
    const token=req.cookies.token;
    console.log(token)
    if(!token){
       res.status(401).json({
            message:"Unauthorized here"
        })
    }
    try{
    const decoded=jwt.verify(token,process.env.JWT_SECRET);
    console.log(decoded)
    if(decoded?.id){
       const user=await  userModel.findOne({
            _id:decoded?.id
        })
        console.log(user);
        res.status(201).json({
            message:"Post Created Successfully"
        })
    }
    }
    catch(error){
        res.status(401).json({
            message:"Unauthorized"
        })
    }


})
module.exports=router