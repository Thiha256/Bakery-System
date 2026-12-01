import React from "react";

export default function OrderSummary({ product, chosenAddOns, quantity, collectionDate, total }) {
  return (
    <div>
      <h3>Order Summary</h3>
      <p>{product.name}: ${product.basePrice}</p>
      {chosenAddOns.map((addOn) => (
        <p key={addOn.id}>+ {addOn.name}: ${addOn.price}</p>
      ))}
      <p>Quantity: {quantity}</p>
      <p>Collection date: {collectionDate === "" ? "Not chosen yet" : collectionDate}</p>
      <h3>Total: ${total}</h3>
    </div>
  );
}
