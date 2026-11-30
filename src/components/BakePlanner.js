// Page 11 - Bake Planner
// 1. The baker picks ONE collection date, or "All orders" to combine every
//    order that still needs baking.
// 2. For every order chosen (not cancelled or collected), we add up:
//      quantity x (recipe amount + extra amount from chosen add-ons)
//    to get how much of each ingredient is needed.
// 3. We compare it with the stock to show what is short.
// 4. We also show how many MORE of each cake the leftover stock can make.
import { useState } from "react";

function BakePlanner({ orders, products, ingredients }) {
  // Only orders that still need baking (not cancelled, not collected yet)
  const activeOrders = orders.filter(
    (order) => order.status !== "Cancelled" && order.status !== "Collected"
  );

  // All collection dates that have orders, earliest first, no duplicates
  const dates = [];
  for (const order of activeOrders) {
    if (!dates.includes(order.collectionDate)) {
      dates.push(order.collectionDate);
    }
  }
  dates.sort();

  const [selectedDate, setSelectedDate] = useState(dates.length > 0 ? dates[0] : "");
  // true = combine every active order, false = only the selected date
  const [showAll, setShowAll] = useState(false);

  function handlePickDate(date) {
    setSelectedDate(date);
    setShowAll(false);
  }

  // ---------- Helpers ----------
  function getProduct(productId) {
    const matches = products.filter((p) => p.id === productId);
    return matches.length > 0 ? matches[0] : null;
  }

  // Name of the cake in an order
  function getCakeName(order) {
    const product = getProduct(order.productId);
    if (product === null) return "Unknown cake";
    return product.name;
  }

  // Text for the add-ons a customer chose, e.g. " + Extra chocolate ganache"
  function getAddOnText(order) {
    const product = getProduct(order.productId);
    if (product === null) return "";
    const chosen = product.addOns.filter((addOn) => order.addOnIds.includes(addOn.id));
    if (chosen.length === 0) return "";
    return " + " + chosen.map((addOn) => addOn.name).join(", ");
  }

  // How much of ONE ingredient a single order needs
  function amountForOrder(order, ingredientId) {
    const product = getProduct(order.productId);
    if (product === null) return 0;

    // From the recipe
    const fromRecipe = product.recipe
      .filter((row) => row.ingredientId === ingredientId)
      .reduce((sum, row) => sum + row.qtyPerCake, 0);

    // From the add-ons the customer chose
    const chosenAddOns = product.addOns.filter((addOn) => order.addOnIds.includes(addOn.id));
    const fromAddOns = chosenAddOns.reduce(
      (sum, addOn) =>
        sum +
        addOn.extraIngredients
          .filter((x) => x.ingredientId === ingredientId)
          .reduce((s, x) => s + x.qty, 0),
      0
    );

    return order.quantity * (fromRecipe + fromAddOns);
  }

  // ---------- Calculations (derived from props + state) ----------
  const ordersOnDate = showAll
    ? activeOrders
    : activeOrders.filter((order) => order.collectionDate === selectedDate);

  // Text used in headings and messages
  const periodLabel = showAll ? "all dates (" + dates.length + " dates)" : selectedDate;

  const needs = ingredients
    .map((ing) => {
      const needed = ordersOnDate.reduce((sum, order) => sum + amountForOrder(order, ing.id), 0);
      return {
        id: ing.id,
        name: ing.name,
        unit: ing.unit,
        needed: needed,
        stock: ing.stock,
        short: needed > ing.stock ? needed - ing.stock : 0,
      };
    })
    .filter((row) => row.needed > 0);

  const shortages = needs.filter((row) => row.short > 0);

  // How many more of a cake can be made with stock left after this date's orders
  function maxExtraCakes(product) {
    const perIngredient = product.recipe.map((row) => {
      const ingMatches = ingredients.filter((ing) => ing.id === row.ingredientId);
      const stock = ingMatches.length > 0 ? ingMatches[0].stock : 0;
      const needMatches = needs.filter((n) => n.id === row.ingredientId);
      const alreadyNeeded = needMatches.length > 0 ? needMatches[0].needed : 0;
      const left = stock - alreadyNeeded > 0 ? stock - alreadyNeeded : 0;
      return {
        name: ingMatches.length > 0 ? ingMatches[0].name : "Unknown ingredient",
        cakes: Math.floor(left / row.qtyPerCake),
      };
    });

    if (perIngredient.length === 0) return { name: "-", cakes: 0 };

    // The ingredient that allows the fewest cakes is the limiting one
    return perIngredient.reduce((lowest, current) =>
      current.cakes < lowest.cakes ? current : lowest
    );
  }

  return (
    <div className="bake-planner">
      <h2>Bake Planner</h2>

      <label>
        Collection date:{" "}
        <input
          type="date"
          value={showAll ? "" : selectedDate}
          onChange={(e) => handlePickDate(e.target.value)}
        />
      </label>
      <div>
        <button onClick={() => setShowAll(true)} style={showAll ? { fontWeight: "bold" } : {}}>
          All orders
        </button>
        {dates.map((date) => (
          <button
            key={date}
            onClick={() => handlePickDate(date)}
            style={!showAll && date === selectedDate ? { fontWeight: "bold" } : {}}
          >
            {date}
          </button>
        ))}
      </div>

      {ordersOnDate.length === 0 ? (
        <p>{showAll ? "No orders to bake." : "No orders to collect on " + (selectedDate || "this date") + "."}</p>
      ) : (
        <>
          <h3>
            {ordersOnDate.length} order(s) for {periodLabel}
          </h3>
          <ul>
            {ordersOnDate.map((order) => (
              <li key={order.id}>
                {showAll && order.collectionDate + " - "}
                {order.id}: {order.quantity} x {getCakeName(order)}
                {getAddOnText(order)} ({order.customerName})
              </li>
            ))}
          </ul>

          {shortages.length > 0 ? (
            <p style={{ color: "red" }}>
              Not enough stock:{" "}
              {shortages.map((row) => row.name + " (short " + row.short + " " + row.unit + ")").join(", ")}
              . Please restock in Inventory.
            </p>
          ) : (
            <p style={{ color: "green" }}>
              You have enough stock for every order {showAll ? "combined" : "on this date"}.
            </p>
          )}

          <h3>Ingredients needed {showAll ? "(all orders combined)" : ""}</h3>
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
        {products.map((product) => {
          const result = maxExtraCakes(product);
          return (
            <li key={product.id}>
              {product.name}: {result.cakes} more (limited by {result.name})
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default BakePlanner;
