const express=require('express')
const router=express.Router()
const {addOrder,getAllOrder,getOrderById,updateorder,deleteOrder,getOrderByUserId}=require('../controller/OrderController');

router.post('/create',addOrder)

router.get('/',getAllOrder)

router.get('/:id',getOrderById)



router.get('/list/:userId',getOrderByUserId)

router.put('/update/:id',updateorder)

router.delete('/delete/:id',deleteOrder)

module.exports=router;