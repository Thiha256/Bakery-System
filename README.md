# BakeDay – Home Baker Order & Capacity Planner

C304 Cloud App Development · CA1 Frontend Solution Proposal and Prototype
Team: _[Student A name / ID]_, _[Student B name / ID]_, _[Student C name / ID]_
GitHub: _[repository link – lecturer added as collaborator]_

---

## 1. Setup / run instructions

Requirements: Node.js 18 or later and npm.

```bash
cd bakeday-app
npm install
npm start
```

The app opens at http://localhost:3000.

Other scripts: `npm run build` (production build) and `npm test`.

> Mock data lives in `src/data.js`. All changes are kept in React state, so a page refresh resets the data. CA2 will save it to a backend.
>
> **Current status:** starter template only (`App.js` + `data.js`). The pages and components below are the plan; tick them off as they are built.

---

## 2. Problem statement, target users and user needs

**Problem.** Home bakers take orders through WhatsApp, Instagram and calls, and track them in notes or spreadsheets. Add-on requests get lost in chat, prices are worked out by hand, and the baker often finds out only on baking day that there aren't enough eggs or chocolate.

**Target users**

| User | Who | What they want |
| --- | --- | --- |
| Customer | People ordering a cake for collection | See the cakes, choose add-ons, know the price, order for a date |
| Baker (owner) | A home-based baker running a small business | Set up cakes and add-ons, manage orders and stock, plan each day's baking |

**User needs**

- Customer: see each cake with its price and **only the add-ons offered for that cake**, with a live total.
- Customer: submit an order with a quantity and a **collection date**, and get a clear confirmation.
- Baker: add a cake with its recipe and any number of add-ons, each with its own price and any extra ingredients it uses.
- Baker: see new orders on the Dashboard and move them through Pending → Baking → Ready → Collected.
- Baker: know **how many grams of each ingredient** a collection date needs, what is short, and how many more cakes the stock allows.

**Why a web app.** Customers order from a link on any phone with nothing to install, and the baker sees the same orders on a phone or laptop. In CA2 a backend keeps orders, products and stock in one shared place.

---

## 3. Features and pages

### Features

| Area | Role | What it does |
| --- | --- | --- |
| Cake shop and ordering | Customer | Browse cakes; order form shows only that cake's add-ons with prices; quantity, collection date, live total, validation, confirmation |
| Products and add-ons (flexible form) | Baker | Add or edit a cake with any number of recipe rows and add-on rows |
| Order management | Baker | Dashboard of new orders; list with search and status/date filters; order details; status stepper; cancel with confirmation |
| Inventory | Baker | Ingredient stock with low-stock warnings; restock; add or delete ingredients |
| Bake Planner | Baker | Choose a collection date to see the ingredients needed vs stock, any shortfall, and how many extra cakes stock allows |

### Pages (11)

| # | Page | Role | Planned file | Owner |
| --- | --- | --- | --- | --- |
| 1 | Welcome | Both | `src/pages/customer/WelcomePage.js` | A |
| 2 | Cake Menu | Customer | `src/pages/customer/CakeMenuPage.js` | A |
| 3 | Cake Details & Order Form | Customer | `src/pages/customer/CakeOrderPage.js` | A |
| 4 | Order Confirmed | Customer | `src/pages/customer/OrderConfirmedPage.js` | A |
| 5 | Baker Dashboard | Baker | `src/pages/baker/DashboardPage.js` | B |
| 6 | Orders List | Baker | `src/pages/baker/OrdersListPage.js` | B |
| 7 | Order Details | Baker | `src/pages/baker/OrderDetailsPage.js` | B |
| 8 | Inventory | Baker | `src/pages/baker/InventoryPage.js` | B |
| 9 | Products List | Baker | `src/pages/baker/ProductsListPage.js` | C |
| 10 | Product Form (Add / Edit) | Baker | `src/pages/baker/ProductFormPage.js` | C |
| 11 | Bake Planner | Baker | `src/pages/baker/BakePlannerPage.js` | C |

### Page / navigation flow

React Router is optional for CA1, so `App.js` holds `role` and `page` in state and uses a `switch` to show the right page.

```
Welcome ──"Order a cake"──► Cake Menu ──pick cake──► Cake & Order Form ──submit──► Order Confirmed
   │                                                                                    │
   │                                                    new order (collection date + qty)
   │                                                                                    ▼
   └──"I'm the baker"──────────────────────────────────────────────────────────► Baker Dashboard
                                                                                        │
         ┌──────────────────────┬──────────────────────┬────────────────────────────────┤
         ▼                      ▼                      ▼                                ▼
     Orders List            Inventory  ◄──short──  Bake Planner                  Products List
         │                                                                              │
         ▼                                                                              ▼
     Order Details                                                               Product Form
                                                                  (add-ons saved here appear on that cake's order form)
```

