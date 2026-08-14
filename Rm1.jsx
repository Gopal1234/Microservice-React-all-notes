import React from "react";

const MyRm = ({ CompanyName }) => {
  console.log("I rendered");
  return (
    <div>
      <p>Welcome to {CompanyName}</p>
    </div>
  );
};


export default React.memo(MyRm);
