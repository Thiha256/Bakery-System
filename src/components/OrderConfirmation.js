// Customer page - Order confirmation
// One checkout can create several orders (one per cake in the cart),
// all with the same collection date and contact details.
import React from "react";
import { PageHeader, Card } from "./component";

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

      {orders.map((order) => {
        const product = products.find((p) => p.id === order.productId);
        const chosenAddOns = product.addOns.filter((addOn) => order.addOnIds.includes(addOn.id));
        return (
          <Card key={order.id} title={order.id + " · " + product.name}>
            <p>
              Add-ons:{" "}
              {chosenAddOns.length > 0
                ? chosenAddOns.map((addOn) => addOn.name + " (+$" + addOn.price + ")").join(", ")
                : "None"}
            </p>
            <p>Quantity: {order.quantity}</p>
            {order.notes !== "" && <p>Notes: {order.notes}</p>}
            <p>Status: {order.status}</p>
            {order.discount > 0 && <p>Loyalty discount applied: ${order.discount.toFixed(2)}</p>}
            <p><strong>Subtotal: ${order.total}</strong></p>
          </Card>
        );
      })}

      <Card title="Collection">
        <p>Collection date: {firstOrder.collectionDate}</p>
        <p>Name: {firstOrder.customerName}</p>
        <p>Phone: +65 {firstOrder.phone}</p>
        <h3>Total: ${grandTotal}</h3>
      </Card>

      <button onClick={onBackToMenu}>Back to menu</button>
    </div>
  );
}
