const Order=require('../model/Order')

const addOrder=async(req,res)=>{
    const data=req.body;
    try{
        const order=new Order(data);
        const saveOrder=await order.save();
        res.status(201).json({saveOrder})
    }catch(err){
        res.status(400).json({error:err.message})
    }
}

const getAllOrder = async(req,res)=>{
    try{
        const orders=await Order.find().populate('user');
        res.status(200).json({orders})
    }catch(err){
        res.status(500).json({error:err.message})
    }
}

const getOrderById=async(req,res)=>{
    const {id}=req.params;
    try{
        const order=await Order.findById(id);
        res.status(200).json(order);
    }catch(err){
        res.status(400).json({error:err.message});
    }
}

const updateorder=async(req,res)=>{
    const {id}=req.params;
    const data= req.body;
    try{
        const updateorder=await Order.findByIdAndUpdate(id,data);
        res.status(200).json({updateorder})
    }catch(err){
        res.status(400).json({error:err.message})
    }
}

const getOrderByUserId = async (req, res) => {
    const {userId } = req.params; 

    try {
        const orders = await Order.find({ user:userId });
        res.status(200).json(orders);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

const deleteOrder=async(req,res)=>{
    const {id}=req.params;
    try{
        const deleteOrder=await Order.findByIdAndDelete(id);
        res.status(200).json({deleteOrder});
    }catch(err){
        res.status(500).json({error:err.message})
    }
}

module.exports={addOrder,getAllOrder,getOrderById,updateorder,deleteOrder,getOrderByUserId}