const Inquiry = require('../model/Inquiry');

const addInquiry=async(req,res)=>{
    const data=req.body;
    try{
        const inquiry=new Inquiry(data);
        const saveInquiry=await inquiry.save();
        res.status(201).json({saveInquiry})
    }catch(err){
        res.status(400).json({error:err.message})
    }
}

const getAllInquiry = async(req,res)=>{
    try{
        const inquirys=await Inquiry.find();
        res.status(200).json({inquirys})
    }catch(err){
        res.status(500).json({error:err.message})
    }
}

const getInquiryById=async(req,res)=>{
    const {id}=req.params;
    try{
        const inquiry=await Inquiry.findById(id);
        res.status(200).json(inquiry);
    }catch(err){
        res.status(400).json({error:err.message});
    }
}


const deleteInquiry=async(req,res)=>{
    const {id}=req.params;
    try{
        const deleteinquiry=await Inquiry.findByIdAndDelete(id);
        res.status(200).json({deleteinquiry});
    }catch(err){
        res.status(500).json({error:err.message})
    }
}

module.exports={addInquiry,getAllInquiry,getInquiryById,deleteInquiry}