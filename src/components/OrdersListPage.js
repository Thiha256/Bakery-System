import { initialProducts, ORDER_STATUS_LABELS } from "../data";
import { formatPickupDate } from "../dateUtils";
import './OrdersList.css';
import { useState } from 'react';

const filterOptions = ["Pending", "Baking", "Ready"];

function OrdersList({ orders, setOrders, selectedStatus, onChangeStatus, selectedPickupDate, onChangePickupDate, onSelectOrder }) {
  const displayedOrders = orders.filter((order) => {
    const matchesDate = selectedPickupDate === "" || order.collectionDate === selectedPickupDate;
    const matchesStatus = selectedStatus === "all" || order.status === selectedStatus;
    return matchesDate && matchesStatus;
  });

  function clearFilters() {
    onChangeStatus("all");
    onChangePickupDate("");
  }

  return(
    <>
      <h1>Orders List</h1>
      <div className="orders-list-controls">
        <label className="planner-select">
          <span>Filter by status</span>
          <select value={selectedStatus} onChange={(event) => onChangeStatus(event.target.value)}>
            <option value="all">All statuses</option>
            {filterOptions.map((status) => (
              <option key={status} value={status}>{ORDER_STATUS_LABELS[status]}</option>
            ))}
          </select>
        </label>
        <label className="planner-select">
          <span>Pickup date</span>
          <input
            type="date"
            value={selectedPickupDate}
            onChange={(event) => onChangePickupDate(event.target.value)}
          />
        </label>
        <button type="button" className="outline small-button" onClick={clearFilters}>
          Clear filters
        </button>
        <SortBy orders={orders} setOrders={setOrders} />
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th scope="col">Order</th>
              <th scope="col">Product</th>
              <th scope="col">Qty</th>
              <th scope="col">Pickup date</th>
              <th scope="col">Status</th>
              <th scope="col">Order Placed</th>
              <th scope="col">Customer Name</th>
              <th scope="col">Details</th>
            </tr>
          </thead>
          <tbody>
            {displayedOrders.map((order) => (
              <OrderRow key={order.id} order={order} onSelectOrder={onSelectOrder} />
            ))}
          </tbody>
        </table>
      </div>
      {displayedOrders.length === 0 && <p>No orders match these filters.</p>}
    </>
  );
}
function OrderRow({ order, onSelectOrder }) {
  const orderNumber = order.id.startsWith("ORD-") ? order.id.slice(4) : order.id;
  return(
    <tr>
      <td>#{orderNumber}</td>
      <td>{initialProducts.find((product) => product.id === order.productId)?.name}</td> 
      <td>{order.quantity}</td> 
      <td><time dateTime={order.collectionDate}>{formatPickupDate(order.collectionDate)}</time></td>
      <td>{ORDER_STATUS_LABELS[order.status] ?? order.status}</td>
      <td><time dateTime={order.createdAt}>{order.createdAt.slice(0, 10)}</time></td>
      <td>{order.customerName}</td>
      <td>
        <button
          type="button"
          aria-label={`View details for order #${orderNumber}`}
          onClick={() => onSelectOrder(order.id)}
        >
          View details
        </button>
      </td>
    </tr>
  )
}

function SortBy({ orders, setOrders }) {
  const [sortOption, setSortOption] = useState("orderId-ascending")

  function sortOrders(sortOption) {
    const sortedOrders = [...orders] //.sort() mutiliates the original array, reassigning first will ensure it rerenders
    if (sortOption === "quantity-ascending") {
      sortedOrders.sort((a, b) => a.quantity - b.quantity);
    }
    else if (sortOption === "quantity-descending") {
      sortedOrders.sort((a, b) => b.quantity - a.quantity)
    }
    else if (sortOption === "collection-ascending") {
      sortedOrders.sort((a, b) => (a.collectionDate).localeCompare(b.collectionDate))
    }
    else if (sortOption === "collection-descending") {
      sortedOrders.sort((a, b) => (b.collectionDate).localeCompare(a.collectionDate))
    }

    else if (sortOption === "orderId-ascending") {
      sortedOrders.sort((a, b) => a.id.localeCompare(b.id))
    }

    setOrders(sortedOrders);
}

  return(
    <label className="planner-select">
        <span>Sort by</span>
        <select value={sortOption} onChange={
            (event) => {
                const config = event.target.value;
                setSortOption(config);
                sortOrders(config);
            }}>
        <option value="orderId-ascending">Order Id, Ascending</option>
        <option value="quantity-ascending">Quantity, Low to High</option>
        <option value="quantity-descending">Quantity, High to Low</option>
        <option value="collection-ascending">Pickup date, Earliest first</option>
        <option value="collection-descending">Pickup date, Latest first</option>
    </select>
    </label>
  )
}
export default OrdersList;
