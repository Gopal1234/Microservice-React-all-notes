export function DiscountCalculator({ price, discountFn }) {
  const finalPrice = discountFn(price); // 👈 function prop used here

  return (
    <div>
      <h3>Discount Calculator</h3>
      <p>Original Price: ₹{price}</p>
      <p>Final Price: ₹{finalPrice}</p>
    </div>
  );
}
