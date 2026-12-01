// BakeDay - starter App
// Mock data is ready in src/data.js. To use it, uncomment the import below:
import { initialProducts, initialOrders, initialIngredients } from "../data";
import Dashboard from "./DashboardPage";
import OrdersList from "./OrdersListPage";
import OrderDetails from "./OrderDetailsPage";
import { useState } from 'react';

function App() {
  const [orders, setOrders] = useState(initialOrders);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const selectedOrder = orders.find((order) => order.id === selectedOrderId);

  return (
  <div className="app">
      <h1>BakeDay</h1>
      <p>
      Edit <code>src/components/App.js</code> and save to reload.
      </p>
      <Dashboard orders={orders}/>
      {selectedOrder ? (
        <OrderDetails order={selectedOrder} onBack={() => setSelectedOrderId(null)} />
      ) : (
        <OrdersList
          orders={orders}
          setOrders={setOrders}
          onSelectOrder={(orderId) => setSelectedOrderId(orderId)}
        />
      )}
    </div>
);
}

export default App;
