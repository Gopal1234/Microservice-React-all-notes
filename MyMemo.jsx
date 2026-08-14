import React, { useRef } from "react";

function myMemo(Component) {
  return function MemoizedComponent(props) {
    const lastProps = useRef(null);

    
    const propsChanged =
      !lastProps.current ||
      Object.keys(props).some(
        key => props[key] !== lastProps.current[key]
      );

    if (propsChanged) {
      console.log("Props changed, re-rendering...");
      lastProps.current = props;
    } else {
      console.log("Props same, skipping update...");
    }

    
    return <Component {...props} />;
  };
}

export default myMemo;