import { useState } from "react"

function Login(){
    const[userName,setUserName]=useState("")
    const[password,setPassword]=useState("")
    const[message,setMessage]=useState("")

    const handleClick=async()=>{
        const res=await fetch('http://localhost:5000/login',{
            method:'POST',
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({userName,password})
        })
        const data=await res.json()
        setMessage(data.message)

    }
    return(
        <>
        <input type="text" value={userName} onChange={(e)=>setUserName(e.target.value)}/>
        <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
        <button onClick={handleClick}>login</button>
        <p>{message}</p>
        </>
    )
}
export default Login