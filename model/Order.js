const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
    user:{type:mongoose.Schema.Types.ObjectId,ref:'User',require:true},
    order_date:{type:Date,require:true},
    Address:{type:String,require:true},
    status:{type:String,require:true}
})

module.exports=mongoose.model('Order',OrderSchema)