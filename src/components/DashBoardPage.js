import { ORDER_STATUS_LABELS } from "../data";
import { addDays, formatDate, formatPickupDate } from "../dateUtils";

const overviewStatuses = ["Pending", "Baking", "Ready"]; // only these statuses used for the dashboard

function formatOverviewDate(date) {
  const day = date.getDate();
  const suffixes = ["th", "st", "nd", "rd"];
  const suffix = day >= 11 && day <= 13 ? "th" : suffixes[day % 10] || "th";
  const month = date.toLocaleDateString("en-SG", { month: "long" });
  return `${day}${suffix} ${month}`;
}

function Dashboard({ orders, products, onViewOrders }) {
  const today = new Date();
  const todayDate = formatDate(today);
  const scheduledOrders = orders.filter(
    (order) => order.status !== "Cancelled" && order.status !== "Collected"
  );
  const pickups = scheduledOrders.filter((order) => order.collectionDate === todayDate);
  pickups.sort((firstOrder, secondOrder) => {
    const firstTime = firstOrder.collectionTime || "24:00";
    const secondTime = secondOrder.collectionTime || "24:00";
    return firstTime.localeCompare(secondTime);
  });

  return(
    <div>
      <h1>Order overview for <time dateTime={todayDate}>{formatOverviewDate(today)}</time></h1>
      <OrderOverview orders={orders} onSelectStatus={onViewOrders}>
        <OrderCard title="Pickups due today" count={pickups.length} onClick={() => onViewOrders("all", todayDate)} />
      </OrderOverview>
      <UpcomingOrders orders={scheduledOrders} products={products} today={today} />
      <TodaysPickups orders={pickups} />
    </div>
  )
}

function OrderOverview({ orders, onSelectStatus, children }) {
  return (
    <div className="order-overview-grid">
      {overviewStatuses.map((status) => (
        <OrderCard
          key={status}
          title={ORDER_STATUS_LABELS[status]}
          count={orders.filter((order) => order.status === status).length}
          onClick={() => onSelectStatus(status)}
        />
      ))}
      {children}
    </div>
  );
}

function UpcomingOrders({ orders, products, today }) {
  const firstDate = formatDate(addDays(today, 1));
  const lastDate = formatDate(addDays(today, 7));
  const upcomingOrders = orders.filter(
    (order) => order.collectionDate >= firstDate && order.collectionDate <= lastDate
  );
  upcomingOrders.sort((a, b) => a.collectionDate.localeCompare(b.collectionDate));

  return (
    <section className="card">
      <h2>Upcoming Orders</h2>
      <p>Scheduled for the next 7 days</p>
      {upcomingOrders.length > 0 ? (
        <div className="table-wrap">
          <table className="data-table" aria-label="Upcoming Orders">
            <thead>
              <tr>
                <th scope="col">Order</th>
                <th scope="col">Product</th>
                <th scope="col">Qty</th>
                <th scope="col">Pickup date</th>
                <th scope="col">Status</th>
                <th scope="col">Customer</th>
              </tr>
            </thead>
            <tbody>
              {upcomingOrders.map((order) => {
                const orderNumber = order.id.startsWith("ORD-") ? order.id.slice(4) : order.id;
                const product = products.find((item) => item.id === order.productId);
                const pickupLabel = formatPickupDate(order.collectionDate);

                return (
                  <tr key={order.id}>
                    <td>#{orderNumber}</td>
                    <td>{product ? product.name : order.productId}</td>
                    <td>{order.quantity}</td>
                    <td><time dateTime={order.collectionDate}>{pickupLabel}</time></td>
                    <td>{ORDER_STATUS_LABELS[order.status] || order.status}</td>
                    <td>{order.customerName}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : <p>No upcoming orders.</p>}
    </section>
  );
}

function TodaysPickups({ orders }) {
  return (
    <section className="card">
      <h2>Today's Pickups</h2>
      {orders.length ? (
        <div className="table-wrap">
          <table className="data-table" aria-label="Today's Pickups">
            <thead>
              <tr><th scope="col">Order ID</th><th scope="col">Time</th><th scope="col">Status</th></tr>
            </thead>
            <tbody>
              {orders.map((order) => {
                const orderNumber = order.id.startsWith("ORD-") ? order.id.slice(4) : order.id;
                let pickupTime = "No time specified";
                if (order.collectionTime) {
                  const pickup = new Date(`${order.collectionDate}T${order.collectionTime}`);
                  pickupTime = pickup.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
                }

                return (
                  <tr key={order.id}>
                    <td>#{orderNumber}</td>
                    <td>{pickupTime}</td>
                    <td>{ORDER_STATUS_LABELS[order.status] || order.status}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : <p>No pickups scheduled for today.</p>}
    </section>
  );
}

function OrderCard({ title, count, onClick }) {
  return (
    <div className="product-card">
      <div className="card-body order-overview-card">
        <h3 className="order-overview-title">{title}</h3>
        <div className="order-overview-row">
          <p className="order-overview-count">{count}</p>
          {onClick && (
            <button
              type="button"
              className="order-overview-button"
              aria-label={`View orders: ${title}`}
              onClick={onClick}
            >
              View orders
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
