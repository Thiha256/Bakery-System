import React from "react";

export default function OrderSummary({ product, chosenAddOns, quantity, collectionDate, total }) {
  return (
    <div>
      <h3>Order summary</h3>

      <div className="summary-cake">
        <img src={product.image} alt={product.name} />
        <strong>{product.name}</strong>
      </div>

      <p className="summary-row">
        <span>Cake × {quantity}</span>
        <span>${product.basePrice * quantity}</span>
      </p>
      {chosenAddOns.map((addOn) => (
        <p key={addOn.id} className="summary-row">
          <span>{addOn.name} × {quantity}</span>
          <span>${addOn.price * quantity}</span>
        </p>
      ))}
      {collectionDate !== undefined && (
        <p className="summary-row">
          <span>Collection date</span>
          {collectionDate === "" ? <em>Not chosen yet</em> : <span>{collectionDate}</span>}
        </p>
      )}

      <p className="summary-row summary-total">
        <span>Total</span>
        <span>${total}</span>
      </p>
    </div>
  );
}
