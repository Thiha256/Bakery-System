import React from "react";

function FormInput({ label, type, value, onChange, error, min, max, placeholder }) {
  return (
    <div className="form-field grow">
      <label>
        <span>{label}</span>
        <input
          type={type}
          value={value}
          onChange={onChange}
          min={min}
          max={max}
          placeholder={placeholder}
        />
      </label>
      {error ? <p>{error}</p> : null}
    </div>
  );
}
export default FormInput;