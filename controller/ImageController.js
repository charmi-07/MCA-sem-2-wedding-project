const Image=require('../model/Image')

const addImage=async(req,res)=>{
    const data=req.body;
    try{
        const image=new Image(data);
        const saveImage=await image.save();
        res.status(201).json({saveImage})
    }catch(err){
        res.status(400).json({error:err.message})
    }
}

const getAllImage = async(req,res)=>{
    try{
        const images=await Image.find().populate('category');
        res.status(200).json({images})
    }catch(err){
        res.status(500).json({error:err.message})
    }
}

const getImageById=async(req,res)=>{
    const {id}=req.params;
    try{
        const image=await Image.findById(id);
        res.status(200).json(image);
    }catch(err){
        res.status(400).json({error:err.message});
    }
}

const getImagesByCategoryId = async (req, res) => {
    const { categoryId } = req.params; // Extract categoryId from request params

    try {
        const images = await Image.find({ category:categoryId });
        res.status(200).json(images);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};


const updateImage=async(req,res)=>{
    const {id}=req.params;
    const data= req.body;
    try{
        const updateImage=await Image.findByIdAndUpdate(id,data);
        res.status(200).json({updateImage})
    }catch(err){
        res.status(400).json({error:err.message})
    }
}

const deleteImage=async(req,res)=>{
    const {id}=req.params;
    try{
        const deleteImage=await Image.findByIdAndDelete(id);
        res.status(200).json({deleteImage});
    }catch(err){
        res.status(500).json({error:err.message})
    }
}

module.exports={addImage,getAllImage,getImageById,updateImage,deleteImage,getImagesByCategoryId}