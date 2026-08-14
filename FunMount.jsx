import { useEffect, useState } from "react"

const FunMount=()=>{
const[msg,setMsg]=useState("Hello From Cognizant");

useEffect(()=>{
console.log("component loaded to DOM..");


return()=>{
console.log("component unloaded from DOM...");
}
},

[])

useEffect(()=>{
if(msg!=='Hello From Cognizant')
{
    console.log(`msg updated ${msg}`)
}
},[msg])

    return (
    <>
      <div>
        <p>{msg}</p>
        <button onClick={() => setMsg("Jai JagarNath Jee")}>Click</button>
      </div>
    </>
  );
}

export default FunMount;