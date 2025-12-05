const mongoose = require('mongoose');

const InqirySchema = new mongoose.Schema({
    name:{type:String,require:true},
    mobile:{type:Number,require:true},
    email:{type:String,require:true},
    message:{type:String,require:true}
})

module.exports=mongoose.model('Inquiry',InqirySchema)