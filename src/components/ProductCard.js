import React from "react";

const ProductCard = ({ product, onOrder }) => {
  return (
    <li>
      <img src={product.image} alt={product.name} width="200" />
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p>${product.basePrice}</p>
      <p>
        {product.addOns.length > 0
          ? product.addOns.length + " add-on(s) available"
          : "No add-ons"}
      </p>
      <button onClick={() => onOrder(product)}>Order</button>
    </li>
  );
}
export default ProductCard;