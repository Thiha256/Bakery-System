import React, { useState } from "react";
import { initialProducts, initialOrders } from "../data";
import CakeMenu from "./CakeMenu";
import CakeDetails from "./CakeDetails";
import OrderConfirmation from "./OrderConfirmation";

function App() {
  const [products] = useState(initialProducts);
  const [orders, setOrders] = useState(initialOrders);
  const [currentPage, setCurrentPage] = useState("menu");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [lastOrder, setLastOrder] = useState(null);

  // Menu -> Details
  function handleSelectCake(product) {
    setSelectedProduct(product);
    setCurrentPage("details");
  }

  // Details -> Confirmation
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

  return (
    <div className="app">
      {currentPage === "menu" && (
        <CakeMenu products={products} onSelectCake={handleSelectCake} />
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
    </div>
  );
}

export default App;