The NavBar links every baker page: Dashboard · Orders · Inventory · Products · Bake Planner.

---

## 4. Component tree

```
App  (state: role, page, selectedId, products, orders, ingredients, lastOrderId)
├── NavBar
└── <current page>
    ├── WelcomePage ............ Card ×2, Button
    ├── CakeMenuPage ........... PageHeader, SearchFilterBar, ProductCard*, EmptyState
    ├── CakeOrderPage .......... PageHeader, AlertMessage, AddOnSelector*, FormInput ×5, OrderSummary*, Button
    ├── OrderConfirmedPage ..... PageHeader, AlertMessage, Card, Button
    ├── DashboardPage .......... PageHeader, StatCard ×3, AlertMessage, Card, OrderRow*, EmptyState, Button
    ├── OrdersListPage ......... PageHeader, SearchFilterBar, OrderRow*, EmptyState
    ├── OrderDetailsPage ....... PageHeader, Card, StatusBadge, OrderStatusStepper*, Button, ConfirmDialog
    ├── InventoryPage .......... PageHeader, AlertMessage, FormInput, RestockForm*, SearchFilterBar,
    │                            IngredientRow*, EmptyState, ConfirmDialog
    ├── ProductsListPage ....... PageHeader, ProductCard*, Button, EmptyState, ConfirmDialog
    ├── ProductFormPage ........ PageHeader, AlertMessage, FormInput, RecipeIngredientRow*, AddOnEditorRow*, Button
    └── BakePlannerPage ........ PageHeader, FormInput, Card, AlertMessage, EmptyState,
                                 IngredientNeedsTable* (uses DataTable), PlannerResult*
```

`*` = a feature component. All the others are the 12 shared components.

**Shared components (`src/components/shared/`)**: NavBar, PageHeader, Button, FormInput, SearchFilterBar, StatusBadge, StatCard, Card, DataTable, EmptyState, AlertMessage, ConfirmDialog.

**Feature components**

| Folder | Components | Owner |
| --- | --- | --- |
| `components/customer/` | ProductCard, AddOnSelector, OrderSummary | A |
| `components/orders/` | OrderRow, OrderStatusStepper | B |
| `components/inventory/` | IngredientRow, RestockForm | B |
| `components/products/` | RecipeIngredientRow, AddOnEditorRow | C |
| `components/planner/` | IngredientNeedsTable, PlannerResult | C |

---

## 5. Mock data and planned backend entities

Mock data is in **`src/data.js`**: 13 ingredients, 4 cakes (each with its own recipe and add-ons) and 6 orders. Each array maps to one backend collection in CA2.

| Entity | Fields | Notes |
| --- | --- | --- |
| **Product** | `id`, `name`, `description`, `basePrice`, `image`, `active`, `recipe: [{ ingredientId, qtyPerCake }]`, `addOns: [{ id, name, price, extraIngredients: [{ ingredientId, qty }] }]` | Add-ons live inside the product, so customers only see that cake's add-ons |
| **Order** | `id`, `customerName`, `phone`, `productId`, `quantity`, `addOnIds[]`, `collectionDate`, `total`, `status`, `notes`, `createdAt` | `status`: Pending, Baking, Ready, Collected or Cancelled |
| **Ingredient** | `id`, `name`, `unit` (g, ml or pcs), `stock`, `lowStockLevel` | Low stock when `stock <= lowStockLevel` |

### Calculations (planned in `src/utils/calculations.js`)

