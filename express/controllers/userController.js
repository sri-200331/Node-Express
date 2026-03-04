

// exports. getUser=(req,res)=>{
//     res.json({name:'malu',age:45,gender:'female'})
// }

exports.createUser=async(req,res)=>{
    const {userName,email,password,age}=req.body
    try{
        const createdUser=await User.create(
            {name:userName,email,password,age})
        if(createdUser){
            res.status(200).json({
                message:'user created successfuly'
            })
         }else{
            res.status(404).json({
                message:'user created failed'

            })  }
    }
    catch(err){
        res.status(500).json({
            message:'server error'
        })
    }

}