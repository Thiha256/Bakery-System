import React, { useState } from "react";
import PageHeader from "./PageHeader";
import SearchFilterBar from "./SearchFilterBar";
import ProductCard from "./ProductCard";
import EmptyState from "./EmptyState";

export default function CakeMenu({ products, onSelectCake }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  // only cakes the baker has turned on (active: true)
  const activeProducts = products.filter((product) => product.active);

  // 1. search by name
  const searchedProducts = activeProducts.filter((product) =>
    product.name.toLowerCase().includes(query.toLowerCase())
  );

  // 2. radio filter
  const shownProducts = searchedProducts.filter((product) => {
    if (filter === "under50") return product.basePrice < 50;
    if (filter === "addons") return product.addOns.length > 1;
    return true; // "all"
  });

  function handleClear() {
    setQuery("");
    setFilter("all");
  }

  return (
    <div>
      <PageHeader title="Cake Menu" subtitle={activeProducts.length + " cakes on offer"} />

      <SearchFilterBar
        query={query}
        onSearch={setQuery}
        filter={filter}
        onFilter={setFilter}
      />

      {activeProducts.length === 0 ? (
        <EmptyState message="No cakes yet. Please come back later." />
      ) : shownProducts.length === 0 ? (
        <EmptyState
          message="No cakes match your search."
          actionLabel="Clear search"
          onAction={handleClear}
        />
      ) : (
        <ul>
          {shownProducts.map((product) => (
            <ProductCard key={product.id} product={product} onOrder={onSelectCake} />
          ))}
        </ul>
      )}
    </div>
  );
}