- **Order total** = (base price + sum of chosen add-on prices) × quantity
- **Ingredients needed for a date** = for every non-cancelled order on that date, add up quantity × (recipe amount + chosen add-ons' extra amounts). Short = needed − stock, if that is above 0.
- **Extra cakes possible** = for each recipe ingredient, (stock − already needed) ÷ amount per cake, rounded down. The smallest result is the answer, and that ingredient is the limiting one.

Example (built into the mock data): for collection on **5 Dec 2026** there are 2 × Chocolate Fudge Cake with Extra chocolate ganache, plus 1 × Pandan Chiffon. They need 14 eggs (12 in stock, **2 short**) and 200 g of dark chocolate (150 g in stock, **50 g short**).

---

## 6. Planned API endpoints (CA2)

| Method | Path | Purpose | Expected data |
| --- | --- | --- | --- |
| GET | `/api/products` | Cake menu (active products) | Array of Product |
| GET | `/api/products/:id` | One cake with its add-ons | Product |
| POST | `/api/products` | Baker adds a cake | Product body (recipe + addOns) |
| PUT | `/api/products/:id` | Edit cake, recipe or add-ons | Product fields |
| DELETE | `/api/products/:id` | Remove cake | – |
| POST | `/api/orders` | Customer places an order | `{ productId, quantity, addOnIds, collectionDate, customerName, phone, notes }` → Order with `total` |
| GET | `/api/orders` | Baker lists orders (`?status=&collectionDate=`) | Array of Order |
| GET | `/api/orders/:id` | One order | Order |
| PUT | `/api/orders/:id` | Update status or details | Order fields |
| DELETE | `/api/orders/:id` | Cancel order | – |
| GET | `/api/ingredients` | List stock | Array of Ingredient |
| POST | `/api/ingredients` | Add ingredient | Ingredient body |
| PUT | `/api/ingredients/:id` | Restock or edit | `{ stock, lowStockLevel }` |
| GET | `/api/planner?date=YYYY-MM-DD` | Ingredient needs for a collection date | `{ needs: [{ ingredient, needed, stock, short }], maxExtra: [{ product, cakes, limitingIngredient }] }` |
| POST | `/api/auth/login` | Baker login | `{ email, password }` → token |

---

## 7. How the CA1 requirements are met

| Requirement | Where |
| --- | --- |
| Multiple meaningful pages | 11 pages (section 3) |
| Components with clear responsibilities | 12 shared + 10 feature components, one file each |
| Props | e.g. `product` → AddOnSelector / OrderSummary; `orders` + `onStatusChange` → OrderRow; `needs` → IngredientNeedsTable |
| State | Form inputs, chosen add-ons, recipe and add-on rows, filters, selected date; data arrays in App |
| Form with validation | CakeOrderPage (name, SG phone, quantity 1–10, collection date from tomorrow); ProductFormPage; Inventory add and restock |
| List from an array of objects | Cake Menu, Orders, Inventory, Products, ingredient needs |
| Conditional rendering | Add-ons shown only if the cake has any; StatusBadge; low-stock and shortfall alerts; EmptyState; error messages |

---

## 8. Teamwork distribution and individual contribution

| Student | Pages | Components | Key feature |
| --- | --- | --- | --- |
| A – _[name / ID]_ | Welcome, Cake Menu, Cake & Order Form, Order Confirmed | ProductCard, AddOnSelector, OrderSummary | Customer ordering with add-ons for each cake and a live total |
| B – _[name / ID]_ | Dashboard, Orders List, Order Details, Inventory | OrderRow, OrderStatusStepper, IngredientRow, RestockForm | Order management and stock |
| C – _[name / ID]_ | Products List, Product Form, Bake Planner | RecipeIngredientRow, AddOnEditorRow, IngredientNeedsTable, PlannerResult | Flexible product form and ingredient planner |
| Shared | – | 12 shared components, `App.js`, `data.js`, `calculations.js` | _[split here]_ |

**Contribution evidence** (each student fills in their own):

- Contribution summary: _[pages, components and features you created]_
- Code explanation video (about 3 min): _[link]_
- Improvement made after feedback or testing: _[what changed and why]_
- Commit or file reference: _[commit hash or file]_
- GitHub Insights: _[screenshot of the contributors graph]_

---

## 9. Folder structure

Now (starter template):

```
bakeday-app/
├── public/index.html
├── src/
│   ├── index.js                 entry, renders <App />
│   ├── data.js                  mock data (products, orders, ingredients)
│   └── components/
│       └── App.js               starter App - shared state lives here
├── package.json
└── README.md
```

Planned (add as you build):

```
src/
├── index.css                    styles
├── utils/calculations.js        totals, ingredient needs, max cakes, dates
├── components/
│   ├── shared/                  12 reusable components
│   ├── customer/                ProductCard, AddOnSelector, OrderSummary
│   ├── orders/                  OrderRow, OrderStatusStepper
│   ├── inventory/               IngredientRow, RestockForm
│   ├── products/                RecipeIngredientRow, AddOnEditorRow
│   └── planner/                 IngredientNeedsTable, PlannerResult
└── pages/
    ├── customer/                pages 1–4
    └── baker/                   pages 5–11
```

---

## 10. AI use acknowledgement

_[Describe any major AI-assisted design or coding support, as required by RP's AI-use guidelines. Every student must be able to explain and change the code they submit.]_
