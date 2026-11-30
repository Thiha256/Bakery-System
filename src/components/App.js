// BakeDay - App
// The data lives here (lifted state) because several components share it:
//   ingredients -> Inventory, ProductList, ProductForm, BakePlanner
//   products    -> Inventory (to block deleting used ingredients), ProductList, ProductForm, BakePlanner
//   orders      -> ProductList (to block deleting cakes with orders), BakePlanner
// Child components change the data by calling the functions passed as props.
import { useState } from "react";
import { initialProducts, initialOrders, initialIngredients } from "../data";

import Inventory from "./Inventory";
import ProductList from "./ProductList";
import ProductForm from "./ProductForm";
import BakePlanner from "./BakePlanner";

function App() {
  const [ingredients, setIngredients] = useState(initialIngredients);
  const [products, setProducts] = useState(initialProducts);
  const [orders] = useState(initialOrders);

  // ---------- Inventory ----------
  function handleAddIngredient(newIngredient) {
    setIngredients((prev) => [...prev, newIngredient]);
  }

  // Sets an ingredient's stock to a new number.
  // The row works out that number (add, use or set), so App needs only one function.
  function handleUpdateStock(ingredientId, newStock) {
    // Make a new array: copy every ingredient, but give the matching one its new stock
    const updatedIngredients = ingredients.map((ing) => {
      if (ing.id === ingredientId) {
        return { ...ing, stock: newStock };
      }
      return ing;
    });

    setIngredients(updatedIngredients);
  }

  // Only called for ingredients that no cake uses (Inventory blocks the others)
  function handleDeleteIngredient(ingredientId) {
    setIngredients((prev) => prev.filter((ing) => ing.id !== ingredientId));
  }

  // ---------- Products ----------
  function handleAddProduct(newProduct) {
    setProducts((prev) => [...prev, newProduct]);
  }

  // Only called for cakes that have no orders (ProductList blocks the others)
  function handleDeleteProduct(productId) {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  }

  return (
    <div className="app">
      <h1>BakeDay</h1>

      {/* Pages 1-7 (customer side, dashboard and orders) go here */}

      {/* Page 8 */}
      <Inventory
        ingredients={ingredients}
        products={products}
        onAddIngredient={handleAddIngredient}
        onUpdateStock={handleUpdateStock}
        onDeleteIngredient={handleDeleteIngredient}
      />
      <hr />

      Page 9
      <ProductList
        products={products}
        ingredients={ingredients}
        orders={orders}
        onDeleteProduct={handleDeleteProduct}
      />
      <hr />

      Page 10
      <ProductForm ingredients={ingredients} onAddProduct={handleAddProduct} />
      <hr />

      {/* Page 11 */}
      <BakePlanner orders={orders} products={products} ingredients={ingredients} />
    </div>
  );
}

export default App;
