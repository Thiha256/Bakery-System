import React from "react";

export default function EmptyState({ message, actionLabel, onAction }) {
  return (
    <div>
      <p>{message}</p>
      {actionLabel ? <button onClick={onAction}>{actionLabel}</button> : null}
    </div>
  );
}