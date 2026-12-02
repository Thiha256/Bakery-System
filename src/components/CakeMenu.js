import React, { useState } from "react";
import PageHeader from "./PageHeader";
import SearchFilterBar from "./SearchFilterBar";
import ProductCard from "./ProductCard";
import EmptyState from "./EmptyState";

const POPULAR_MIN_ORDERS = 2;

export default function CakeMenu({ products, orders, favourites, onFavourite, onSelectCake }) {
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
        <EmptyState message="No cakes yet. Please come back later." />
      ) : shownProducts.length === 0 ? (
        <EmptyState
          message="No cakes match your search."
          actionLabel="Clear search"
          onAction={handleClear}
        />
      ) : (
        <ul className="product-list">
          {shownProducts.map((product) => (
                        <ProductCard
              key={product.id}
              product={product}
              onOrder={onSelectCake}
              isPopular={countOrders(product.id) >= POPULAR_MIN_ORDERS}
              favouriteCount={favourites[product.id] || 0}
              onFavourite={() => onFavourite(product.id)}
            />
          ))}
        </ul>
      )}
    </div>
  );
}