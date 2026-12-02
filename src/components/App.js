import React, { useState } from "react";
import { initialProducts, initialOrders } from "../data";
import CakeMenu from "./CakeMenu";
import CakeDetails from "./CakeDetails";
import OrderConfirmation from "./OrderConfirmation";
import Welcome from "./Welcome";

const OPEN_HOUR = 10;  // shop opens 10am
const CLOSE_HOUR = 20; // shop closes 8pm


function App() {
  const [products] = useState(initialProducts);
  const [orders, setOrders] = useState(initialOrders);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [lastOrder, setLastOrder] = useState(null);
  const [favourites, setFavourites] = useState({});
  const [role, setRole] = useState("");               
  const [currentPage, setCurrentPage] = useState("welcome");

  const currentHour = new Date().getHours();
  const isOpen = currentHour >= OPEN_HOUR && currentHour < CLOSE_HOUR;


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
    setOrders((orders) => [...orders, newOrder]); // add to list (L12 Activity 8b)
    setLastOrder(newOrder);
    setCurrentPage("confirmation");
  }

  function handleBackToMenu() {
    setCurrentPage("menu");
  }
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
    function handleFavourite(productId) {
    setFavourites((favourites) => ({
      ...favourites,
      [productId]: (favourites[productId] || 0) + 1,
    }));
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
      {currentPage === "dashboard" && (
        <div>
          <h1>Baker Dashboard</h1>
          <p>Coming soon (Student B). Orders so far: {orders.length}</p>
          <p>Logged in as: {role}</p>
        </div>
      )}
    </div>
    </div>
  );
}

export default App;