// Customer page - Cart
// Every cake in the cart already has its own add-ons, collection date and
// contact details (chosen on the cake page). Here the customer checks the list,
// removes anything they don't want, and places all the orders at once.
import React from "react";
import { getRewardDiscount } from "../data";
import { PageHeader } from "./component";

export default function Cart({ cart, availableReward, products, onRemove, onPlaceAll, onBackToMenu }) {
  if (cart.length === 0) {
    return (
      <div>
        <PageHeader title="Your cart" subtitle="Nothing here yet." />
        <div>
          <p>Your cart is empty.</p>
          <button onClick={onBackToMenu}>Browse cakes</button>
        </div>
      </div>
    );
  }

  function findProduct(productId) {
    return products.find((product) => product.id === productId);
  }

  const cartTotal = cart.reduce((acc, item) => acc + item.total, 0);
  const discount = getRewardDiscount(availableReward, cartTotal);

  return (
    <div>
      <button type="button" className="back-link" onClick={onBackToMenu}>‹ Continue shopping</button>

      <PageHeader title="Your cart" subtitle={cart.length + " item(s)"} />

      <div className="order-layout">
        {/* ---- left side: the cakes ---- */}
        <div className="order-form">
          <section className="form-section">
            <ul className="cart-list">
              {cart.map((item) => {
                const product = findProduct(item.productId);
                const chosenAddOns = product.addOns.filter((addOn) => item.addOnIds.includes(addOn.id));
                return (
                  <li key={item.cartId} className="cart-item">
                    <img src={product.image} alt={product.name} />
                    <div className="cart-item-info">
                      <strong>{product.name} × {item.quantity}</strong>
                      <span className="muted-text">
                        {chosenAddOns.length > 0
                          ? chosenAddOns.map((addOn) => addOn.name).join(", ")
                          : "No add-ons"}
                      </span>
                      <span className="muted-text">
                        📅 {item.collectionDate} · {item.customerName} · +65 {item.phone}
                      </span>
                      {item.notes !== "" && <span className="muted-text">Note: {item.notes}</span>}
                    </div>
                    <div className="cart-item-right">
                      <strong>${item.total}</strong>
                      <button type="button" className="remove-button" onClick={() => onRemove(item.cartId)}>
                        Remove
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>

        {/* ---- right side: summary + button ---- */}
        <aside className="summary-box">
          <h3>Cart summary</h3>
          {cart.map((item) => (
            <p key={item.cartId} className="summary-row">
              <span>{findProduct(item.productId).name} × {item.quantity}</span>
              <span>${item.total}</span>
            </p>
          ))}
          {discount > 0 && (
            <p className="summary-row">
              <span>Loyalty discount</span>
              <span>-${discount.toFixed(2)}</span>
            </p>
          )}
          <p className="summary-row summary-total">
            <span>Total</span>
            <span>${(cartTotal - discount).toFixed(2)}</span>
          </p>

          <button type="button" className="place-order-button" onClick={onPlaceAll}>
            Place all orders
          </button>
        </aside>
      </div>
    </div>
  );
}
