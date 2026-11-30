// Page 10 - Product Form (flexible form)
// The baker adds a cake with:
//   - name, price, description, image URL
//   - any number of recipe rows (ingredient + amount for ONE cake)
//   - any number of add-ons (name + price, and optionally an extra ingredient it uses)
// Customers will only see these add-ons on this cake's order form.
import { useState } from "react";

function ProductForm({ ingredients, onAddProduct }) {
  const [name, setName] = useState("");
  const [basePrice, setBasePrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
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
    setAddOns((prev) => [...prev, { name: "", price: "", extraIngredientId: "", extraQty: "" }]);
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

  function handleAddOnIngredient(targetIndex, value) {
    setAddOns((prev) =>
      prev.map((row, i) => (i === targetIndex ? { ...row, extraIngredientId: value } : row))
    );
  }

  function handleAddOnQty(targetIndex, value) {
    setAddOns((prev) =>
      prev.map((row, i) => (i === targetIndex ? { ...row, extraQty: value } : row))
    );
  }

  // ---------- Validation ----------
  function validate() {
    if (name.trim() === "") return "Please enter the cake name.";
    if (basePrice === "" || Number(basePrice) <= 0) return "Price must be more than $0.";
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

    const missingExtraQty = addOns.filter(
      (row) => row.extraIngredientId !== "" && (row.extraQty === "" || Number(row.extraQty) <= 0)
    );
    if (missingExtraQty.length > 0) return "Enter how much extra ingredient each add-on uses.";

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
      recipe: recipe.map((row) => ({
        ingredientId: row.ingredientId,
        qtyPerCake: Number(row.qtyPerCake),
      })),
      addOns: addOns.map((row, i) => ({
        id: "a-" + Date.now() + "-" + i,
        name: row.name.trim(),
        price: Number(row.price),
        extraIngredients:
          row.extraIngredientId === ""
            ? []
            : [{ ingredientId: row.extraIngredientId, qty: Number(row.extraQty) }],
      })),
    };

    onAddProduct(newProduct);

    // Clear the form
    setName("");
    setBasePrice("");
    setDescription("");
    setImage("");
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
    <div className="product-form">
      <h2>Add a cake</h2>

      <form onSubmit={handleSubmit}>
        <h3>Cake details</h3>
        <input
          type="text"
          placeholder="Cake name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Base price ($)"
          value={basePrice}
          onChange={(e) => setBasePrice(e.target.value)}
        />
        <input
          type="text"
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="text"
          placeholder="Image URL (optional)"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />

        <h3>Recipe (for ONE cake)</h3>
        {recipe.map((row, i) => (
          <div key={i}>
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
            <span> {getUnit(row.ingredientId)} </span>
            <button type="button" onClick={() => handleRemoveRecipeRow(i)}>
              Remove
            </button>
          </div>
        ))}
        <button type="button" onClick={handleAddRecipeRow}>
          + Add ingredient
        </button>

        <h3>Add-ons for this cake</h3>
        {addOns.length === 0 && <p>No add-ons yet.</p>}
        {addOns.map((row, i) => (
          <div key={i}>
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
            <select
              value={row.extraIngredientId}
              onChange={(e) => handleAddOnIngredient(i, e.target.value)}
            >
              <option value="">No extra ingredient</option>
              {ingredients.map((ing) => (
                <option key={ing.id} value={ing.id}>
                  {ing.name}
                </option>
              ))}
            </select>
            {row.extraIngredientId !== "" && (
              <>
                <input
                  type="number"
                  placeholder="Extra amount"
                  value={row.extraQty}
                  onChange={(e) => handleAddOnQty(i, e.target.value)}
                />
                <span> {getUnit(row.extraIngredientId)} </span>
              </>
            )}
            <button type="button" onClick={() => handleRemoveAddOnRow(i)}>
              Remove
            </button>
          </div>
        ))}
        <button type="button" onClick={handleAddAddOnRow}>
          + Add add-on
        </button>

        <div>
          <button>Save cake</button>
        </div>
        {error !== "" && <p style={{ color: "red" }}>{error}</p>}
        {message !== "" && <p style={{ color: "green" }}>{message}</p>}
      </form>
    </div>
  );
}

export default ProductForm;
