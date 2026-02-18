import express from 'express';
import Jwt from 'jsonwebtoken';
import { User } from '../model/User.js';
export const isAuthenticate = async (req, res, next) => {
    const token = req.header('Auth');
    if (!token) {
        res.json({
            message: "Not authorized, please login",
            status: false
        })
    } else {
        const decoded = Jwt.verify(token, 'ABCD');
        let userid = decoded.userId;

        let finduser = await User.findOne({ userid });
        if(!finduser){
            res.json({message:"user not find",status:false})
        }
        req.userdata=finduser;
        next();
    }
    
}