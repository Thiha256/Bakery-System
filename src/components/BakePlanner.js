// Page 11 - Bake Planner
// 1. The baker picks one collection date, or "All orders".
// 2. For each ingredient, we add up: quantity x recipe amount, for every chosen order.
// 3. We compare that with the stock to show what is short.
// 4. We show how many MORE of each cake the leftover stock can make.
import { useState } from "react";

function BakePlanner({ orders, products, ingredients }) {
  // ---------- 1. Which orders to plan for ----------

  // Only orders that still need baking (not cancelled, not collected yet)
  const activeOrders = orders.filter(
    (order) => order.status !== "Cancelled" && order.status !== "Collected"
  );

  // Collection dates for the buttons: no repeats, earliest first
  const dates = [];
  for (const order of activeOrders) {
    if (!dates.includes(order.collectionDate)) {
      dates.push(order.collectionDate);
    }
  }
  dates.sort();

  // What the baker picked: "all", or one date like "2026-12-05"
  const [selected, setSelected] = useState(dates.length > 0 ? dates[0] : "all");

  // The orders we plan for
  let chosenOrders = activeOrders;
  if (selected !== "all") {
    chosenOrders = activeOrders.filter((order) => order.collectionDate === selected);
  }

  // ---------- 2. Helpers ----------

  // Find a cake by its id
  function getProduct(productId) {
    return products.filter((p) => p.id === productId)[0];
  }

  // Cake name for an order line
  function getCakeName(order) {
    return getProduct(order.productId).name;
  }

  // Add-on names for an order line, e.g. " + Extra chocolate ganache"
  function getAddOnText(order) {
    const product = getProduct(order.productId);
    const chosen = product.addOns.filter((addOn) => order.addOnIds.includes(addOn.id));
    if (chosen.length === 0) return "";
    return " + " + chosen.map((addOn) => addOn.name).join(", ");
  }

  // How much of one ingredient ONE cake needs (0 if it is not in the recipe)
  function amountPerCake(product, ingredientId) {
    const row = product.recipe.filter((r) => r.ingredientId === ingredientId)[0];
    return row ? row.qtyPerCake : 0;
  }

  // ---------- 3. Ingredients needed ----------

  const needs = [];
  for (const ing of ingredients) {
    // Add up this ingredient for every chosen order
    let needed = 0;
    for (const order of chosenOrders) {
      const product = getProduct(order.productId);
      needed = needed + order.quantity * amountPerCake(product, ing.id);
    }

    // Only list ingredients that are actually needed
    if (needed > 0) {
      const short = needed > ing.stock ? needed - ing.stock : 0;
      needs.push({
        id: ing.id,
        name: ing.name,
        unit: ing.unit,
        needed: needed,
        stock: ing.stock,
        short: short,
      });
    }
  }

  const shortages = needs.filter((row) => row.short > 0);

  // ---------- 4. Extra cakes the stock still allows ----------

  // Stock left of one ingredient after the chosen orders (never below 0)
  function stockLeft(ingredientId) {
    const ing = ingredients.filter((i) => i.id === ingredientId)[0];
    const neededRow = needs.filter((n) => n.id === ingredientId)[0];
    const needed = neededRow ? neededRow.needed : 0; // 0 if the chosen orders don't use it
    return ing.stock > needed ? ing.stock - needed : 0;
  }

  // Name of an ingredient from its id
  function ingredientName(ingredientId) {
    return ingredients.filter((i) => i.id === ingredientId)[0].name;
  }

  // How many MORE of this cake can be made, and which ingredient runs out first
  function extraCakes(product) {
    // 1. How many cakes each recipe ingredient would allow on its own
    const perIngredient = product.recipe.map((row) => ({
      name: ingredientName(row.ingredientId),
      cakes: Math.floor(stockLeft(row.ingredientId) / row.qtyPerCake),
    }));

    // 2. The smallest number is the answer
    const fewest = Math.min(...perIngredient.map((x) => x.cakes));

    // 3. The ingredient that gave that number is the one holding it back
    const limiting = perIngredient.filter((x) => x.cakes === fewest)[0];

    return { cakes: fewest, limitedBy: limiting.name };
  } 

  // ---------- What is shown ----------

  return (
    <div className="bake-planner">
      <h2>Bake Planner</h2>

      {/* Choose which orders to plan for */}
      <div>
        <button onClick={() => setSelected("all")}>All orders</button>
        {dates.map((date) => (
          <button key={date} onClick={() => setSelected(date)}>
            {date}
          </button>
        ))}
      </div>
      <p>Showing: {selected === "all" ? "all orders" : selected}</p>

      {chosenOrders.length === 0 && <p>No orders to bake.</p>}

      {chosenOrders.length > 0 && (
        <>
          <h3>Orders ({chosenOrders.length})</h3>
          <ul>
            {chosenOrders.map((order) => (
              <li key={order.id}>
                {order.collectionDate} - {order.id}: {order.quantity} x {getCakeName(order)}
                {getAddOnText(order)} ({order.customerName})
              </li>
            ))}
          </ul>

          {shortages.length > 0 && (
            <p style={{ color: "red" }}>
              Not enough stock: {shortages.map((row) => row.name).join(", ")}. Please restock in
              Inventory.
            </p>
          )}
          {shortages.length === 0 && (
            <p style={{ color: "green" }}>You have enough stock for these orders.</p>
          )}

          <h3>Ingredients needed</h3>
          <table>
            <thead>
              <tr>
                <th>Ingredient</th>
                <th>Needed</th>
                <th>In stock</th>
                <th>Short</th>
              </tr>
            </thead>
            <tbody>
              {needs.map((row) => (
                <tr key={row.id} style={row.short > 0 ? { color: "red" } : {}}>
                  <td>{row.name}</td>
                  <td>
                    {row.needed} {row.unit}
                  </td>
                  <td>
                    {row.stock} {row.unit}
                  </td>
                  <td>{row.short > 0 ? row.short + " " + row.unit : "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      <h3>Extra cakes you can still accept</h3>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.name}: {extraCakes(product).cakes} more (limited by{" "}
            {extraCakes(product).limitedBy})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BakePlanner;
