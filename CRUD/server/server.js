const express = require('express');
const app = express();
const cors=require('cors')
const connectDB = require('./config/db')
const errorHandler = require('./middleware/errorHandler')
const dotenv=require('dotenv')
const userRouter = require('./routes/usersRouter')
const authRouter = require('./routes/authRouter')
app.use(express.json())

app.use('/uploads',express.static('uploads'))

dotenv.config()

connectDB()

app.get('/test-api',(req,res)=>
  res.send('server is running properly')

)
app.use(cors({
  origin:process.env.FRONT_END_LINK,
  credentails:true
}))

app.use('/users',userRouter)
app.use('/auth',authRouter)

app.use(errorHandler)

// const port = 5000;
// 'localhost:5000/users/get-user'
 app.listen(process.env.PORT, ()=>{
    console.log(`server is running ${process.env.PORT}`)
 })