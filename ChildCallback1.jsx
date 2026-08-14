import React from "react";
import { useRef, useEffect } from "react";
const ChildCallback1=({onChange})=>{

    console.log("next Child re-rendered");
     
    
  
return(
    <div>
 <div>
        <h3>Child Component using msg changer</h3>
        <button onClick={onChange}>Change Msg</button>
      </div>
    </div>
)

}
export default React.memo(ChildCallback1);
