import React, { useState } from "react";
import PageHeader from "./PageHeader";
import AddOnSelector from "./AddOnSelector";
import FormInput from "./FormInput";
import OrderSummary from "./OrderSummary";
import AlertMessage from "./AlertMessage";

const MIN_DAYS = 2; 
const MAX_DAYS = 7; 
const DEFAULT_MAX_QTY = 10; 


const validPhoneNumber = /^\d{0,8}$/;


function formatDate(date) {
    const year = date.getFullYear();
    let month = date.getMonth() + 1;
    let day = date.getDate();
    if (month < 10) month = "0" + month;
    if (day < 10) day = "0" + day;
    return year + "-" + month + "-" + day;
}

export default function CakeDetails({ product, onPlaceOrder, onBack }) {
    const [quantity, setQuantity] = useState(1);
    const [collectionDate, setCollectionDate] = useState("");
    const [customerName, setCustomerName] = useState("");
    const [phone, setPhone] = useState("");
    const [notes, setNotes] = useState("");
    const [selectedIds, setSelectedIds] = useState([]);
    const [error, setError] = useState("");


    const dateOptions = [];
    for (let days = MIN_DAYS; days <= MAX_DAYS; days++) {
        const date = new Date();
        date.setDate(date.getDate() + days);
        dateOptions.push(formatDate(date));
    }

    const maxQty = product.maxQuantity ? product.maxQuantity : DEFAULT_MAX_QTY;


    const chosenAddOns = product.addOns.filter((addOn) => selectedIds.includes(addOn.id));
    const addOnTotal = chosenAddOns.reduce((acc, addOn) => acc + addOn.price, 0);
    const total = (product.basePrice + addOnTotal) * quantity;



    function handleToggleAddOn(id) {
        if (selectedIds.includes(id)) {
            setSelectedIds((prev) => prev.filter((addOnId) => addOnId !== id)); // untick
        } else {
            setSelectedIds((prev) => [...prev, id]); // tick
        }
    }

    // quantity − and + buttons (stay between 1 and maxQty)
    function handleDecrease() {
        if (quantity > 1) setQuantity(quantity - 1);
    }

    function handleIncrease() {
        if (quantity < maxQty) setQuantity(quantity + 1);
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
        if (customerName.trim() === "") {
            setError("Please enter your name");
            return;
        }
        if (phone.length !== 8 || !["6", "8", "9"].includes(phone[0])) {
            setError("Phone must be 8 digits and start with 6, 8 or 9");
            return;
        }

        setError("");


        onPlaceOrder({
            customerName: customerName.trim(),
            phone: phone,
            productId: product.id,
            quantity: quantity,
            addOnIds: selectedIds,
            collectionDate: collectionDate,
            total: total,
            notes: notes.trim(),
            createdAt: formatDate(new Date()),
        });
    }

    return (
        <div>
            <button type="button" className="back-link" onClick={onBack}>‹ Back to cakes</button>

            <PageHeader title="Order your cake" subtitle={product.description} />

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
                        <div className="form-row">
                            <div className="form-field">
                                <span>Quantity</span>
                                <div className="stepper">
                                    <button type="button" onClick={handleDecrease}>−</button>
                                    <span className="stepper-value">{quantity}</span>
                                    <button type="button" onClick={handleIncrease}>+</button>
                                </div>
                            </div>

                            <label className="form-field grow">
                                <span>Collection date</span>
                                <select value={collectionDate} onChange={(e) => setCollectionDate(e.target.value)}>
                                    <option value="">Choose a date</option>
                                    {dateOptions.map((date) => (
                                        <option key={date} value={date}>
                                            {date}
                                        </option>
                                    ))}
                                </select>
                            </label>
                        </div>
                        <p className="info-note">📅 Order 2–7 days before collection.</p>
                    </section>

                    <section className="form-section">
                        <h3>Contact details</h3>
                        <div className="form-row">
                            <FormInput
                                label="Name"
                                value={customerName}
                                onChange={(e) => setCustomerName(e.target.value)}
                                placeholder="e.g. Mei Ling"
                            />

                            <FormInput
                                label="Phone number (+65)"
                                value={phone}
                                onChange={handlePhone}
                                placeholder="9123 4567"
                            />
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
                    />

                    {error !== "" && <AlertMessage type="error" message={error} />}

                    <button type="submit" className="place-order-button">Place pre-order</button>
                </aside>
            </form>
        </div>
    );
}