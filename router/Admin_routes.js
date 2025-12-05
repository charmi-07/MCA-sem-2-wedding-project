const exress=require('express')
const router=exress.Router()

const {addAdmin,findByEmailAndPassword} =require('../controller/AdminController');

//create a new admin
//http://localhost:3001/api/admin/create
router.post('/create',addAdmin);

//http://localhost:3001/api/admin/
router.post('/login',findByEmailAndPassword);

module.exports=router;