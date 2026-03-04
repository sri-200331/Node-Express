const express=require('express')
const app=express()

const cors=require("cors")
app.use(cors())

app.use(express.json())

app.post('/login',(req,res)=>{
    const{userName,password}=req.body
    if(userName==="admin"&& password==='1234'){
        res.json({message:'login successfull'})
    }else{
        res.json({message:'invalid credentails'})
    }
})
app.listen(5000,()=>{
    console.log('server is running')
})