// Page 9 - Products List
// Shows every cake the baker sells, with its recipe (for ONE cake)
// and the add-ons offered for that cake only.
import Card from "./Card";
import PageHeader from "./PageHeader";
import EmptyState from "./EmptyState";

function ProductList({ products, ingredients, orders, onDeleteProduct }) {
  return (
    <div className="baker-page">
      <PageHeader
        title={"Products (" + products.length + ")"}
        subtitle="Every cake you sell, with its recipe and add-ons."
      />

      {products.length === 0 ? (
        <EmptyState message="No cakes yet. Add one with the Product Form." />
      ) : (
        <div className="baker-grid">
          {products.map((product) => (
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
