import React from "react";

export default function AddOnSelector({ addOns, selectedIds, onToggle }) {
  return (
    <div>
      <h3>Add-ons</h3>
      {addOns.map((addOn) => (
        <label
          key={addOn.id}
          className={selectedIds.includes(addOn.id) ? "addon-row selected" : "addon-row"}
        >
          <input
            type="checkbox"
            checked={selectedIds.includes(addOn.id)}
            onChange={() => onToggle(addOn.id)}
          />
          <span className="addon-name">{addOn.name}</span>
          <span className="addon-price">+${addOn.price}</span>
        </label>
      ))}
    </div>
  );
}