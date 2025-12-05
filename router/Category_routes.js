const express=require('express')
const router=express.Router()
const {addCategory,getAllCategory,getCategoryById,updatecategory,deleteCategory}=require('../controller/CategoryController');

//create a new category
// http://localhost:3001/api/category/create
router.post('/create',addCategory)

//get all category
// http://localhost:3001/api/category/
router.get('/',getAllCategory)

//get a category by id
// http://localhost:3001/api/category/
router.get('/:id',getCategoryById)

//update a category by id
// http://localhost:3001/api/category/update/
router.put('/update/:id',updatecategory)

//delete a category by id
// http://localhost:3001/api/category/delete/
router.delete('/delete/:id',deleteCategory)
module.exports=router;