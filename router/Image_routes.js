const express=require('express')
const router=express.Router()
const {addImage,getAllImage,getImageById,updateImage,deleteImage,getImagesByCategoryId}=require('../controller/ImageController');

// http://localhost:3001/api/image/create
router.post('/create',addImage)

// http://localhost:3001/api/image/
router.get('/',getAllImage)

// http://localhost:3001/api/image/
router.get('/:id',getImageById)


router.get('/list/:categoryId',getImagesByCategoryId)

// http://localhost:3001/api/image/update/
router.put('/update/:id',updateImage)

// http://localhost:3001/api/image/delete/
router.delete('/delete/:id',deleteImage)
module.exports=router;