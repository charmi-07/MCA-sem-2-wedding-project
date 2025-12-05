const Admin = require('../model/Admin')

//create a admin
const addAdmin =async(req,res)=>{
    const data=req.body;

    try{
        const admin=new Admin(data);
        const SaveAdmin=await admin.save();
        res.status(201).json({SaveAdmin})
    }catch(err){
        res.status(400).json({error:err.message})
    }
}

const findByEmailAndPassword = async (req,res)=>{
    const {email,password}=req.body;
   
    try{
        const admin=await Admin.findOne({email,password});

        if(!admin){
            return res.status(404).json({success:false,message:"Invalid email or password"});
        }
        res.status(200).json({success:true,data:admin});
    }catch(err){
        res.status(500).json({ success:false,error:err.message});
    }
}




module.exports={addAdmin,findByEmailAndPassword}