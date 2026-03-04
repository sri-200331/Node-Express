import { useState } from "react"

function Count(){
    const[count,setCount]=useState(0)
    const increase=async()=>{
        const res=await fetch("http://localhost:5000/count",{
            method:"POST"
        })
        const data=await res.json()
        setCount(data.count)
    }

    return(
        <>
        <p>{count}</p>
        <button onClick={increase}>+</button>
        </>
    )
}
export default Count