import express from 'express';
import { Contact } from '../model/Contact.js';

export const save = async (req, res) => {
    const { name, email, mobile, bloodgroup } = req.body;
    if (name == "" || email == "" || mobile == "" || bloodgroup == "") {
        res.json({
            message: "all field required",
            status: false
        });
    } else {
        let checkData = await Contact.findOne({ email });
        if(!checkData)
        {
            let contact = await Contact.create({
                 name, email, mobile, bloodgroup,
            });
            res.json({
            message: "saved sucessfully",
            status: true
        });
        }else{
            res.json({
            message: "contact already exixst",
            status: false
        });
        }
    }
};

export const getContact= async (req,res)=>{
    let contact= await Contact.find();

    if(!contact){
        res.json({
            message: "not contact avalable",
            status: false
        });
    }else{
        res.json({
            message: "all contact fatched",
            contact,
            status: true
        });
    }
}
export const getContactById= async (req,res)=>{
    let id = req.params.id;
    let contact =await Contact.findById({_id:id});
    if(!contact){
        res.json({
            message: "no data found",
            status: false
        });
    }else{
        res.json({
            message: "data fatch successfully",
            contact,
            status: true
        });
    }
}

export const UpdateById= async (req,res)=>{
    let id = req.params.id;
    const { name, email, mobile, bloodgroup } = req.body;
    let contact =await Contact.findByIdAndUpdate(id,
        { name, email, mobile, bloodgroup,} ,
        {new:true}

    );
    if(contact){
        res.json({
            message: "data updated successfully",
            status: true
        });
    }else{
        res.json({
            message: "new contact inserted",
            status: true
        });
    }
}

export const DeleteById= async (req,res)=>{
    let id = req.params.id;
    let contact =await Contact.findByIdAndDelete(id);
    if(contact){
        res.json({
            message: "Deleted successfully",
            status: true
        });
    }else{
        res.json({
            message: "contact not deleted",
            status: false
        });
    }
}