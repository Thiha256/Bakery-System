
// BakeDay - App
// The data lives here (lifted state) because several components share it:
//   ingredients -> Inventory, ProductList, ProductForm, BakePlanner
//   products    -> CakeMenu, Inventory, ProductList, ProductForm, BakePlanner
//   orders      -> CakeMenu, ProductList, BakePlanner (customers add new orders)
// Child components change the data by calling the functions passed as props.
// Navigation: a "currentPage" state decides which page is shown (no React Router needed).
import { useState } from "react";
import { initialProducts, initialOrders, initialIngredients } from "../data";
import { makeStartingAvailableDates } from "../dateUtils";

// Customer side
import Welcome from "./Welcome";
import CakeMenu from "./CakeMenu";
import CakeDetails from "./CakeDetails";
import OrderConfirmation from "./OrderConfirmation";
import Cart from "./Cart";

// Baker side
import Inventory from "./Inventory";
import ProductList from "./ProductList";
import ProductForm from "./ProductForm";
import BakePlanner from "./BakePlanner";
import Dashboard from "./DashboardPage";
import OrdersList from "./OrdersListPage";
import OrderDetails from "./OrderDetailsPage";

// Shared layout pieces (all in component.js)
import { Nav } from "./component";

const OPEN_HOUR = 10; // shop opens 10am
const CLOSE_HOUR = 20; // shop closes 8pm

function App() {
  const [ingredients, setIngredients] = useState(initialIngredients);
  const [products, setProducts] = useState(initialProducts);
  const [orders, setOrders] = useState(initialOrders);
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedPickupDate, setSelectedPickupDate] = useState("");
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const selectedOrder = orders.find((order) => order.id === selectedOrderId);

  const [selectedProduct, setSelectedProduct] = useState(null);
  // "order" = Place pre-order now, "cart" = Add to cart
  const [detailsMode, setDetailsMode] = useState("order");
  const [lastOrders, setLastOrders] = useState([]);
  // Cakes the customer added but has not ordered yet
  const [cart, setCart] = useState([]);
  // Dates open for collection ("YYYY-MM-DD"): every day for the next month
  const [availableDates] = useState(makeStartingAvailableDates);
  const [role, setRole] = useState("");

  // Which page is showing right now
  const [currentPage, setCurrentPage] = useState("welcome");

  const currentHour = new Date().getHours();
  const isOpen = currentHour >= OPEN_HOUR && currentHour < CLOSE_HOUR;

  // ---------- Navigation ----------
  function openOrders(status, pickupDate = "") {
    setSelectedStatus(status);
    setSelectedPickupDate(pickupDate);
    setSelectedOrderId(null);
    setCurrentPage("orders");
  }

  function handleChooseRole(newRole) {
    setRole(newRole);
    if (newRole === "customer") {
      setCurrentPage("menu");
    } else {
      setCurrentPage("dashboard");
    }
  }

  // "Log out": back to the log in page and empty the cart
  function handleGoHome() {
    setRole("");
    setCart([]);
    setCurrentPage("welcome");
  }

  function handleBackToMenu() {
    setCurrentPage("menu");
  }

  // ---------- Customer ----------
  // mode: "order" (Order button) or "cart" (Add to cart button)
  function handleSelectCake(product, mode) {
    setSelectedProduct(product);
    setDetailsMode(mode);
    setCurrentPage("details");
  }

  // Turns order data into real orders (gives each one an id and "Pending" status)
  function saveOrders(orderDataList) {
    const newOrders = orderDataList.map((orderData, index) => ({
      ...orderData,
      id: "ORD-" + (1001 + orders.length + index),
      status: "Pending",
    }));
    setOrders((prev) => [...prev, ...newOrders]);
    setLastOrders(newOrders);
    setCurrentPage("confirmation");
  }

  // "Place pre-order" on the cake page: one order straight away
  function handlePlaceOrder(orderData) {
    saveOrders([orderData]);
  }

  // ---------- Cart ----------
  function handleAddToCart(orderData) {
    const newItem = { ...orderData, cartId: Date.now() };
    setCart((prev) => [...prev, newItem]);
    setCurrentPage("cart");
  }

  function handleRemoveFromCart(cartId) {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  }

  // "Place all orders" in the cart: every cake becomes its own order
  function handlePlaceAll() {
    const orderDataList = cart.map((item) => {
      const { cartId, ...orderData } = item; // cartId is only needed inside the cart
      return orderData;
    });
    saveOrders(orderDataList);
    setCart([]);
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
    <div className={role === "baker" ? "baker-bg" : ""}>
      {/* Opening-hours bar: customer pages only (hidden on Welcome and for the baker) */}
      {currentPage !== "welcome" && role !== "baker" && (
        <div className="top-bar">
          {isOpen ? "Open now" : "Closed now"} · Open daily 10am–8pm · Pre-orders welcome
        </div>
      )}

      <div className="app">
        {currentPage !== "welcome" && (
          <header className="site-header">
            <span className="logo">BakeDay</span>
            <div className="header-buttons">
              {role === "customer" && (
                <button className="cart-button" onClick={() => setCurrentPage("cart")}>
                  🛒 Cart ({cart.length})
                </button>
              )}
              <button className="home-button" onClick={handleGoHome}>Log out</button>
            </div>
          </header>
        )}

        {/* Baker navigation (Nav.js): shown on every baker page */}
        {role === "baker" && (
          <Nav
            currentPage={currentPage}
            onNavigate={(page) => {
              setSelectedStatus("all");
              setSelectedPickupDate("");
              setSelectedOrderId(null);
              setCurrentPage(page);
            }}
          />
        )}

        {/* ----- Customer pages ----- */}
        {currentPage === "welcome" && <Welcome onChooseRole={handleChooseRole} />}

        {currentPage === "menu" && (
          <CakeMenu
            products={products}
            orders={orders}
            onSelectCake={handleSelectCake}
          />
        )}

        {currentPage === "details" && (
          <CakeDetails
            product={selectedProduct}
            mode={detailsMode}
            availableDates={availableDates}
            onPlaceOrder={handlePlaceOrder}
            onAddToCart={handleAddToCart}
            onBack={handleBackToMenu}
          />
        )}

        {currentPage === "cart" && (
          <Cart
            cart={cart}
            products={products}
            onRemove={handleRemoveFromCart}
            onPlaceAll={handlePlaceAll}
            onBackToMenu={handleBackToMenu}
          />
        )}

        {currentPage === "confirmation" && (
          <OrderConfirmation
            orders={lastOrders}
            products={products}
            onBackToMenu={handleBackToMenu}
          />
        )}

        {/* ----- Baker pages ----- */}
        {currentPage === "dashboard" && (
          <div className="baker-page">
            <Dashboard orders={orders} products={products} onViewOrders={openOrders} />
          </div>
        )}

        {currentPage === "orders" && (
          <div className="baker-page">
            {selectedOrder ? (
              <OrderDetails
                order={selectedOrder}
                onBack={() => setSelectedOrderId(null)}
              />
            ) : (
              <OrdersList
                orders={orders}
                setOrders={setOrders}
                selectedStatus={selectedStatus}
                onChangeStatus={setSelectedStatus}
                selectedPickupDate={selectedPickupDate}
                onChangePickupDate={setSelectedPickupDate}
                onSelectOrder={(orderId) => setSelectedOrderId(orderId)}
              />
            )}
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
