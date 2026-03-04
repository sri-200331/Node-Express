const express = require('express');

const mongoose=require('mongoose')

const app=express()
app.use(express.json())

mongoose.connect('mongodb://localhost:27017/task')
.then(()=>{
    console.log('db is connected')
})
.catch((error)=>{
    console.log('error occur')
})


const todoSchema=new mongoose.Schema({
    name:String,
    age:Number,
    email:String
})

const todoModel= mongoose.model('todo',todoSchema)

app.get('/',(req,res)=>{
    res.send('hello')
})


app.post('/',async(req,res)=>{
  try{
    
    const {name,age,email}=req.body
    const user={name,age,email}
    const newUser= new todoModel(user)
    await newUser.save()

    res.status(200).json(user)
  }
  catch(error){
    res.status(500).json(error)

  }


})

const port=3000
app.listen(port,()=>{
    console.log('server is running')
})






















