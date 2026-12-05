// BakeDay - App
// The data lives here (lifted state) because several components share it:
//   ingredients -> Inventory, ProductList, ProductForm, BakePlanner
//   products    -> CakeMenu, Inventory, ProductList, ProductForm, BakePlanner
//   orders      -> CakeMenu, ProductList, BakePlanner (customers add new orders)
// Child components change the data by calling the functions passed as props.
// Navigation: a "currentPage" state decides which page is shown (no React Router needed).
import { useState } from "react";
import { initialProducts, initialOrders, initialIngredients } from "../data";

// Customer side
import Welcome from "./Welcome";
import CakeMenu from "./CakeMenu";
import CakeDetails from "./CakeDetails";
import OrderConfirmation from "./OrderConfirmation";

// Baker side
import Inventory from "./Inventory";
import ProductList from "./ProductList";
import ProductForm from "./ProductForm";
import BakePlanner from "./BakePlanner";

const OPEN_HOUR = 10; // shop opens 10am
const CLOSE_HOUR = 20; // shop closes 8pm

function App() {
  const [ingredients, setIngredients] = useState(initialIngredients);
  const [products, setProducts] = useState(initialProducts);
  const [orders, setOrders] = useState(initialOrders);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [lastOrder, setLastOrder] = useState(null);
  const [favourites, setFavourites] = useState({});
  const [role, setRole] = useState("");

  // Which page is showing right now
  const [currentPage, setCurrentPage] = useState("welcome");

  const currentHour = new Date().getHours();
  const isOpen = currentHour >= OPEN_HOUR && currentHour < CLOSE_HOUR;

  // ---------- Navigation ----------
  function handleChooseRole(newRole) {
    setRole(newRole);
    if (newRole === "customer") {
      setCurrentPage("menu");
    } else {
      setCurrentPage("dashboard");
    }
  }

  function handleGoHome() {
    setRole("");
    setCurrentPage("welcome");
  }

  function handleBackToMenu() {
    setCurrentPage("menu");
  }

  // ---------- Customer ----------
  function handleSelectCake(product) {
    setSelectedProduct(product);
    setCurrentPage("details");
  }

  function handlePlaceOrder(orderData) {
    const newOrder = {
      ...orderData,
      id: "ORD-" + (1001 + orders.length),
      status: "Pending",
    };
    setOrders((prev) => [...prev, newOrder]);
    setLastOrder(newOrder);
    setCurrentPage("confirmation");
  }

  function handleFavourite(productId) {
    setFavourites((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1,
    }));
  }

  // ---------- Inventory ----------
  function handleAddIngredient(newIngredient) {
    setIngredients((prev) => [...prev, newIngredient]);
  }

  // Sets an ingredient's stock to a new number.
  // The row works out that number (add, use or set), so App needs only one function.
  function handleUpdateStock(ingredientId, newStock) {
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
    <div>
      {currentPage !== "welcome" && (
        <div className="top-bar">
          {isOpen ? "Open now" : "Closed now"} · Open daily 10am–8pm · Pre-orders welcome
        </div>
      )}

      <div className="app">
        {currentPage !== "welcome" && (
          <header className="site-header">
            <span className="logo">BakeDay</span>
            <button className="home-button" onClick={handleGoHome}>Home</button>
          </header>
        )}

        {/* Baker navigation: each button changes the "currentPage" state */}
        {role === "baker" && (
          <>
            <nav>
              <button onClick={() => setCurrentPage("dashboard")}>Dashboard</button>
              <button onClick={() => setCurrentPage("inventory")}>Inventory</button>
              <button onClick={() => setCurrentPage("products")}>Products</button>
              <button onClick={() => setCurrentPage("addCake")}>Add a cake</button>
              <button onClick={() => setCurrentPage("planner")}>Bake Planner</button>
            </nav>
            <hr />
          </>
        )}

        {/* ----- Customer pages ----- */}
        {currentPage === "welcome" && <Welcome onChooseRole={handleChooseRole} />}

        {currentPage === "menu" && (
          <CakeMenu
            products={products}
            orders={orders}
            favourites={favourites}
            onFavourite={handleFavourite}
            onSelectCake={handleSelectCake}
          />
        )}

        {currentPage === "details" && (
          <CakeDetails
            product={selectedProduct}
            onPlaceOrder={handlePlaceOrder}
            onBack={handleBackToMenu}
          />
        )}

        {currentPage === "confirmation" && (
          <OrderConfirmation
            order={lastOrder}
            product={selectedProduct}
            onBackToMenu={handleBackToMenu}
          />
        )}

        {/* ----- Baker pages ----- */}
        {currentPage === "dashboard" && (
          <div>
            <h1>Baker Dashboard</h1>
            <p>Coming soon (Student B). Orders so far: {orders.length}</p>
            <p>Logged in as: {role}</p>
          </div>
        )}

        {/* Page 8 */}
        {currentPage === "inventory" && (
          <Inventory
            ingredients={ingredients}
            products={products}
            onAddIngredient={handleAddIngredient}
            onUpdateStock={handleUpdateStock}
            onDeleteIngredient={handleDeleteIngredient}
          />
        )}

        {/* Page 9 */}
        {currentPage === "products" && (
          <ProductList
            products={products}
            ingredients={ingredients}
            orders={orders}
            onDeleteProduct={handleDeleteProduct}
          />
        )}

        {/* Page 10 */}
        {currentPage === "addCake" && (
          <ProductForm ingredients={ingredients} onAddProduct={handleAddProduct} />
        )}

        {/* Page 11 */}
        {currentPage === "planner" && (
          <BakePlanner orders={orders} products={products} ingredients={ingredients} />
        )}
      </div>
    </div>
  );
}

export default App;
