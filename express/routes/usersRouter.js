const express=require('express')
const router=express.Router();
const userController=require('../controllers/userController')


router.get('/get-user', userController.getUser)
// (req,res)=>{res.json(
//     {name:'malu', age:45}
// )})

module.export=router