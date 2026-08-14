import React, { useState, useCallback } from "react";
import ChildCallback from "./ChildCallBack";
import ChildCallback1 from "./ChildCallback1";

function ParentCallback() {
  const[count, setCount]=useState(0);
  const [msg, setMsg] = useState(""); 

  const increment = useCallback(() => {
    console.log("called from useCallback");
    setCount((prev) => prev + 1);
  },[])

  const msgChanger =useCallback(() => {
    console.log("I am from message changer");
    setMsg("Thank you!!!");
  },[])

  const msgChanger1 = () => {
    console.log("I am from msgChanger1");
    setMsg("Hello");
  };

  return (
    <div>
      {/* Always show Try button */}
      <button onClick={msgChanger1}>Try..</button>

      {/* Show different content depending on msg */}
      {msg === "" ? (
        <p>No message yet</p>
      ) : (
        <div>
          <h2>Parent Component</h2>
          <p>count</p>    
      
          {/* Passing memoized function to child */}
          <ChildCallback onIncrement={increment} />
          <h1>{count}</h1>

          {/* Passing message changer to child */}
          <ChildCallback1 onChange={msgChanger} />
          <h1>{msg}</h1>
        </div>
      )}
    </div>
  );
}

export default ParentCallback;
