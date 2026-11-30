import { initialOrders, initialProducts } from "../data";
import './OrdersList.css';
import { useState } from 'react';

const filterOptions = ["Pending", "Baking", "Ready"];

function OrdersList() {
  const [orders, setOrders] = useState(initialOrders);
  const [filters, setFilters] = useState([])
  const displayedOrders = orders.filter((order) => 
    filters.length === 0 || filters.includes(order.status));
  return(
    <>
      <h1>Orders List</h1>
      <SortBy orders={orders} setOrders={setOrders}/>
      <FilterList filters={filters} setFilters={setFilters}/>
      <table>
        <tr>
          <th>Order ID</th>
          <th>Customer Name</th>
          <th>Item Name</th>
          <th>Quantity</th>
          <th>Collection Date</th>
          <th>Status</th>
          <th>Order Placed</th>
        </tr>
        {displayedOrders.map((order) => <Order order={order}/>)}
      </table>  
      </>
  );
}
function Order({ order }) {
  return(
    <tr>
      <td>{order.id.slice(4)}</td>
      <td>{order.customerName}</td>
      <td>{initialProducts.find((product) => product.id === order.productId)?.name}</td> 
      <td>{order.quantity}</td> 
      <td>{order.collectionDate}</td>
      <td>{order.status}</td>
      <td>{order.createdAt.slice(0, 10)}</td>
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
    <select value={sortOption} onChange={
            (event) => {
              const config = event.target.value;
              setSortOption(config);
              sortOrders(config);
            }}>
      <option value="orderId-ascending">Order Id, Ascending</option>
      <option value="quantity-ascending">Quantity, Low to High</option>
      <option value="quantity-descending">Quantity, High to Low</option>
      <option value="collection-ascending">Collection Date, Earliest first</option>
      <option value="collection-descending">Collection Date, Latest first</option>
  </select>
  )
}
function FilterList({ filters, setFilters }) {
  return(
    <ul>
      {filterOptions.map((option) => 
        <FilterOption filters={filters} setFilters={setFilters} status={option}/>)}
    </ul>
  )
}

function FilterOption({ status, filters, setFilters }) {
  function updateFilters(status) {
    setFilters((prev) => {
      if (prev.includes(status)) {
        return prev.filter((option) => option !== status );
      } else {
        return [...prev, status];
      }
    });
    }

  return(
    <li>
      <label className="filter-option">
        {status}
        <input type="checkbox" 
              value={status}
              checked={filters.includes(status)}
              onChange={() => updateFilters(status)} />
        </label>
    </li>
  );
}

export default OrdersList;