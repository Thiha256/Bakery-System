import { initialProducts, ORDER_STATUS_LABELS } from "../data";
import './OrderDetails.css'

function OrderDetails({ order, onBack }) {
  const product = initialProducts.find((product) => product.id === order.productId);

  return (
    <section>
      <button type="button" onClick={onBack}>Back to orders</button>
      <h2>Order Details</h2>
      <dl>
        <dt>Order ID</dt>
        <dd>{order.id}</dd>
        <dt>Customer Name</dt>
        <dd>{order.customerName}</dd>
        <dt>Phone</dt>
        <dd>{order.phone}</dd>
        <dt>Item</dt>
        <dd>{product ? `${product.name} (${order.productId})` : order.productId}</dd>
        <dt>Quantity</dt>
        <dd>{order.quantity}</dd>
        <dt>Add-ons</dt>
        <dd>
          {order.addOnIds.length ? (
            <ul>
              {order.addOnIds.map((id) => (
                <li key={id}>
                  {product?.addOns.find((addOn) => addOn.id === id)?.name ?? id}
                </li>
              ))}
            </ul>
          ) : "None"}
        </dd>
        <dt>Collection Date</dt>
        <dd><time dateTime={order.collectionDate}>{order.collectionDate}</time></dd>
        <dt>Total</dt>
        <dd>${order.total.toFixed(2)}</dd>
        <dt>Status</dt>
        <dd>{ORDER_STATUS_LABELS[order.status] ?? order.status}</dd>
        <dt>Notes</dt>
        <dd>{order.notes || "None"}</dd>
        <dt>Order Placed</dt>
        <dd><time dateTime={order.createdAt}>{order.createdAt.replace("T", " ")}</time></dd>
      </dl>
    </section>
  );
}

export default OrderDetails;
