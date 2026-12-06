// =============================================================
// BakeDay - mock data for CA1
// Planned backend collections for CA2:
//   ingredients  ->  /api/ingredients
//   products     ->  /api/products   (each cake has its own recipe + add-ons)
//   orders       ->  /api/orders
// =============================================================

import { addDays, formatDate } from "./dateUtils";

export const ORDER_STATUSES = ["Pending", "Baking", "Ready", "Collected", "Cancelled"];
export const ORDER_STATUS_LABELS = {
  Pending: "Order received - baking not started",
  Baking: "Baking in progress",
  Ready: "Baking complete - awaiting pickup",
  Collected: "Picked up by customer",
  Cancelled: "Order cancelled",
};

export const UNITS = ["g", "ml", "pcs"];

// ---------- Sample customers for profiles and points ----------
export const initialUsers = [
  { id: "user-1", name: "Mei Ling", email: "meiling@example.com", phone: "91234567", points: 120, discountRewardId: null },
  { id: "user-2", name: "Ahmad Faiz", email: "ahmadfaiz@example.com", phone: "98765432", points: 40, discountRewardId: null },
];

export const pointRewards = [
  { id: "discount-2", points: 75, discount: 2 },
  { id: "discount-3", points: 100, discount: 3 },
  { id: "discount-5", points: 150, discount: 5 },
];

export function getRewardDiscount(reward, subtotal) {
  return reward ? Math.min(reward.discount, subtotal) : 0;
}

// ---------- Ingredients (Inventory) ----------
// stock          = how much the baker has now
// lowStockLevel  = show a "Low stock" warning at or below this amount
export const initialIngredients = [
  { id: "ing-1", name: "Flour", unit: "g", stock: 2500, lowStockLevel: 1000 },
  { id: "ing-2", name: "Sugar", unit: "g", stock: 1200, lowStockLevel: 500 },
  { id: "ing-3", name: "Eggs", unit: "pcs", stock: 12, lowStockLevel: 10 },
  { id: "ing-4", name: "Butter", unit: "g", stock: 900, lowStockLevel: 300 },
  { id: "ing-5", name: "Cocoa powder", unit: "g", stock: 300, lowStockLevel: 100 },
  { id: "ing-6", name: "Dark chocolate", unit: "g", stock: 150, lowStockLevel: 200 },
  { id: "ing-7", name: "Whipping cream", unit: "ml", stock: 500, lowStockLevel: 300 },
  { id: "ing-8", name: "Coconut milk", unit: "ml", stock: 400, lowStockLevel: 200 },
  { id: "ing-9", name: "Vegetable oil", unit: "ml", stock: 500, lowStockLevel: 200 },
  { id: "ing-10", name: "Cream cheese", unit: "g", stock: 1000, lowStockLevel: 500 },
  { id: "ing-11", name: "Strawberries", unit: "g", stock: 300, lowStockLevel: 200 },
  { id: "ing-12", name: "Biscoff spread", unit: "g", stock: 400, lowStockLevel: 100 },
  { id: "ing-13", name: "Gula melaka", unit: "g", stock: 200, lowStockLevel: 100 },
];

