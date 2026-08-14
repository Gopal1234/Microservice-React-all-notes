import React, { useState, useMemo } from "react";

function UseDemo2() {
  const [price, setPrice] = useState(1000);   // base product price
  const [discount, setDiscount] = useState(10); // discount percentage

  // Memoize the discounted price calculation
  const discountedPrice = useMemo(() => {
    console.log("Calculating discount...");
    return price - (price * discount) / 100;
  }, [price, discount]);
 /* const calculateDiscount = (price, discount) => {
    console.log("Calculating discount...");
    return price - (price * discount) / 100;
  };

  const discountedPrice = calculateDiscount(price, discount);*/

  return (
    <div>
      <h2>useMemo Discount Example</h2>

      <div>
        <label>Product Price: </label>
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
        />
      </div>

      <div>
        <label>Discount (%): </label>
        <input
          type="number"
          value={discount}
          onChange={(e) => setDiscount(Number(e.target.value))}
        />
      </div>

      <p>
        Final Price after discount: <strong>₹{discountedPrice}</strong>
      </p>
    </div>
  );
}

export default UseDemo2;
