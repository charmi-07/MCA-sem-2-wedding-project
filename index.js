const express = require('express');
const mongoose=require('mongoose');
const cors=require('cors');

const AdminRouter=require('./router/Admin_routes')
const categoryRouter=require('./router/Category_routes')
const InquiryRouter=require('./router/Inqury_roytes')
const ImageRouter=require('./router/Image_routes')
const OrderRouter=require('./router/Order_routes')
const UserRouter=require('./router/User_routes')

const app=express();

const PORT=3001;

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/Wedding_Project')
.then(()=>console.log('Database connected to mongodb'))
.catch(err=>console.log('connection fail'+err))

app.use('/api/admin',AdminRouter)
app.use('/api/category',categoryRouter)
app.use('/api/inquiry',InquiryRouter)
app.use('/api/image',ImageRouter)
app.use('/api/order',OrderRouter)
app.use('/api/user',UserRouter)

app.listen(PORT,()=>{
    console.log('Server running on http://localhost:3001')
})