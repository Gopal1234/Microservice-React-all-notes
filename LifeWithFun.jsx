import { useState, useEffect } from "react";

const LifeWithFun = () => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    console.log("Component mounted ");

     
       return () => {
      console.log("Component will unmount ");
    };
  }, []);

  
  useEffect(() => {
    if (count > 0) {
      console.log(`Count updated to ${count}`);
    }
  }, [count]);

  return (
    <div>
      <h2>Lifecycle Demo</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
};

export default LifeWithFun;
