import React from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from './cartSlice';

function Product({ product }) {
  const dispatch = useDispatch();

  return (
    <div>
      <h3>{product.name}</h3>
      <button onClick={() => dispatch(addItem(product))}>
        Add to Cart
      </button>
    </div>
  );
}

export default Product;