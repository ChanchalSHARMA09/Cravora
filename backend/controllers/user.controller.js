import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import genToken from "../utils/token.js";

export const signUp=async (req,res)=>{
  try{  const {fullName,email,password,mobile,role}=req.body;
    let user=await User.findOne({email});
    if(user){
        return res.status(400).json({message:"User already exist"});
    }
    if(password.length<6){
        return res.status(400).json({message:"password should more than six digit"});
    }
    if(mobile.length<10){
        return res.status(400).json({message:"mobile no. should be atleast ten digit"});
    }
    const hashedPassword=await bcrypt.hash(password,10);

    user= await User.create({
        fullName,
        email,
        password: hashedPassword,
        mobile,
        role
    })

    const token=await genToken(user._id);
    res.cookie("token",token,{
        sameSite:"None",
        httpOnly: true,
        secure:false,
        maxAge:7*24*60*60*1000

    })
        return res.status(201).json(user);
    
    }
    catch(error){
        return    res.status(500).json({message:"signup error"});
    }
}

export const signIn=async(req,res)=>{
    try{
        const {email,password}=req.body;
        let user=await User.findOne({email});
        if(!user){
           return res.status(400).json({message:"user does not exits"});
        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch){
           return res.status(400).json({message:"invalid password"});
        }
        const token= await genToken(user._id);
        res.cookie("token",token,{
            sameSite:"Strict",
            httpOnly: true,
            secure:false,
            maxAge:7*24*60*60*1000
        })
       return res.status(200).json({message:"user logged in"});
    }catch(error){
       return  res.status(500).json({message:"signin error"});
    }
}

export const signOut=async(req,res)=>{
    try{
        res.clearCookie("token");
        return res.status(400).json({message:"sign out successful"});
    }catch(error){
        return res.status(500).json({message:"sign out error"});
    }
}