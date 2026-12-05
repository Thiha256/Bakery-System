import React, { useState } from "react";
import PageHeader from "./PageHeader";
import SearchFilterBar from "./SearchFilterBar";
import ProductCard from "./ProductCard";

const POPULAR_MIN_ORDERS = 2;

export default function CakeMenu({ products, orders, onSelectCake }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  
  const activeProducts = products.filter((product) => product.active);

  
  const searchedProducts = activeProducts.filter((product) =>
    product.name.toLowerCase().includes(query.toLowerCase())
  );


  const shownProducts = searchedProducts.filter((product) => {
    if (filter === "under50") return product.basePrice < 50;
    if (filter === "addons") return product.addOns.length > 1;
    return true; // "all"
  });
  function countOrders(productId) {
    return orders.filter(
      (order) => order.productId === productId && order.status !== "Cancelled"
    ).length;
  }

  function handleClear() {
    setQuery("");
    setFilter("all");
  }

  return (
    <div>
      <div className="menu-top">
        <PageHeader
          title="Standard Cakes"
          subtitle={"Choose a cake and pick a collection date · " + activeProducts.length + " cakes"}
        />

        <SearchFilterBar
          query={query}
          onSearch={setQuery}
          filter={filter}
          onFilter={setFilter}
        />
      </div>

      {activeProducts.length === 0 ? (
        <div>
          <p>No cakes yet. Please come back later.</p>
        </div>
      ) : shownProducts.length === 0 ? (
        <div>
          <p>No cakes match your search.</p>
          <button onClick={handleClear}>Clear search</button>
        </div>
      ) : (
        <ul className="product-list">
          {shownProducts.map((product) => (
                        <ProductCard
              key={product.id}
              product={product}
              onOrder={(product) => onSelectCake(product, "order")}
              onAddToCart={(product) => onSelectCake(product, "cart")}
              isPopular={countOrders(product.id) >= POPULAR_MIN_ORDERS}
            />
          ))}
        </ul>
      )}
    </div>
  );
}