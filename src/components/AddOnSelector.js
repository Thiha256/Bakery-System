import React from "react";

export default function AddOnSelector({ addOns, selectedIds, onToggle }) {
  return (
    <div>
      <h3>Add-ons</h3>
      {addOns.map((addOn) => (
        <div key={addOn.id}>
          <input
            type="checkbox"
            checked={selectedIds.includes(addOn.id)}
            onChange={() => onToggle(addOn.id)}
          />
          {addOn.name} (+${addOn.price})
        </div>
      ))}
    </div>
  );
}