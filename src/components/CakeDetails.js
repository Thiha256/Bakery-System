// Customer page - Cake details
// Choose add-ons, quantity, collection date, contact details and notes.
// mode = "order" -> "Place pre-order" button (order is placed now)
// mode = "cart"  -> "Add to cart" button (order is placed later from the Cart)
import React, { useState } from "react";
import { getRewardDiscount } from "../data";
import { PageHeader, AddOnSelector, OrderSummary, CollectionCalendar } from "./component";
import { formatDate, getMinAdvanceDays, getEarliestDate, getEndOfMonth } from "../dateUtils";

const MAX_QTY = 10; // most cakes one order can have

const validPhoneNumber = /^\d{0,8}$/;

export default function CakeDetails({ product, mode, availableDates, pickupStart, pickupEnd, availableReward, onPlaceOrder, onAddToCart, onBack }) {
    const [quantity, setQuantity] = useState(1);
    const [collectionDate, setCollectionDate] = useState("");
    const [collectionTime, setCollectionTime] = useState("");
    const [customerName, setCustomerName] = useState("");
    const [phone, setPhone] = useState("");
    const [notes, setNotes] = useState("");
    const [selectedIds, setSelectedIds] = useState([]);
    const [error, setError] = useState("");

    // A date can be picked only if:
    //   1. it is far enough ahead for this cake (minAdvanceDays),
    //   2. it is in this month, and
    //   3. it is in availableDates (the shop is open daily, so this is
    //      every day for the next 31 days - see makeStartingAvailableDates).
    const minAdvanceDays = getMinAdvanceDays(product);
    const earliestDate = getEarliestDate([product]);
    const lastDate = getEndOfMonth();

    function canPick(date) {
        return date >= earliestDate && date <= lastDate && availableDates.includes(date);
    }


    const chosenAddOns = product.addOns.filter((addOn) => selectedIds.includes(addOn.id));
    const addOnTotal = chosenAddOns.reduce((acc, addOn) => acc + addOn.price, 0);
    const total = (product.basePrice + addOnTotal) * quantity;
    const discount = mode === "order" ? getRewardDiscount(availableReward, total) : 0;

    function handleToggleAddOn(id) {
        if (selectedIds.includes(id)) {
            setSelectedIds((prev) => prev.filter((addOnId) => addOnId !== id)); // untick
        } else {
            setSelectedIds((prev) => [...prev, id]); // tick
        }
    }

    // quantity − and + buttons (stay between 1 and MAX_QTY)
    function handleDecrease() {
        if (quantity > 1) setQuantity(quantity - 1);
    }

    function handleIncrease() {
        if (quantity < MAX_QTY) setQuantity(quantity + 1);
    }

    function handlePhone(e) {
        const newPhone = e.target.value;
        if (validPhoneNumber.test(newPhone)) {
            setPhone(newPhone);
        }
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (collectionDate === "") {
            setError("Please choose a collection date");
            return;
        }
        // Double check: the date must be one the customer is allowed to pick
        if (!canPick(collectionDate)) {
            setError("That date is not available. Please choose another date");
            return;
        }
        if (!collectionTime || collectionTime < pickupStart || collectionTime > pickupEnd) {
            setError("Please choose a pickup time during opening hours");
            return;
        }
        if (customerName.trim() === "") {
            setError("Please enter your name");
            return;
        }
        if (phone.length !== 8 || !["6", "8", "9"].includes(phone[0])) {
            setError("Phone must be 8 digits and start with 6, 8 or 9");
            return;
        }

        setError("");

        const orderData = {
            customerName: customerName.trim(),
            phone: phone,
            productId: product.id,
            quantity: quantity,
            addOnIds: selectedIds,
            collectionDate: collectionDate,
            collectionTime: collectionTime,
            total: total,
            notes: notes.trim(),
            createdAt: formatDate(new Date()),
        };

        if (mode === "cart") {
            onAddToCart(orderData);
        } else {
            onPlaceOrder(orderData);
        }
    }

    return (
        <div>
            <button type="button" className="back-link" onClick={onBack}>‹ Back to cakes</button>

            <PageHeader
                title={mode === "cart" ? "Add to cart" : "Order your cake"}
                subtitle={product.description}
            />

            <form className="order-layout" onSubmit={handleSubmit}>
                {/* ---- left side: the form ---- */}
                <div className="order-form">
                    <section className="form-section">
                        {product.addOns.length > 0 ? (
                            <AddOnSelector
                                addOns={product.addOns}
                                selectedIds={selectedIds}
                                onToggle={handleToggleAddOn}
                            />
                        ) : (
                            <div>
                                <h3>Add-ons</h3>
                                <p>This cake has no add-ons.</p>
                            </div>
                        )}
                    </section>

                    <section className="form-section">
                        <h3>Collection details</h3>
                        <div className="form-field">
                            <span>Quantity</span>
                            <div className="stepper">
                                <button type="button" onClick={handleDecrease}>−</button>
                                <span className="stepper-value">{quantity}</span>
                                <button type="button" onClick={handleIncrease}>+</button>
                            </div>
                        </div>

                        <div className="form-field">
                            <span>Collection date</span>
                            <CollectionCalendar
                                isAvailable={canPick}
                                isSelected={(date) => date === collectionDate}
                                onPick={setCollectionDate}
                            />
                            <div className="calendar-legend">
                                <span><i className="legend-box available" /> Available</span>
                                <span><i className="legend-box selected" /> Your choice</span>
                                <span><i className="legend-box unavailable" /> Not available</span>
                            </div>
                        </div>

                        <label className="form-field">
                            <span>Pickup time</span>
                            <input
                                type="time"
                                min={pickupStart}
                                max={pickupEnd}
                                required
                                value={collectionTime}
                                onChange={(event) => setCollectionTime(event.target.value)}
                            />
                        </label>

                        <p className="info-note">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <rect x="3" y="5" width="18" height="16" rx="2" />
                                <path d="M7 3v4m10-4v4M3 10h18" />
                            </svg>
                            This cake needs {minAdvanceDays} day{minAdvanceDays === 1 ? "" : "s"} notice.
                            You can choose from {earliestDate} to {lastDate}.
                        </p>
                    </section>

                    <section className="form-section">
                        <h3>Contact details</h3>
                        <div className="form-row">
                            <div className="form-field grow">
                              <label>
                                <span>Name</span>
                                <input value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="e.g. Mei Ling" />
                              </label>
                            </div>

                            <div className="form-field grow">
                              <label>
                                <span>Phone number (+65)</span>
                                <input value={phone} onChange={handlePhone} placeholder="9123 4567" />
                              </label>
                            </div>
                        </div>

                        <label className="form-field">
                            <span>Notes (optional)</span>
                            <textarea
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                placeholder="e.g. Happy Birthday on the plaque"
                            />
                        </label>
                    </section>
                </div>

                {/* ---- right side: summary + button ---- */}
                <aside className="summary-box">
                    <OrderSummary
                        product={product}
                        chosenAddOns={chosenAddOns}
                        quantity={quantity}
                        collectionDate={collectionDate}
                        total={total}
                        discount={discount}
                    />

                    {error !== "" && <p className="alert error">✕ {error}</p>}

                    <button type="submit" className="place-order-button">
                        {mode === "cart" ? "🛒 Add to cart" : "Place pre-order"}
                    </button>
                </aside>
            </form>
        </div>
    );
}
