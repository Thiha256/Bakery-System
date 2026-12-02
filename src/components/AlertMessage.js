import React from "react";

export default function AlertMessage({ type, message }) {
  return (
    <p className={type === "success" ? "alert success" : "alert error"}>
      {type === "success" ? "✓ " : "✕ "}
      {message}
    </p>
  );
}