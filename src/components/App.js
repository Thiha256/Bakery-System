// BakeDay - App
// The data lives here (lifted state) because several components share it:
//   ingredients -> Inventory, ProductList, ProductForm, BakePlanner
//   products    -> Inventory (to block deleting used ingredients), ProductList, ProductForm, BakePlanner
//   orders      -> ProductList (to block deleting cakes with orders), BakePlanner
// Child components change the data by calling the functions passed as props.
// Navigation: a "page" state decides which page is shown (no React Router needed).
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

  // Which page is showing right now
  const [page, setPage] = useState("inventory");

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

      {/* Navigation: each button changes the "page" state */}
      <nav>
        {/* Pages 1-7 buttons (customer side, dashboard and orders) go here */}
        <button onClick={() => setPage("inventory")}>Inventory</button>
        <button onClick={() => setPage("products")}>Products</button>
        <button onClick={() => setPage("addCake")}>Add a cake</button>
        <button onClick={() => setPage("planner")}>Bake Planner</button>
      </nav>
      <hr />

      {/* Only the page that matches "page" is shown */}
      {/* Pages 1-7 (customer side, dashboard and orders) go here */}

      {/* Page 8 */}
      {page === "inventory" && (
        <Inventory
          ingredients={ingredients}
          products={products}
          onAddIngredient={handleAddIngredient}
          onUpdateStock={handleUpdateStock}
          onDeleteIngredient={handleDeleteIngredient}
        />
      )}

      {/* Page 9 */}
      {page === "products" && (
        <ProductList
          products={products}
          ingredients={ingredients}
          orders={orders}
          onDeleteProduct={handleDeleteProduct}
        />
      )}

      {/* Page 10 */}
      {page === "addCake" && (
        <ProductForm ingredients={ingredients} onAddProduct={handleAddProduct} />
      )}

      {/* Page 11 */}
      {page === "planner" && (
        <BakePlanner orders={orders} products={products} ingredients={ingredients} />
      )}
    </div>
  );
}

export default App;
