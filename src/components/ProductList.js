// Page 9 - Products List
// Shows every cake the baker sells, with its recipe (for ONE cake)
// and the add-ons offered for that cake only.
// The baker can search the cakes by name.
import { useState } from "react";
import Card from "./Card";
import PageHeader from "./PageHeader";
import EmptyState from "./EmptyState";

function ProductList({ products, ingredients, orders, onDeleteProduct }) {
  const [query, setQuery] = useState("");

  // Search: cake name contains what the baker typed (small/capital letters don't matter)
  const shownProducts = products.filter((product) =>
    product.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  function handleClear() {
    setQuery("");
  }

  return (
    <div className="baker-page">
      <div className="baker-top">
        <PageHeader
          title={"Products (" + products.length + ")"}
          subtitle="Every cake you sell, with its recipe and add-ons."
        />

        <input
          className="baker-search"
          type="text"
          placeholder="🔍 Search cakes by name"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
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
          {product.recipe.map((row) => {
            const ing = getIngredient(row.ingredientId); // look it up once per row
            return (
              <tr key={row.ingredientId}>
                <td>{ing.name}</td>
                <td className="right">
                  {row.qtyPerCake} {ing.unit}
                </td>
              </tr>
            );
          })}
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
