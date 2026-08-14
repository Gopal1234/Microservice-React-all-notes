import React from "react";

function ChildCallback({ onIncrement}) {
  console.log("Child re-rendered");
  return (
    <div>
      <div>
        <h3>Child Component using increment</h3>
        <button onClick={onIncrement}>Increment Count</button>
      </div>

     
    </div>
  );
}

export default React.memo(ChildCallback);
