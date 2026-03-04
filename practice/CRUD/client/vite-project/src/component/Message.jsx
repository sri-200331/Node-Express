// import { useState } from "react"

import { useState } from "react"

// function Message(){
//     const[name,setName]=useState("")
//     const [submit,setSubmit]=useState("")
//     const userSubmit=async()=>{
//         const res=await fetch("http://localhost:5000/msg",{
//             method:'POST',
//             headers:{
//                 "Content-Type":"application/json"
//             },
//             body:JSON.stringify({name})
//         })
//         const data =await res.json()
//         setSubmit(data.reply)
        
//     }

//     return(
//         <>
//         <input type="text" value={name} onChange={(e)=>setName(e.target.value)} />
//         <button onClick={userSubmit}>submit</button>
//         <p>{submit}</p>
        
//         </>
//     )
// }
// export default Message






function Message(){
    const[name,setName]=useState("")
    const[user,setUser]=useState("")
    const userSubmit=async()=>{
        const res=await fetch("http://localhost:5000/msg",{
            method:'POST',
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({name})

        })
        const data=await res.json()
        setUser(data.reply)

    }
    return(
        <>
        <p>{user}</p>
        <input type="text" value={name} onChange={(e)=>setName(e.target.value)} />
        <button onClick={userSubmit}> submit</button>
        </>
    )
}
export default Message
 
