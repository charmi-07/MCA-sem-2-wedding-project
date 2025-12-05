const express=require('express')
const router=express.Router()
const {addInquiry,getAllInquiry,getInquiryById,deleteInquiry}=require('../controller/InquiryController');

// http://localhost:3001/api/inquiry/create
router.post('/create',addInquiry)

// http://localhost:3001/api/inquiry/
router.get('/',getAllInquiry)

// http://localhost:3001/api/inquiry/
router.get('/:id',getInquiryById)

// http://localhost:3001/api/inquiry/delete/
router.delete('/delete/:id',deleteInquiry)

module.exports=router;