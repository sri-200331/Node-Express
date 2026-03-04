// const express=require('express');
// const app=express();
// const userRouter=require('./routes/usersRouter')
// app.use(express.json())

// const port=5000;

// app.get('/test-api',(req,res)=>res.send('server is runninng properly'))

// app.use('/users',userRouter)

// app.listen(port,()=>{
//     console.log('server is running')
// })











// this is commmon-server running in the port

// const express=require('express')
// const app=express()
// app.use(express.json())

// const port=5000
// app.listen(port,()=>{
//     console.log('server is running'+ port)
// })





// const express=require('express')
// const app=express()

// app.use(express.json())

// const list=[]
// app.get('/g',(req,res)=>{
//     res.send('haii')
// })
 

// app.post('/p',(req,res)=>{
//     const{name,age,email}=req.body
//     const user={name,age,email}
//     list.push(user)
//     res.status(200).json(user)

// })


// const port=5000
// app.listen(port,(req,res)=>{
//     console.log('server is running'+port)
// })



const express=require('express')
const app=express()
const mongoose=require('mongoose')
app.use(express.json())
mongoose.connect('mongodb://localhost:27017/task')
.then(()=>{
    console.log('db is connected')
})
.catch((error)=>{
     console.log('error')
})


const todoSchema=new mongoose.Schema({
    name:String,
    age:Number,
    email:String
})

const todoModel=mongoose.model(todo,todoSchema)

app.get('/',(req,res)=>{
    res.send('welcome')
})



app.post('/',(req,res)=>{
    const{name,age,email,password}=req.body
    const user={name,age,email,password}
    list.push(user)
    res.status(200).json(user)

})


const port=5000
app.listen(port,()=>{
    console.log('server is running'+port)
})
