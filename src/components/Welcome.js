// Page 1 - Welcome
// Customers can continue as a guest or use the sample profile.
// Small link at the bottom: baker -> Baker Dashboard
import React from "react";

const OPEN_HOUR = 10;
const CLOSE_HOUR = 20;

function Welcome({ demoUser, onChooseRole }) {
  const currentHour = new Date().getHours();
  const isOpen = currentHour >= OPEN_HOUR && currentHour < CLOSE_HOUR;

  return (
    <div className="login-page">
      <div className="login-card">
        <span className="logo login-logo">BakeDay</span>
        <p className="login-tagline">Fresh home-baked cakes, made to order.</p>

        <p className={isOpen ? "shop-status open" : "shop-status closed"}>
          {isOpen ? "We're open now" : "We're closed now"} · Open daily 10am - 8pm
        </p>

        <button className="login-customer-button" onClick={() => onChooseRole("customer")}>
          Continue as guest
        </button>

        <button
          type="button"
          className="home-button login-demo-button"
          onClick={() => onChooseRole("customer", demoUser)}
        >
          Continue as {demoUser.name}
        </button>

        <div className="login-baker">
          Are you the baker?{" "}
          <button type="button" className="login-baker-link" onClick={() => onChooseRole("baker")}>
            Baker log in
          </button>
        </div>
      </div>
    </div>
  );
}
export default Welcome;
