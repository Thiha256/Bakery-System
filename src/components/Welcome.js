import React from "react";
import PageHeader from "./PageHeader";
import Card from "./Card";
const OPEN_HOUR = 10;
const CLOSE_HOUR = 20;

function Welcome({ onChooseRole }) {
    const currentHour = new Date().getHours();
  const isOpen = currentHour >= OPEN_HOUR && currentHour < CLOSE_HOUR;
  return (
    <div>
      <PageHeader title="Welcome to BakeDay " subtitle="Fresh home-baked cakes, made to order." />
            <p className={isOpen ? "shop-status open" : "shop-status closed"}>
        {isOpen ? "We're open now" : "We're closed now"} · Open daily 10am – 8pm
      </p>
      {!isOpen && <p>You can still place a pre-order. The baker will see it when we open.</p>}

      <Card title=" Order a cake">
        <p>Browse our cakes, choose add-ons and pick a collection date.</p>
        <button onClick={() => onChooseRole("customer")}>I'm a customer</button>
      </Card>

      <Card title=" I'm the baker">
        <p>Manage orders, cakes and ingredients.</p>
        <button onClick={() => onChooseRole("baker")}>I'm the baker</button>
      </Card>
    </div>
  );
}
export default Welcome;