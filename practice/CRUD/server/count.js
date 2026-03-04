// const express=require('express')
// const app=express()

// const cors=require("cors")
// app.use(cors())

// app.use(express.json())

// let count=0
// app.post('/count',(req,res)=>{
//     count++
//     res.json({count})
// })

// app.listen(5000,()=>{
//     console.log('server is running')
// })











const express=require('express')
const app=express()


const cors=require('cors')
app.use(cors())

app.use(express.json())
let count=0
app.post('/count',(req,res)=>{
    count++
    
    res.json({count})

})
app.listen(5000,()=>{
    console.log('server is runnning');
    
})