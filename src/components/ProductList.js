// Page 9 - Products List
// Shows every cake the baker sells, with its recipe (for ONE cake)
// and the add-ons offered for that cake only.
// The baker can search by cake name and filter with the same bar as the customer menu.
import { useState } from "react";
import Card from "./Card";
import PageHeader from "./PageHeader";
import EmptyState from "./EmptyState";
import SearchFilterBar from "./SearchFilterBar";

function ProductList({ products, ingredients, orders, onDeleteProduct }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  // 1. Search: cake name contains what the baker typed (small/capital letters don't matter)
  const searchedProducts = products.filter((product) =>
    product.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  // 2. Filter: the pill the baker picked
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
    <div className="baker-page">
      <div className="menu-top">
        <PageHeader
          title={"Products (" + products.length + ")"}
          subtitle="Every cake you sell, with its recipe and add-ons."
        />

        <SearchFilterBar
          query={query}
          onSearch={setQuery}
          filter={filter}
          onFilter={setFilter}
        />
      </div>

      {products.length === 0 ? (
        <EmptyState message="No cakes yet. Add one with the Product Form." />
      ) : shownProducts.length === 0 ? (
        <EmptyState
          message="No cakes match your search."
          actionLabel="Clear search"
          onAction={handleClear}
        />
      ) : (
        <div className="baker-grid">
          {shownProducts.map((product) => (
            <ProductItem
              key={product.id}
              product={product}
              ingredients={ingredients}
              orders={orders}
              onDeleteProduct={onDeleteProduct}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// One cake card
function ProductItem({ product, ingredients, orders, onDeleteProduct }) {
  // Look up an ingredient's name and unit from its id
  function getIngredient(ingredientId) {
    return ingredients.filter((ing) => ing.id === ingredientId)[0];
  }

  function handleDelete() {
    // Orders for this cake
    const cakeOrders = orders.filter((order) => order.productId === product.id);

    // Block the delete if any order uses this cake
    if (cakeOrders.length > 0) {
      alert(
        product.name + " has " + cakeOrders.length + " order(s): " +
          cakeOrders.map((order) => order.id).join(", ") + ".\n\n" +
          "You can't delete a cake that has orders."
      );
      return;
    }

    if (window.confirm("Delete " + product.name + "?")) {
      onDeleteProduct(product.id);
    }
  }

  return (
    <Card title={product.name}>
      {product.image && <img className="baker-cake-img" src={product.image} alt={product.name} />}
      <p className="price">${product.basePrice}</p>
      {product.description && <p className="muted">{product.description}</p>}
      <p>
        <span className="tag">
          📅 {product.minAdvanceDays !== undefined ? product.minAdvanceDays : 1} day(s) notice
        </span>
      </p>

      <h4>Recipe (per cake)</h4>
      <table className="data-table compact">
        <tbody>
          {product.recipe.map((row) => (
            <tr key={row.ingredientId}>
              <td>{getIngredient(row.ingredientId).name}</td>
              <td className="right">
                {row.qtyPerCake} {getIngredient(row.ingredientId).unit}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h4>Add-ons</h4>
      {product.addOns.length === 0 ? (
        <p className="muted">No add-ons for this cake.</p>
      ) : (
        <div className="tag-list">
          {product.addOns.map((addOn) => (
            <span className="tag" key={addOn.id}>
              {addOn.name} +${addOn.price}
            </span>
          ))}
        </div>
      )}

      <button className="danger full-width" onClick={handleDelete}>Delete cake</button>
    </Card>
  );
}

export default ProductList;
