const mongoose=require('mongoose')

const ImageSchema= new mongoose.Schema({
    path:{type:String,required:true},
    category:{type:mongoose.Schema.Types.ObjectId,ref:'Category',required:true},
})

module.exports=mongoose.model('Image',ImageSchema)