import React from "react";
import PageHeader from "./PageHeader";
import AlertMessage from "./AlertMessage";
import Card from "./Card";

export default function OrderConfirmation({ order, product, onBackToMenu }) {
  const chosenAddOns = product.addOns.filter((addOn) => order.addOnIds.includes(addOn.id));

  return (
    <div>
      <PageHeader title="Order Received!!" subtitle={"Order no. " + order.id} />
      <p>The baker will confirm your order. Please pay by cash or PayNow on collection.</p>
      <AlertMessage type="success" message={"Thank you, " + order.customerName + "!"} />

      <Card title="Your order">
        <p>Cake: {product.name}</p>

        <p>Add-ons:</p>
        {chosenAddOns.length > 0 ? (
          <ul>
            {chosenAddOns.map((addOn) => (
              <li key={addOn.id}>
                {addOn.name} (+${addOn.price})
              </li>
            ))}
          </ul>
        ) : (
          <p>None</p>
        )}

        <p>Quantity: {order.quantity}</p>
        <p>Collection date: {order.collectionDate}</p>
        <p>Name: {order.customerName}</p>
        <p>Phone: +65 {order.phone}</p>
        {order.notes !== "" && <p>Notes: {order.notes}</p>}
        <p>Status: {order.status}</p>
        <h3>Total: ${order.total}</h3>
      </Card>

      <button onClick={onBackToMenu}>Back to menu</button>
    </div>
  );
}