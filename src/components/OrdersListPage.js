import {initialProducts } from "../data";
import './OrdersList.css';
import { useState } from 'react';

const filterOptions = ["Pending", "Baking", "Ready"];

function OrdersList({ orders, setOrders, onSelectOrder }) {
  const [selectedFilters, setSelectedFilters] = useState([])
  const displayedOrders = orders.filter((order) => 
        selectedFilters.length === 0 || selectedFilters.includes(order.status));
  return(
    <>
      <h1>Orders List</h1>
      <SortBy orders={orders} setOrders={setOrders}/>
      <FilterList selectedFilters={selectedFilters} setSelectedFilters={setSelectedFilters}/>
      <table>
        <tr>
          <th>Order ID</th>
          <th>Customer Name</th>
          <th>Item Name</th>
          <th>Quantity</th>
          <th>Collection Date</th>
          <th>Status</th>
          <th>Order Placed</th>
          <th>Details</th>
        </tr>
        {displayedOrders.map((order) => (
          <OrderRow key={order.id} order={order} onSelectOrder={onSelectOrder} />
        ))}
      </table>  
    </>
  );
}
function OrderRow({ order, onSelectOrder }) {
  return(
    <tr>
      <td>{order.id.slice(4)}</td>
      <td>{order.customerName}</td>
      <td>{initialProducts.find((product) => product.id === order.productId)?.name}</td> 
      <td>{order.quantity}</td> 
      <td><time dateTime={order.collectionDate}>{order.collectionDate}</time></td>
      <td>{order.status}</td>
      <td><time dateTime={order.createdAt}>{order.createdAt.slice(0, 10)}</time></td>
      <td>
        <button
          type="button"
          aria-label={`View details for order ${order.id}`}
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
    <label>
        Sort by:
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
    </label>
  )
}
function FilterList({ selectedFilters, setSelectedFilters }) {
  return(
    <ul className="filter-list">
      {filterOptions.map((option) => 
        <FilterOption key={option} selectedFilters={selectedFilters} setSelectedFilters={setSelectedFilters} status={option}/>)}
    </ul>
  )
}

function FilterOption({ status, selectedFilters, setSelectedFilters }) {
  function updateFilters(status) {
    setSelectedFilters((prev) => {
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
              checked={selectedFilters.includes(status)}
              onChange={() => updateFilters(status)} />
        </label>
    </li>
  );
}

export default OrdersList;
