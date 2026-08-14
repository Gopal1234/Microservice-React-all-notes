import { useState } from "react";
import MyRm from "./Rm1";  

const Comp2 = () => {
 // msg="Hi";
  const [msg, setMsg] = useState("Hi");

  return (
    <div>
      <button onClick={() => setMsg("Hi")}>Load CTS</button>
      <button onClick={() => setMsg("Hello")}>Load IBM</button>
      <button onClick={() => setMsg("Other")}>Load Default</button>

      {msg === "Hi" ? (
        <MyRm CompanyName="CTS" />
      ) : msg === "Hello" ? (
        <MyRm CompanyName="IBM" />
      ) : (
        <MyRm CompanyName="Default Company" />
      )}
    </div>
  );
};

export default Comp2;
