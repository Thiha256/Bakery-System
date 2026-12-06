// Customer page - Order confirmation
// One checkout can create several orders (one per cake in the cart),
// all with the same collection date and contact details.
// Everything is shown in one section: each cake (details left, image right),
// then the collection details and the total.
import React from "react";
import { PageHeader } from "./component";

export default function OrderConfirmation({ orders, products, onBackToMenu }) {
  const firstOrder = orders[0];
  const grandTotal = orders.reduce((acc, order) => acc + order.total, 0);

  return (
    <div>
      <PageHeader
        title="Order Received!!"
        subtitle={"Order no. " + orders.map((order) => order.id).join(", ")}
      />
      <p>The baker will confirm your order. Please pay by cash or PayNow on collection.</p>
      <p className="alert success">
        ✓ {"Thank you, " + firstOrder.customerName + "!"}
      </p>

      <div className="card confirm-card">
        {orders.map((order) => {
          const product = products.find((p) => p.id === order.productId);
          const chosenAddOns = product.addOns.filter((addOn) => order.addOnIds.includes(addOn.id));
          return (
            <div key={order.id} className="confirm-item">
              <div className="confirm-info">
                <h3>{order.id + " · " + product.name}</h3>
                <p>
                  Add-ons:{" "}
                  {chosenAddOns.length > 0
                    ? chosenAddOns.map((addOn) => addOn.name + " (+$" + addOn.price + ")").join(", ")
                    : "None"}
                </p>
                <p>Quantity: {order.quantity}</p>
                {order.notes !== "" && <p>Notes: {order.notes}</p>}
                  {order.discount > 0 && (
                    <p>Loyalty discount applied: ${order.discount.toFixed(2)}</p>
                 )}
                <p><strong>Subtotal: ${order.total}</strong></p>
              </div>
              {product.image && (
                <img className="confirm-image" src={product.image} alt={product.name} />
              )}
            </div>
          );
        })}

        <div className="confirm-collection">
          <h3>Collection</h3>
          <p>Collection date: {firstOrder.collectionDate}</p>
          <p>Name: {firstOrder.customerName}</p>
          <p>Phone: +65 {firstOrder.phone}</p>
          <h3>Total: ${grandTotal}</h3>
        </div>
      </div>

      <button onClick={onBackToMenu}>Back to menu</button>
    </div>
  );
}
