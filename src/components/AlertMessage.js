import React from "react";

export default function AlertMessage({ type, message }) {
  return (
    <p>
      {type === "success" ? "✅ " : "❌ "}
      {message}
    </p>
  );
}