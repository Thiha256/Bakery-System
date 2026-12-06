import { ORDER_STATUS_LABELS } from "../data";
import { formatPickupDate } from "../dateUtils";
import { Card } from "./component";

function AccountPage({ user, orders, products, onBack, onRedeemPoints }) {
  const currentOrders = orders.filter(
    (order) => order.userId === user.id && order.status !== "Collected" && order.status !== "Cancelled"
  );
  currentOrders.sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return (
    <section>
      <button type="button" className="back-link" onClick={onBack}>‹ Back to cakes</button>
      <h1>My account</h1>
      <Card title={user.name}>
        <p>Email: {user.email}</p>
        <p>Phone: +65 {user.phone}</p>
      </Card>
      <Card title="Loyalty points">
        <p>{user.points} points</p>
        <button type="button" onClick={onRedeemPoints}>Redeem points</button>
      </Card>
      <h2>Current orders</h2>
      {currentOrders.length > 0 ? (
        <div className="table-wrap">
          <table className="data-table" aria-label="Current orders">
            <thead>
              <tr>
                <th scope="col">Order</th>
                <th scope="col">Cake</th>
                <th scope="col">Pickup date</th>
                <th scope="col">Status</th>
                <th scope="col">Total</th>
              </tr>
            </thead>
            <tbody>
              {currentOrders.map((order) => {
                const product = products.find((item) => item.id === order.productId);
                const orderNumber = order.id.startsWith("ORD-") ? order.id.slice(4) : order.id;
                return (
                  <tr key={order.id}>
                    <td>#{orderNumber}</td>
                    <td>{product ? product.name : order.productId}</td>
                    <td><time dateTime={order.collectionDate}>{formatPickupDate(order.collectionDate)}</time></td>
                    <td>{ORDER_STATUS_LABELS[order.status] ?? order.status}</td>
                    <td>${order.total.toFixed(2)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : <p>You have no current orders.</p>}
    </section>
  );
}

export default AccountPage;
