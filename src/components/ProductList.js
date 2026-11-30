// Page 9 - Products List
// Shows every cake the baker sells, with its recipe (for ONE cake)
// and the add-ons offered for that cake only.
function ProductList({ products, ingredients, orders, onDeleteProduct }) {
  return (
    <div className="product-list">
      <h2>Products ({products.length})</h2>

      {products.length === 0 ? (
        <p>No cakes yet. Add one with the Product Form.</p>
      ) : (
        <div>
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
    const matches = ingredients.filter((ing) => ing.id === ingredientId);
    if (matches.length === 0) {
      return { name: "Unknown ingredient", unit: "" };
    }
    return matches[0];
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
    <div className="product-item">
      {product.image && <img src={product.image} alt={product.name} width="200" />}
      <h3>
        {product.name} - ${product.basePrice}
      </h3>
      {product.description && <p>{product.description}</p>}

      <h4>Recipe (per cake)</h4>
      <ul>
        {product.recipe.map((row) => (
          <li key={row.ingredientId}>
            {getIngredient(row.ingredientId).name}: {row.qtyPerCake}{" "}
            {getIngredient(row.ingredientId).unit}
          </li>
        ))}
      </ul>

      <h4>Add-ons</h4>
      {product.addOns.length === 0 ? (
        <p>No add-ons for this cake.</p>
      ) : (
        <ul>
          {product.addOns.map((addOn) => (
            <li key={addOn.id}>
              {addOn.name} (+${addOn.price})
              {addOn.extraIngredients.length > 0 &&
                " uses " +
                  addOn.extraIngredients
                    .map(
                      (x) =>
                        x.qty + " " + getIngredient(x.ingredientId).unit + " " +
                        getIngredient(x.ingredientId).name
                    )
                    .join(", ")}
            </li>
          ))}
        </ul>
      )}

      <button onClick={handleDelete}>Delete cake</button>
    </div>
  );
}

export default ProductList;
