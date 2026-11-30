// BakeDay - starter App
// Mock data is ready in src/data.js. To use it, uncomment the import below:
// import { initialProducts, initialOrders, initialIngredients } from "../data";
import OrdersList from "./OrdersListPage";

function App() {
  return (
    <div className="app">
      <h1>BakeDay</h1>
      <p>
        Edit <code>src/components/App.js</code> and save to reload.
        <OrdersList />
      </p>
    </div>
  );
}

export default App;
