import { ORDER_STATUS_LABELS } from "../data";
import { formatPickupDate } from "../dateUtils";
import "./OrderDetails.css";

function OrderDetails({ order, products, onBack }) {
  const product = products.find((item) => item.id === order.productId);
  const orderNumber = order.id.startsWith("ORD-") ? order.id.slice(4) : order.id;
  const status = ORDER_STATUS_LABELS[order.status] ?? order.status;
  const pickup = new Date(`${order.collectionDate}T${order.collectionTime}`);
  const pickupTime = pickup.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

  return (
    <section className="order-details">
      <header className="order-details-header">
        <button type="button" className="outline small-button" onClick={onBack}>Back to orders</button>
        <div className="order-details-heading">
          <h1>Order #{orderNumber}</h1>
          <span className="tag">{status}</span>
        </div>
        <p><strong>Pickup date</strong></p>
        <p>
          <time dateTime={`${order.collectionDate}T${order.collectionTime}`}>
            {`${formatPickupDate(order.collectionDate)} at ${pickupTime}`}
          </time>
        </p>
      </header>

      <div className="order-details-grid">
        <section className="card">
          <h2>Order summary</h2>
          <dl>
            <dt>Cake</dt>
            <dd>{product ? product.name : order.productId}</dd>
            <dt>Quantity</dt>
            <dd>{order.quantity}</dd>
            <dt>Add-ons</dt>
            <dd>
              {order.addOnIds.length > 0 ? (
                <ul>
                  {order.addOnIds.map((id) => (
                    <li key={id}>
                      {product?.addOns.find((addOn) => addOn.id === id)?.name ?? id}
                    </li>
                  ))}
                </ul>
              ) : "None"}
            </dd>
            <dt>Total</dt>
            <dd className="strong">${order.total.toFixed(2)}</dd>
          </dl>
          {order.notes && (
            <div className="order-details-notes">
              <strong>Customer notes</strong>
              <p>{order.notes}</p>
            </div>
          )}
        </section>

        <section className="card">
          <h2>Customer details</h2>
          <dl>
            <dt>Name</dt>
            <dd>{order.customerName}</dd>
            <dt>Phone</dt>
            <dd>{order.phone}</dd>
            <dt>Order placed</dt>
            <dd><time dateTime={order.createdAt}>{order.createdAt.replace("T", " ")}</time></dd>
          </dl>
        </section>
      </div>
    </section>
  );
}

export default OrderDetails;
