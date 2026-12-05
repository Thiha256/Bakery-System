// Page 10 - Product Form (flexible form)
// The baker adds a cake with:
//   - name, price, description, image URL
//   - any number of recipe rows (ingredient + amount for ONE cake)
//   - any number of add-ons (name + price)
// Customers will only see these add-ons on this cake's order form.
import { useState } from "react";
import Card from "./Card";
import PageHeader from "./PageHeader";

function ProductForm({ ingredients, onAddProduct }) {
  const [name, setName] = useState("");
  const [basePrice, setBasePrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [minAdvanceDays, setMinAdvanceDays] = useState("");
  const [recipe, setRecipe] = useState([{ ingredientId: "", qtyPerCake: "" }]);
  const [addOns, setAddOns] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // ---------- Recipe rows ----------
  function handleAddRecipeRow() {
    setRecipe((prev) => [...prev, { ingredientId: "", qtyPerCake: "" }]);
  }

  function handleRemoveRecipeRow(targetIndex) {
    setRecipe((prev) => prev.filter((row, i) => i !== targetIndex));
  }

  function handleRecipeIngredient(targetIndex, value) {
    setRecipe((prev) =>
      prev.map((row, i) => (i === targetIndex ? { ...row, ingredientId: value } : row))
    );
  }

  function handleRecipeQty(targetIndex, value) {
    setRecipe((prev) =>
      prev.map((row, i) => (i === targetIndex ? { ...row, qtyPerCake: value } : row))
    );
  }

  // ---------- Add-on rows ----------
  function handleAddAddOnRow() {
    setAddOns((prev) => [...prev, { name: "", price: "" }]);
  }

  function handleRemoveAddOnRow(targetIndex) {
    setAddOns((prev) => prev.filter((row, i) => i !== targetIndex));
  }

  function handleAddOnName(targetIndex, value) {
    setAddOns((prev) =>
      prev.map((row, i) => (i === targetIndex ? { ...row, name: value } : row))
    );
  }

  function handleAddOnPrice(targetIndex, value) {
    setAddOns((prev) =>
      prev.map((row, i) => (i === targetIndex ? { ...row, price: value } : row))
    );
  }

  // ---------- Validation ----------

  // Removes every space and makes all letters small, e.g. " Dark Chocolate " -> "darkchocolate"
  function simplifyName(text) {
    return text.replaceAll(" ", "").toLowerCase();
  }

  function validate() {
    if (name.trim() === "") return "Please enter the cake name.";
    if (basePrice === "" || Number(basePrice) <= 0) return "Price must be more than $0.";
    if (
      minAdvanceDays === "" ||
      Number(minAdvanceDays) < 0 ||
      !Number.isInteger(Number(minAdvanceDays))
    ) {
      return "Min advance days must be a whole number, 0 or more.";
    }
    if (Number(minAdvanceDays) > 30) return "Min advance days can't be more than 30.";
    if (recipe.length === 0) return "Add at least one recipe ingredient.";

    const badRecipeRows = recipe.filter(
      (row) => row.ingredientId === "" || row.qtyPerCake === "" || Number(row.qtyPerCake) <= 0
    );
    if (badRecipeRows.length > 0) return "Every recipe row needs an ingredient and an amount above 0.";

    const chosenIds = recipe.map((row) => row.ingredientId);
    const duplicates = chosenIds.filter((id, i) => chosenIds.indexOf(id) !== i);
    if (duplicates.length > 0) return "Each ingredient can only appear once in the recipe.";

    const badAddOns = addOns.filter(
      (row) => row.name.trim() === "" || row.price === "" || Number(row.price) < 0
    );
    if (badAddOns.length > 0) return "Every add-on needs a name and a price ($0 or more).";

    // An add-on can't have the same name as an ingredient (e.g. "Eggs" is an ingredient, not an add-on)
    // Both names are simplified first (no spaces, all small letters),
    // so "Dark Chocolate", "darkchocolate" and " DARK  chocolate " all count as the same.
    const ingredientNames = ingredients.map((ing) => simplifyName(ing.name));
    const addOnsThatAreIngredients = addOns.filter((row) =>
      ingredientNames.includes(simplifyName(row.name))
    );
    if (addOnsThatAreIngredients.length > 0) {
      return addOnsThatAreIngredients[0].name.trim() + " is an ingredient, so it can't be an add-on.";
    }

    return "";
  }

  // ---------- Submit ----------
  function handleSubmit(e) {
    e.preventDefault();

    const problem = validate();
    if (problem !== "") {
      setError(problem);
      setMessage("");
      return;
    }

    const newProduct = {
      id: "p-" + Date.now(),
      name: name.trim(),
      description: description.trim(),
      basePrice: Number(basePrice),
      image: image.trim(),
      active: true,
      minAdvanceDays: Number(minAdvanceDays),
      recipe: recipe.map((row) => ({
        ingredientId: row.ingredientId,
        qtyPerCake: Number(row.qtyPerCake),
      })),
      addOns: addOns.map((row, i) => ({
        id: "a-" + Date.now() + "-" + i,
        name: row.name.trim(),
        price: Number(row.price),
      })),
    };

    onAddProduct(newProduct);

    // Clear the form
    setName("");
    setBasePrice("");
    setDescription("");
    setImage("");
    setMinAdvanceDays("");
    setRecipe([{ ingredientId: "", qtyPerCake: "" }]);
    setAddOns([]);
    setError("");
    setMessage(newProduct.name + " was added to the products list.");
  }

  // Unit of an ingredient, shown next to the amount box
  function getUnit(ingredientId) {
    const matches = ingredients.filter((ing) => ing.id === ingredientId);
    return matches.length > 0 ? matches[0].unit : "";
  }

  return (
    <div className="baker-page">
      <PageHeader title="Add a cake" subtitle="Set the price, the recipe for one cake and its add-ons." />

      <form onSubmit={handleSubmit}>
        <Card title="Cake details">
          <div className="form-row">
            <div className="form-field grow">
              <label>
                <span>Cake name</span>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Chocolate Fudge" />
              </label>
            </div>
            <div className="form-field grow">
              <label>
                <span>Base price ($)</span>
                <input type="number" value={basePrice} onChange={(e) => setBasePrice(e.target.value)} placeholder="0.00" />
              </label>
            </div>
            <div className="form-field grow">
              <label>
                <span>Min advance days</span>
                <input type="number" value={minAdvanceDays} onChange={(e) => setMinAdvanceDays(e.target.value)} min="0" max="30" placeholder="e.g. 2" />
              </label>
            </div>
          </div>
          <p className="muted hint">
            Days after today that customers can't pick. e.g. 2 = tomorrow and the day after are
            blocked, so the earliest collection is 3 days from today.
          </p>
          <div className="form-row">
            <div className="form-field grow">
              <label>
                <span>Description (optional)</span>
                <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="A short line customers will see" />
              </label>
            </div>
            <div className="form-field grow">
              <label>
                <span>Image URL (optional)</span>
                <input type="text" value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://..." />
              </label>
            </div>
          </div>
        </Card>

        <Card title="Recipe (for ONE cake)">
          {recipe.map((row, i) => (
            <div className="row-inputs" key={i}>
              <select value={row.ingredientId} onChange={(e) => handleRecipeIngredient(i, e.target.value)}>
                <option value="">-- Choose ingredient --</option>
                {ingredients.map((ing) => (
                  <option key={ing.id} value={ing.id}>
                    {ing.name}
                  </option>
                ))}
              </select>
              <input
                type="number"
                placeholder="Amount"
                value={row.qtyPerCake}
                onChange={(e) => handleRecipeQty(i, e.target.value)}
              />
              <span className="unit">{getUnit(row.ingredientId)}</span>
              <button type="button" className="small-button danger" onClick={() => handleRemoveRecipeRow(i)}>
                Remove
              </button>
            </div>
          ))}
          <button type="button" className="outline" onClick={handleAddRecipeRow}>
            + Add ingredient
          </button>
        </Card>

        <Card title="Add-ons for this cake">
          {addOns.length === 0 && <p className="muted">No add-ons yet.</p>}
          {addOns.map((row, i) => (
            <div className="row-inputs" key={i}>
              <input
                type="text"
                placeholder="Add-on name (e.g. Extra ganache)"
                value={row.name}
                onChange={(e) => handleAddOnName(i, e.target.value)}
              />
              <input
                type="number"
                placeholder="Price ($)"
                value={row.price}
                onChange={(e) => handleAddOnPrice(i, e.target.value)}
              />
              <button type="button" className="small-button danger" onClick={() => handleRemoveAddOnRow(i)}>
                Remove
              </button>
            </div>
          ))}
          <button type="button" className="outline" onClick={handleAddAddOnRow}>
            + Add add-on
          </button>
        </Card>

        {error !== "" && <p className="alert error">✕ {error}</p>}
        {message !== "" && <p className="alert success">✓ {message}</p>}
        <button className="save-button">Save cake</button>
      </form>
    </div>
  );
}

export default ProductForm;
