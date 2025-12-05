const Category=require('../model/Category')

//careate category
const addCategory=async(req,res)=>{
    const data=req.body;
    try{
        const category=new Category(data);
        const saveCategory=await category.save();
        res.status(201).json({saveCategory})
    }catch(err){
        res.status(400).json({error:err.message})
    }
}

//get all category
const getAllCategory = async(req,res)=>{
    try{
        const categorys=await Category.find();
        res.status(200).json({categorys})
    }catch(err){
        res.status(500).json({error:err.message})
    }
}

//get a category by id
const getCategoryById=async(req,res)=>{
    const {id}=req.params;
    try{
        const category=await Category.findById(id);
        res.status(200).json(category);
    }catch(err){
        res.status(400).json({error:err.message});
    }
}

//update a category
const updatecategory=async(req,res)=>{
    const {id}=req.params;
    const data= req.body;
    try{
        const updatecategory=await Category.findByIdAndUpdate(id,data);
        res.status(200).json({updatecategory})
    }catch(err){
        res.status(400).json({error:err.message})
    }
}

//delete a category by id
const deleteCategory=async(req,res)=>{
    const {id}=req.params;
    try{
        const deleteCategory=await Category.findByIdAndDelete(id);
        res.status(200).json({deleteCategory});
    }catch(err){
        res.status(500).json({error:err.message})
    }
}

module.exports={addCategory,getAllCategory,getCategoryById,updatecategory,deleteCategory}