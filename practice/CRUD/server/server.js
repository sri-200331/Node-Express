// const express=require('express')
// const app=express()

// const cors=require('cors')
// app.use(cors())

// app.use(express.json())

// app.post('/msg',(req,res)=>{
//     const {name}=req.body
//     res.json({reply:`hello ${name}`})
// })
// app.listen(5000,()=>{
//     console.log('server is running')
// })







const express=require('express')
const app=express()

const cors=require('cors')
app.use(cors())

app.use(express.json())

app.post('/msg',(req,res)=>{
    const {name}=req.body
    res.json({reply:`hello welcome ${name}`})
})

const port =5000
app.listen(port,()=>{
    console.log('server is running')
})
