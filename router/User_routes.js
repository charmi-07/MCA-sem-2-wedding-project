const express=require('express')
const router=express.Router()
const {addUser,getAllUser,getUserById,updateuser,deleteUser,UserfindByEmailAndPassword}=require('../controller/UserController');

router.post('/create',addUser)
//http://localhost:3001/api/user/
router.get('/',getAllUser)

router.get('/:id',getUserById)

router.put('/update/:id',updateuser)

router.delete('/delete/:id',deleteUser)

//http://localhost:3001/api/user/
router.post('/login',UserfindByEmailAndPassword);

module.exports=router;