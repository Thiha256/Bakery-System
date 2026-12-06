// Small shared components, all in one file.
// Pages import the ones they need, for example:
//   import { Card, PageHeader } from "./component";
//
// Contents:
//   Card, PageHeader, Nav, SearchFilterBar, ProductCard,
//   AddOnSelector, OrderSummary, CollectionCalendar
import React from "react";
import { formatDate } from "../dateUtils";

// ---------------------------------------------------------------------------
// Card: a white box with a title
// ---------------------------------------------------------------------------
export function Card({ title, children }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      {children}
    </div>
  );
}

// ---------------------------------------------------------------------------
// PageHeader: page title and subtitle
// ---------------------------------------------------------------------------
export function PageHeader({ title, subtitle }) {
  return (
    <div>
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Nav: baker navigation bar
// Used on every baker page.
// It only shows buttons; App decides which page is shown.
//   currentPage = the page showing now (its button is highlighted)
//   onNavigate  = function from App that changes the page
// ---------------------------------------------------------------------------

// The baker pages, in the order the buttons appear
const bakerPages = [
  { id: "dashboard", label: "Dashboard" },
  { id: "orders", label: "Orders" },
  { id: "inventory", label: "Inventory" },
  { id: "products", label: "Products" },
  { id: "addCake", label: "Add a cake" },
  { id: "planner", label: "Bake Planner" },
];

export function Nav({ currentPage, onNavigate }) {
  return (
    <nav className="baker-nav">
      {bakerPages.map((page) => (
        <button
          key={page.id}
          className={currentPage === page.id ? "active" : ""}
          onClick={() => onNavigate(page.id)}
        >
          {page.label}
        </button>
      ))}
    </nav>
  );
}

// ---------------------------------------------------------------------------
// SearchFilterBar: search box and filter pills on the cake menu
// ---------------------------------------------------------------------------
export function SearchFilterBar({ query, onSearch, filter, onFilter }) {
  function handleSearch(e) {
    onSearch(e.target.value);
  }

  function handleFilter(e) {
    onFilter(e.target.value);
  }

  return (
    <div className="search-filter">
      <input
        className="search-box"
        type="text"
        value={query}
        onChange={handleSearch}
        placeholder="🔍 Search cakes"
      />

      <div className="filter-pills">
        <label className={filter === "all" ? "pill active" : "pill"}>
          <input type="radio" name="filter" value="all"
                 checked={filter === "all"} onChange={handleFilter} />
          All cakes
        </label>
        <label className={filter === "under50" ? "pill active" : "pill"}>
          <input type="radio" name="filter" value="under50"
                 checked={filter === "under50"} onChange={handleFilter} />
          Under $50
        </label>
        <label className={filter === "addons" ? "pill active" : "pill"}>
          <input type="radio" name="filter" value="addons"
                 checked={filter === "addons"} onChange={handleFilter} />
          More than 1 add-on
        </label>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// ProductCard: one cake on the cake menu
// ---------------------------------------------------------------------------
export function ProductCard({ product, onOrder, onAddToCart, isPopular }) {
  return (
    <li className="product-card">
      <div className="card-image">
        <img src={product.image} alt={product.name} />
        {isPopular && <span className="badge">🔥 Popular</span>}
      </div>

      <div className="card-body">
        <h3>{product.name}</h3>
        <p className="price">${product.basePrice}</p>
        <p className="addon-info">
          {product.addOns.length > 0
            ? product.addOns.length + " add-on(s) available"
            : "No add-ons"}
        </p>
        <div className="card-buttons">
          <button className="choose-button" onClick={() => onOrder(product)}>
            Order
          </button>
          <button className="choose-button" onClick={() => onAddToCart(product)}>
            🛒 Add to cart
          </button>
        </div>
      </div>
    </li>
  );
}

// ---------------------------------------------------------------------------
// AddOnSelector: checkboxes for a cake's add-ons
// ---------------------------------------------------------------------------
export function AddOnSelector({ addOns, selectedIds, onToggle }) {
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

// ---------------------------------------------------------------------------
// OrderSummary: price breakdown for the cake being ordered
// ---------------------------------------------------------------------------
export function OrderSummary({ product, chosenAddOns, quantity, collectionDate, total, discount = 0 }) {
  return (
    <div>
      <h3>Order summary</h3>

      <div className="summary-cake">
        <img src={product.image} alt={product.name} />
        <strong>{product.name}</strong>
      </div>

      <p className="summary-row">
        <span>Cake × {quantity}</span>
        <span>${product.basePrice * quantity}</span>
      </p>
      {chosenAddOns.map((addOn) => (
        <p key={addOn.id} className="summary-row">
          <span>{addOn.name} × {quantity}</span>
          <span>${addOn.price * quantity}</span>
        </p>
      ))}
      {collectionDate !== undefined && (
        <p className="summary-row">
          <span>Collection date</span>
          {collectionDate === "" ? <em>Not chosen yet</em> : <span>{collectionDate}</span>}
        </p>
      )}

      {discount > 0 && (
        <p className="summary-row">
          <span>Loyalty discount</span>
          <span>-${discount.toFixed(2)}</span>
        </p>
      )}
      <p className="summary-row summary-total">
        <span>Total</span>
        <span>${(total - discount).toFixed(2)}</span>
      </p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// CollectionCalendar
// A calendar for THIS month only (no next / previous month), used on Cake details (customer):
// only open dates that are far enough ahead can be clicked.
// Every other date is grey and cannot be clicked.
// The parent decides the rules by passing three functions:
//   isClickable(date) -> can this date be clicked?
//   isAvailable(date) -> show it as open (white) or closed (grey)?
//   isSelected(date)  -> highlight it?
// ---------------------------------------------------------------------------
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export function CollectionCalendar({ isClickable, isAvailable, isSelected, onPick }) {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();

  // Empty boxes before day 1, so day 1 lines up under the right weekday
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const blanks = [];
  for (let i = 0; i < firstWeekday; i++) {
    blanks.push(<span key={"blank-" + i} className="calendar-blank" />);
  }

  const days = [];
  for (let day = 1; day <= daysInMonth; day++) {
    const date = formatDate(new Date(year, month, day));

    let className = "calendar-day";
    if (isSelected(date)) className += " selected";
    else if (isAvailable(date)) className += " available";
    else className += " unavailable";

    days.push(
      <button
        type="button"
        key={date}
        className={className}
        disabled={!isClickable(date)}
        onClick={() => onPick(date)}
      >
        {day}
      </button>
    );
  }

  return (
    <div className="calendar">
      <div className="calendar-head">
        <strong>
          {MONTHS[month]} {year}
        </strong>
      </div>

      <div className="calendar-grid">
        {WEEKDAYS.map((weekday) => (
          <span key={weekday} className="calendar-weekday">
            {weekday}
          </span>
        ))}
        {blanks}
        {days}
      </div>
    </div>
  );
}