// ---------- Products (cakes the baker sells) ----------
// recipe   = ingredients needed for ONE cake
// addOns   = extras offered for THIS cake only (customer sees only these): name + price
// minAdvanceDays = how many days after today are blocked for collection
//                  e.g. 2 -> tomorrow and the day after are blocked, earliest is 3 days from today
export const initialProducts = [
  {
    id: "p-1",
    name: "Chocolate Fudge Cake",
    description: "Rich chocolate sponge with fudge frosting. 8 inch, serves 10-12.",
    basePrice: 45,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600",
    active: true,
    minAdvanceDays: 2,
    recipe: [
      { ingredientId: "ing-1", qtyPerCake: 250 },
      { ingredientId: "ing-2", qtyPerCake: 200 },
      { ingredientId: "ing-3", qtyPerCake: 4 },
      { ingredientId: "ing-4", qtyPerCake: 150 },
      { ingredientId: "ing-5", qtyPerCake: 60 },
    ],
    addOns: [
      { id: "a-1", name: "Extra chocolate ganache", price: 5 },
      { id: "a-2", name: "Birthday candles (pack of 10)", price: 2 },
      { id: "a-3", name: "Message plaque", price: 3 },
    ],
  },
  {
    id: "p-2",
    name: "Pandan Chiffon",
    description: "Light, fluffy chiffon with fresh pandan and coconut milk.",
    basePrice: 32,
    image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=600",
    active: true,
    minAdvanceDays: 1,
    recipe: [
      { ingredientId: "ing-1", qtyPerCake: 150 },
      { ingredientId: "ing-2", qtyPerCake: 120 },
      { ingredientId: "ing-3", qtyPerCake: 6 },
      { ingredientId: "ing-8", qtyPerCake: 100 },
      { ingredientId: "ing-9", qtyPerCake: 60 },
    ],
    addOns: [
      { id: "a-4", name: "Gula melaka drizzle", price: 4 },
    ],
  },
  {
    id: "p-3",
    name: "Burnt Basque Cheesecake",
    description: "Caramelised top, creamy centre. 6 inch, serves 6-8.",
    basePrice: 48,
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600",
    active: true,
    minAdvanceDays: 3,
    recipe: [
      { ingredientId: "ing-10", qtyPerCake: 500 },
      { ingredientId: "ing-2", qtyPerCake: 150 },
      { ingredientId: "ing-3", qtyPerCake: 4 },
      { ingredientId: "ing-7", qtyPerCake: 200 },
    ],
    addOns: [
      { id: "a-5", name: "Biscoff topping", price: 6 },
    ],
  },
  {
    id: "p-4",
    name: "Strawberry Shortcake",
    description: "Vanilla sponge, fresh cream and strawberries.",
    basePrice: 52,
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600",
    active: true,
    minAdvanceDays: 2,
    recipe: [
      { ingredientId: "ing-1", qtyPerCake: 200 },
      { ingredientId: "ing-2", qtyPerCake: 180 },
      { ingredientId: "ing-3", qtyPerCake: 5 },
      { ingredientId: "ing-4", qtyPerCake: 80 },
      { ingredientId: "ing-7", qtyPerCake: 300 },
      { ingredientId: "ing-11", qtyPerCake: 250 },
    ],
    addOns: [
      { id: "a-6", name: "Extra strawberries", price: 5 },
      { id: "a-7", name: "Message plaque", price: 3 },
    ],
  },
];

// ---------- Orders (placed by customers) ----------
// total = (basePrice + chosen add-on prices) x quantity
// Relative dates keep the dashboard examples usable whenever the app loads.
const sampleToday = new Date();

export const initialOrders = [
  {
    id: "ORD-1001",
    userId: "user-1",
    customerName: "Mei Ling",
    phone: "91234567",
    productId: "p-1",
    quantity: 2,
    addOnIds: ["a-1"],
    collectionDate: formatDate(sampleToday),
    collectionTime: "16:30",
    total: 100,
    status: "Ready",
    notes: "Happy Birthday Ah Ma on the plaque",
    createdAt: "2026-11-27T10:15:00",
  },
  {
    id: "ORD-1002",
    userId: "user-2",
    customerName: "Ahmad Faiz",
    phone: "98765432",
    productId: "p-2",
    quantity: 1,
    addOnIds: [],
    collectionDate: formatDate(sampleToday),
    collectionTime: "17:00",
    total: 32,
    status: "Baking",
    notes: "",
    createdAt: "2026-11-27T14:40:00",
  },
  {
    id: "ORD-1003",
    customerName: "Priya Nair",
    phone: "87654321",
    productId: "p-3",
    quantity: 1,
    addOnIds: ["a-5"],
    collectionDate: formatDate(addDays(sampleToday, 1)),
    collectionTime: "14:00",
    total: 54,
    status: "Baking",
    notes: "Less sweet if possible",
    createdAt: "2026-11-26T09:05:00",
  },
  {
    id: "ORD-1004",
    customerName: "Jason Tan",
    phone: "90011223",
    productId: "p-4",
    quantity: 1,
    addOnIds: [],
    collectionDate: formatDate(addDays(sampleToday, 7)),
    collectionTime: "15:30",
    total: 52,
    status: "Ready",
    notes: "",
    createdAt: "2026-11-25T18:20:00",
  },
  {
    id: "ORD-1005",
    customerName: "Siti Rahmah",
    phone: "81122334",
    productId: "p-1",
    quantity: 1,
    addOnIds: ["a-2", "a-3"],
    collectionDate: formatDate(addDays(sampleToday, -1)),
    collectionTime: "12:00",
    total: 50,
    status: "Collected",
    notes: "Congrats Aisyah!",
    createdAt: "2026-11-24T12:00:00",
  },
  {
    id: "ORD-1006",
    customerName: "Lim Wei Jie",
    phone: "92233445",
    productId: "p-2",
    quantity: 2,
    addOnIds: ["a-4"],
    collectionDate: formatDate(addDays(sampleToday, 8)),
    collectionTime: "18:00",
    total: 72,
    status: "Pending",
    notes: "",
    createdAt: "2026-11-28T08:30:00",
  },
];
