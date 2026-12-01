import React, { useState } from "react";
import PageHeader from "./PageHeader";
import AddOnSelector from "./AddOnSelector";
import FormInput from "./FormInput";
import OrderSummary from "./OrderSummary";
import AlertMessage from "./AlertMessage";

const MIN_DAYS = 2; // must order 2 days before
const MAX_DAYS = 7; // can only order up to 1 week ahead
const DEFAULT_MAX_QTY = 10; // used until the baker adds maxQuantity

// only numbers, up to 8 digits (same as L08 Activity 3)
const validPhoneNumber = /^\d{0,8}$/;

// turn a Date into "YYYY-MM-DD" (same format as collectionDate in data.js)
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

    // ---- normal variables (calculated from state/props, not stored) ----

    // dates the customer can choose: today + 2 ... today + 7
    const dateOptions = [];
    for (let days = MIN_DAYS; days <= MAX_DAYS; days++) {
        const date = new Date();
        date.setDate(date.getDate() + days);
        dateOptions.push(formatDate(date));
    }

    // quantity options: 1 ... max
    const maxQty = product.maxQuantity ? product.maxQuantity : DEFAULT_MAX_QTY;
    const quantityOptions = [];
    for (let i = 1; i <= maxQty; i++) {
        quantityOptions.push(i);
    }

    // live total = (base price + chosen add-ons) x quantity
    const chosenAddOns = product.addOns.filter((addOn) => selectedIds.includes(addOn.id));
    const addOnTotal = chosenAddOns.reduce((acc, addOn) => acc + addOn.price, 0);
    const total = (product.basePrice + addOnTotal) * quantity;

    // ---- event handlers ----

    function handleToggleAddOn(id) {
        if (selectedIds.includes(id)) {
            setSelectedIds((prev) => prev.filter((addOnId) => addOnId !== id)); // untick
        } else {
            setSelectedIds((prev) => [...prev, id]); // tick
        }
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

        // send the order up to App (child-to-parent, L12)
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
            <button onClick={onBack}>← Back to menu</button>

            <PageHeader title={product.name} subtitle={product.description} />
            <img src={product.image} alt={product.name} width="300" />
            <p>Price: ${product.basePrice}</p>

            <form onSubmit={handleSubmit}>
                {error !== "" && <AlertMessage type="error" message={error} />}

                {product.addOns.length > 0 ? (
                    <AddOnSelector
                        addOns={product.addOns}
                        selectedIds={selectedIds}
                        onToggle={handleToggleAddOn}
                    />
                ) : (
                    <p>This cake has no add-ons.</p>
                )}

                <label>
                    Quantity:
                    <select value={quantity} onChange={(e) => setQuantity(Number(e.target.value))}>
                        {quantityOptions.map((num) => (
                            <option key={num} value={num}>
                                {num}
                            </option>
                        ))}
                    </select>
                </label>

                <br />

                <label>
                    Collection date:
                    <select value={collectionDate} onChange={(e) => setCollectionDate(e.target.value)}>
                        <option value="">-- choose a date --</option>
                        {dateOptions.map((date) => (
                            <option key={date} value={date}>
                                {date}
                            </option>
                        ))}
                    </select>
                </label>
                <p>Please order at least 2 days before. You can order up to 1 week ahead.</p>

                <FormInput
                    label="Name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Mei Ling"
                />

                <FormInput
                    label="Phone +65"
                    value={phone}
                    onChange={handlePhone}
                    placeholder="91234567"
                />

                <FormInput
                    label="Notes (optional)"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Happy Birthday on the plaque"
                />

                <OrderSummary
                    product={product}
                    chosenAddOns={chosenAddOns}
                    quantity={quantity}
                    collectionDate={collectionDate}
                    total={total}
                />

                <button type="submit"  >Place order</button>
            </form>
        </div>
    );
}