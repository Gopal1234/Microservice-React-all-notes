import React, { useRef } from "react";

function UseRefDemo1() {
  const textRef = useRef(null);

  const changeColor = () => {
    textRef.current.style.color = "blue"; // directly manipulate DOM
  };

  return (
    <div>
      <h2 ref={textRef}>Hello, useRef!</h2>
      <button onClick={changeColor}>Change Color</button>
    </div>
  );
}

export default UseRefDemo1;
