// BakeDay - starter App
// Mock data is ready in src/data.js. To use it, uncomment the import below:
import { initialProducts, initialOrders, initialIngredients } from "../data";
import Dashboard from "./DashBoardPage";
import OrdersList from "./OrdersListPage";
import { useState } from 'react';

function App() {
  const [orders, setOrders] = useState(initialOrders);
  return (
  <div className="app">
      <h1>BakeDay</h1>
      <p>
      Edit <code>src/components/App.js</code> and save to reload.
      </p>
      <Dashboard orders={orders}/>
      <OrdersList orders={orders} setOrders={setOrders}/>
    </div>
);
}

export default App;
