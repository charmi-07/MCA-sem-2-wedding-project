const User=require('../model/User')

const addUser=async(req,res)=>{
    const data=req.body;
    try{
        const user=new User(data);
        const saveUser=await user.save();
        res.status(201).json({saveUser})
    }catch(err){
        res.status(400).json({error:err.message})
    }
}

const getAllUser = async(req,res)=>{
    try{
        const users=await User.find();
        res.status(200).json({users})
    }catch(err){
        res.status(500).json({error:err.message})
    }
}

const getUserById=async(req,res)=>{
    const {id}=req.params;
    try{
        const user=await User.findById(id);
        res.status(200).json(user);
    }catch(err){
        res.status(400).json({error:err.message});
    }
}

const updateuser=async(req,res)=>{
    const {id}=req.params;
    const data= req.body;
    try{
        const updateuser=await User.findByIdAndUpdate(id,data);
        res.status(200).json({updateuser})
    }catch(err){
        res.status(400).json({error:err.message})
    }
}

const deleteUser=async(req,res)=>{
    const {id}=req.params;
    try{
        const deleteUser=await User.findByIdAndDelete(id);
        res.status(200).json({deleteUser});
    }catch(err){
        res.status(500).json({error:err.message})
    }
}

const UserfindByEmailAndPassword = async (req,res)=>{
    const {email,password}=req.body;
   
    try{
        const user=await User.findOne({email,password});

        if(!user){
            return res.status(404).json({success:false,message:"Invalid email or password"});
        }
        res.status(200).json({success:true,data:user});
    }catch(err){
        res.status(500).json({ success:false,error:err.message});
    }
}


module.exports={addUser,getAllUser,getUserById,updateuser,deleteUser,UserfindByEmailAndPassword}