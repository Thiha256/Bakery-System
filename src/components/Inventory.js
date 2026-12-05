// Page 8 - Inventory
// Shows every ingredient with its stock. The baker can add a new ingredient,
// update stock (add, use or set a new value), or delete one. Low-stock ingredients are shown in red.
// An ingredient that a cake uses cannot be deleted; the baker sets its stock to 0 instead,
// so the recipes keep it and the Bake Planner shows it as needed.
import { useState } from "react";
import { UNITS } from "../data";
import Card from "./Card";
import PageHeader from "./PageHeader";
import AlertMessage from "./AlertMessage";
import EmptyState from "./EmptyState";

// Stops the "-", "+" and "e" keys in number boxes, so the baker can't type a negative number.
// (min="0" also stops the arrow buttons going below 0.)
function blockNegativeKeys(e) {
  if (e.key === "-" || e.key === "+" || e.key === "e" || e.key === "E") {
    e.preventDefault();
  }
}

// Low stock = at or below the ingredient's low-stock level (used by the banner and each row)
function isLowStock(ing) {
  return ing.stock <= ing.lowStockLevel;
}

function Inventory({ ingredients, products, onAddIngredient, onUpdateStock, onDeleteIngredient }) {
  // Controlled inputs for the "add ingredient" form
  const [name, setName] = useState("");
  const [unit, setUnit] = useState("g");
  const [stock, setStock] = useState("");
  const [lowStockLevel, setLowStockLevel] = useState("");
  const [error, setError] = useState("");
  const [query, setQuery] = useState(""); // search box for the stock list

  // Derived values (computed from props, so no state needed)
  const lowStockItems = ingredients.filter(isLowStock);

  // Ingredients whose name contains what the baker typed (small/capital letters don't matter)
  const shownIngredients = ingredients.filter((ing) =>
    ing.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  function handleSubmit(e) {
    e.preventDefault();

    // Validation
    if (name.trim() === "") {
      setError("Please enter an ingredient name.");
      return;
    }
    const sameName = ingredients.filter(
      (ing) => ing.name.toLowerCase() === name.trim().toLowerCase()
    );
    if (sameName.length > 0) {
      setError(name + " is already in the inventory.");
      return;
    }
    if (stock === "" || Number(stock) < 0) {
      setError("Stock must be 0 or more.");
      return;
    }
    if (lowStockLevel === "" || Number(lowStockLevel) < 0) {
      setError("Low-stock level must be 0 or more.");
      return;
    }

    const newIngredient = {
      id: "ing-" + Date.now(),
      name: name.trim(),
      unit: unit,
      stock: Number(stock),
      lowStockLevel: Number(lowStockLevel),
    };
    onAddIngredient(newIngredient);

    // Clear the form
    setName("");
    setUnit("g");
    setStock("");
    setLowStockLevel("");
    setError("");
  }

  return (
    <div className="baker-page">
      <PageHeader title="Inventory" subtitle="Check stock, add ingredients and update amounts." />

      {lowStockItems.length > 0 && (
        <AlertMessage
          type="error"
          message={
            lowStockItems.length + " ingredient(s) running low: " +
            lowStockItems.map((ing) => ing.name).join(", ")
          }
        />
      )}

      <Card title="Add a new ingredient">
        <form className="inline-form" onSubmit={handleSubmit}>
          <label className="field">
            <span>Name</span>
            <input
              type="text"
              placeholder="e.g. Flour"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label className="field">
            <span>Unit</span>
            <select value={unit} onChange={(e) => setUnit(e.target.value)}>
              {UNITS.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Stock</span>
            <input
              type="number"
              placeholder="0"
              min="0"
              onKeyDown={blockNegativeKeys}
              value={stock}
              onChange={(e) => setStock(e.target.value)}
            />
          </label>
          <label className="field">
            <span>Low-stock level</span>
            <input
              type="number"
              placeholder="0"
              min="0"
              onKeyDown={blockNegativeKeys}
              value={lowStockLevel}
              onChange={(e) => setLowStockLevel(e.target.value)}
            />
          </label>
          <button>Add</button>
        </form>
        {error !== "" && <AlertMessage type="error" message={error} />}
      </Card>

      <Card title={"Stock list (" + ingredients.length + ")"}>
        {ingredients.length > 0 && (
          <input
            className="baker-search stock-search"
            type="text"
            placeholder="🔍 Search ingredients"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        )}

        {ingredients.length === 0 ? (
          <EmptyState message="No ingredients yet. Add one above." />
        ) : shownIngredients.length === 0 ? (
          <EmptyState
            message={'No ingredients match "' + query.trim() + '".'}
            actionLabel="Clear search"
            onAction={() => setQuery("")}
          />
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Ingredient</th>
                  <th>In stock</th>
                  <th>Low-stock level</th>
                  <th>Status</th>
                  <th>Update stock</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {shownIngredients.map((ing) => (
                  <IngredientRow
                    key={ing.id}
                    ingredient={ing}
                    products={products}
                    onUpdateStock={onUpdateStock}
                    onDeleteIngredient={onDeleteIngredient}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}

// One row of the inventory table
function IngredientRow({ ingredient, products, onUpdateStock, onDeleteIngredient }) {
  const [amount, setAmount] = useState("");

  const isLow = isLowStock(ingredient);

  // Shared check: amount must be filled in and not negative
  function isValid() {
    if (amount === "" || Number(amount) < 0) {
      alert("Enter an amount of 0 or more.");
      return false;
    }
    return true;
  }

  // + Add: stock goes up (e.g. bought more)
  function handleAdd() {
    if (!isValid()) return;
    onUpdateStock(ingredient.id, ingredient.stock + Number(amount));
    setAmount("");
  }

  // - Use: stock goes down (e.g. used for baking), never below 0
  function handleUse() {
    if (!isValid()) return;
    if (Number(amount) > ingredient.stock) {
      alert("You only have " + ingredient.stock + " " + ingredient.unit + " of " + ingredient.name + ".");
      return;
    }
    onUpdateStock(ingredient.id, ingredient.stock - Number(amount));
    setAmount("");
  }

  // Set: replace the stock with a new value (e.g. after counting the pantry)
  function handleSet() {
    if (!isValid()) return;
    onUpdateStock(ingredient.id, Number(amount));
    setAmount("");
  }

  function handleDelete() {
    // Cakes that use this ingredient in their recipe
    const usedIn = products.filter(
      (p) => p.recipe.filter((row) => row.ingredientId === ingredient.id).length > 0
    );

    // Block the delete if any cake uses it
    if (usedIn.length > 0) {
      alert(
        ingredient.name + " is used by " + usedIn.length + " cake(s): " +
          usedIn.map((p) => p.name).join(", ") + ".\n\n" +
          "You can't delete it. If you have run out, use Set to make the stock 0."
      );
      return;
    }

    if (window.confirm("Delete " + ingredient.name + "?")) {
      onDeleteIngredient(ingredient.id);
    }
  }

  return (
    <tr className={isLow ? "row-low" : ""}>
      <td className="strong">{ingredient.name}</td>
      <td>
        {ingredient.stock} {ingredient.unit}
      </td>
      <td>
        {ingredient.lowStockLevel} {ingredient.unit}
      </td>
      <td>
        <span className={isLow ? "status-badge low" : "status-badge ok"}>
          {isLow ? "Low stock" : "OK"}
        </span>
      </td>
      <td>
        <div className="stock-actions">
          <input
            type="number"
            placeholder={ingredient.unit}
            min="0"
            onKeyDown={blockNegativeKeys}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <button className="small-button" onClick={handleAdd}>+ Add</button>
          <button className="small-button outline" onClick={handleUse}>- Use</button>
          <button className="small-button outline" onClick={handleSet}>Set</button>
        </div>
      </td>
      <td>
        <button
          className="icon-button danger"
          onClick={handleDelete}
          title={"Delete " + ingredient.name}
          aria-label={"Delete " + ingredient.name}
        >
          <TrashIcon />
        </button>
      </td>
    </tr>
  );
}

// Small bin icon for the delete button
function TrashIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 6h18" />
      <path d="M8 6V4h8v2" />
      <path d="M6 6l1 14h10l1-14" />
      <path d="M10 11v6M14 11v6" />
    </svg>
  );
}

export default Inventory;
