import express from 'express';
import { User } from '../model/User.js';
import bcrypt from 'bcrypt';
import Jwt from 'jsonwebtoken';
export const signup = async (req, res) => {
    const { name, email, password } = req.body;
    let checkUser = await User.findOne({ email });
    if (!checkUser) {
        let hasPassword= await bcrypt.hash(password,10);
        let user = await User.create({ name, email, password:hasPassword });

        res.json({
            message: "registration successfully",
            status: true,
            user: user,
        });
    } else {
        res.json({
            message: "user already exist",
            status: false,
        });
    }
}
export const login=async(req, res)=>{
    const{email,password}=req.body;

    let checkuser= await User.findOne({email});
    if(!checkuser){
        res.json({
            message: "incorrect username",
            status: false,
        });
    }else{
        let checkpassword=await bcrypt.compare(password, checkuser.password);
        if(checkpassword){
            let token = Jwt.sign({ userId: checkuser._id }, process.env.SECRET_KEY,{expiresIn:"1d"});
            res.json({
            message: "valid user",
            status: true,
            token,
        });
        }
    }
}