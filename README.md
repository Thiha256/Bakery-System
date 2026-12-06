# BakeDay – Home Baker Order & Capacity Planner

C304 Cloud App Development · CA1 Frontend Solution Proposal and Prototype

| | |
| --- | --- |
| Team | Thiha Aung (25036723) · Ei Htet Htet Tun (25036527) · Steffi (student ID: ) |
| GitHub repository | https://github.com/Thiha256/Bakery-System (lecturer added as collaborator) |
| Domain | Small business workflow support + service booking (cake pre-orders for collection) |

---

## 1. Setup / run instructions

Requirements: Node.js 18 or later and npm.

```bash
cd bakeday-app
npm install
npm start
```

The app opens at http://localhost:3000.

- Other scripts: `npm run build` (production build), `npm test`.
- `node_modules` and `build` are not included in the submission. Run `npm install` first.
- All data comes from `src/data.js` and is kept in React state, so **refreshing the page resets the data**. CA2 will save it to a backend.

**How to try it**

- **Customer:** on the Welcome page click **Continue as guest** → pick a cake → **Order** (order now) or **🛒 Add to cart** (order several cakes at once from the Cart).
- **Baker:** click **Baker log in** → use the nav bar: Dashboard · Inventory · Products · Add a cake · Bake Planner.
- **Log out** (top right) returns to the Welcome page and empties the cart.

---

## 2. Problem statement, target users and user needs

**Problem.** Home bakers take orders through WhatsApp, Instagram and phone calls, and track them in notes or spreadsheets. Add-on requests get lost in chat, prices are worked out by hand, customers ask for cakes too soon for the baker to prepare them, and the baker often finds out only on baking day that there aren't enough eggs or cream.

**Target users**

| User | Who | What they want |
| --- | --- | --- |
| Customer | People pre-ordering one or more cakes for collection | See the cakes, choose add-ons, know the price, pick a collection date the baker can meet |
| Baker (owner) | A home-based baker running a small business | Set up cakes and add-ons, track ingredient stock, and know what each collection date needs |

**User needs**

- Customer: browse, search and filter cakes, and see **only the add-ons offered for that cake** with a live total.
- Customer: only be able to pick collection dates the baker can meet (each cake has its own **notice period**).
- Customer: order several cakes in one go using a cart, and get a clear confirmation.
- Baker: add a cake with its recipe, add-ons and notice period, with checks that stop mistakes.
- Baker: keep ingredient stock up to date and be warned when something is running low.
- Baker: know **how much of each ingredient** a collection date needs, what is short, and how many more cakes the stock allows.

**Why a web app.** Customers order from a link on any phone with nothing to install, and the baker sees the same data on a phone or laptop. In CA2 a backend keeps orders, products and stock in one shared place.

---

## 3. Features and pages

### Features

| Area | Role | What it does |
| --- | --- | --- |
| Welcome / log in | Both | Continue as guest (customer) or Baker log in; shows if the shop is open now (10am–8pm) |
| Cake menu | Customer | Cake cards with search, filters (All / Under $50 / More than 1 add-on), "🔥 Popular" badge (2+ orders), Order and Add to cart buttons, no-result message with Clear search |
| Cake details (order form) | Customer | Add-on checkboxes for that cake only, quantity stepper (1–10), **collection calendar** (only dates far enough ahead for that cake and within this month can be clicked), name, SG phone (8 digits, starts with 6/8/9), notes, live order summary, error messages |
| Cart | Customer | List of cakes with add-ons, date and contact details, remove items, cart total, Place all orders; empty-cart message |
| Order confirmation | Customer | Order number(s), add-ons, quantity, notes and totals |
| Inventory | Baker | Ingredient table with search, low-stock banner and row highlight, add ingredient (validated, no duplicate names, no negative numbers), + Add / − Use / Set stock, delete blocked if a cake uses the ingredient |
| Products | Baker | Cake cards with recipe, add-ons and notice period; search; delete blocked if the cake has orders |
| Add a cake (Product Form) | Baker | Name, price, description, image, **min advance days**; any number of recipe rows and add-on rows; validation (no duplicate recipe ingredients, add-on names can't match an ingredient name) |
| Bake Planner | Baker | Pick a collection date or all orders; order list; ingredients needed vs stock with shortfalls; "extra cakes you can still accept" with the limiting ingredient |
| Baker dashboard | Baker | Placeholder in CA1 (shows the number of orders) |

### Pages

React Router is optional for CA1, so `App.js` keeps `currentPage` and `role` in state and shows one page at a time with conditional rendering. Baker pages share a navigation bar (`Nav`).

| `currentPage` | Component | Role | Status |
| --- | --- | --- | --- |
| `welcome` | `Welcome` | Both | Built |
| `menu` | `CakeMenu` | Customer | Built |
| `details` | `CakeDetails` | Customer | Built |
| `cart` | `Cart` | Customer | Built |
| `confirmation` | `OrderConfirmation` | Customer | Built |
| `dashboard` | inline in `App.js` | Baker | Placeholder |
| `inventory` | `Inventory` | Baker | Built |
| `products` | `ProductList` | Baker | Built |
| `addCake` | `ProductForm` | Baker | Built |
| `planner` | `BakePlanner` | Baker | Built |

### Page / navigation flow

```
Welcome ──"Continue as guest"──► Cake Menu ──"Order"────────► Cake Details ──"Place pre-order"──────────► Order Confirmation
   │                                │  ▲                       (order mode)                                       │
   │                                │  └──"Back to cakes"──────────┘                                               │
   │                                │                                                                              │
   │                                └──"Add to cart"──► Cake Details ──"Add to cart"──► Cart ──"Place all orders"──┘
   │                                                     (cart mode)                     ▲
   │                                                                                     │
   │                                                            "🛒 Cart" button in the header (any customer page)
   │
   └──"Baker log in"──► Dashboard
                           │
                Nav bar on every baker page:  Dashboard · Inventory · Products · Add a cake · Bake Planner

"Log out" (header, every page except Welcome) ──► Welcome
```

A new customer order goes into the shared `orders` state, so it appears straight away in the baker's **Bake Planner** and blocks deleting that cake in **Products**. A cake added in **Add a cake** appears on the customer **Cake Menu**.

---

## 4. Component tree

App is the parent of every page, and each page contains child components (same layout as the Component Tree slide in Lesson 2).

![BakeDay component tree](docs/component-tree.png)

**Why Nav is not under each baker page:** App draws `Nav` itself, once, above whichever baker page is showing. Nav and the page are both children of App (siblings), and none of the page files use Nav. `PageHeader` is different: each page uses it itself, so it appears under every page.

```
App
├── Nav            ← child of App, shown only when role is "baker"
├── Inventory      ← also a child of App
│   └── PageHeader ← used inside the page
├── BakePlanner    ← also a child of App
│   └── PageHeader
└── ...
```

```jsx
// App.js: App shows Nav, then the current page
{role === "baker" && <Nav currentPage={currentPage} onNavigate={setCurrentPage} />}
{currentPage === "inventory" && <Inventory ... />}
{currentPage === "planner" && <BakePlanner ... />}
```

The same tree as text, with the state kept in App:

```
App  (state: ingredients, products, orders, currentPage, role, selectedProduct,
           detailsMode, cart, lastOrders, availableDates)
├── Nav                        (baker pages only)
│
├── Welcome
├── CakeMenu ................. PageHeader, SearchFilterBar, ProductCard*
├── CakeDetails .............. PageHeader, AddOnSelector, CollectionCalendar, OrderSummary
├── Cart ..................... PageHeader
├── OrderConfirmation ........ PageHeader
│
├── Dashboard (placeholder)    PageHeader, Card
├── Inventory ................ PageHeader, Card, IngredientRow*
├── ProductList .............. PageHeader, ProductItem* (uses Card)
├── ProductForm .............. PageHeader, Card
└── BakePlanner .............. PageHeader, Card
```

`*` = rendered once per item in a list.

**Shared components (`src/components/component.js`):** `Card`, `PageHeader`, `Nav`, `SearchFilterBar`, `ProductCard`, `AddOnSelector`, `OrderSummary`, `CollectionCalendar`.

**Shared helpers (`src/dateUtils.js`):** `formatDate`, `addDays`, `getMinAdvanceDays`, `getEarliestDate`, `getEndOfMonth`, `makeStartingAvailableDates`.

**Props examples**

| From → To | Props |
| --- | --- |
| App → CakeMenu | `products`, `orders`, `onSelectCake` |
| App → CakeDetails | `product`, `mode`, `availableDates`, `onPlaceOrder`, `onAddToCart`, `onBack` |
| App → Cart | `cart`, `products`, `onRemove`, `onPlaceAll`, `onBackToMenu` |
| App → Inventory | `ingredients`, `products`, `onAddIngredient`, `onUpdateStock`, `onDeleteIngredient` |
| App → ProductForm | `ingredients`, `onAddProduct` |
| App → BakePlanner | `orders`, `products`, `ingredients` |
| App → Nav | `currentPage`, `onNavigate` |
| CakeDetails → CollectionCalendar | `isAvailable`, `isSelected`, `onPick` |
| CakeDetails → AddOnSelector | `addOns`, `selectedIds`, `onToggle` |

---

## 5. Mock data and planned backend entities

Mock data is in **`src/data.js`**: 13 ingredients, 4 cakes (each with its own recipe, add-ons and notice period) and 6 orders covering every status. Each array becomes one backend collection in CA2.

| Entity | Fields | Notes |
| --- | --- | --- |
| **Product** | `id`, `name`, `description`, `basePrice`, `image`, `active`, `minAdvanceDays`, `recipe: [{ ingredientId, qtyPerCake }]`, `addOns: [{ id, name, price }]` | Add-ons belong to one cake, so customers only see that cake's add-ons |
| **Order** | `id`, `customerName`, `phone`, `productId`, `quantity`, `addOnIds[]`, `collectionDate`, `total`, `status`, `notes`, `createdAt` | `status`: Pending, Baking, Ready, Collected or Cancelled. A cart checkout creates one Order per cake |
| **Ingredient** | `id`, `name`, `unit` (g, ml or pcs), `stock`, `lowStockLevel` | Low stock when `stock <= lowStockLevel` |

**Relationships:** `Order.productId` → `Product.id`; `Order.addOnIds` → `Product.addOns[].id`; `Product.recipe[].ingredientId` → `Ingredient.id`.

The cart is kept only in the browser for CA1; it is not a backend entity.

### Calculations

- **Order total** = (base price + sum of chosen add-on prices) × quantity. Cart total = sum of item totals.
- **Earliest collection date** = today + `minAdvanceDays` + 1. For example, with 2 days' notice, tomorrow and the day after are blocked. The calendar shows this month only.
- **Ingredients needed** = for every Pending, Baking or Ready order in the chosen date, add quantity × the recipe amount. **Short** = needed − stock, if above 0.
- **Extra cakes possible** = for each recipe ingredient, (stock left after the chosen orders) ÷ amount per cake, rounded down. The smallest result is the answer, and that ingredient is the limiting one.

Example from the mock data: collection on **2026-12-05** has 2 × Chocolate Fudge Cake and 1 × Pandan Chiffon. They need 14 eggs, but only 12 are in stock, so the planner shows **2 eggs short**.

---

## 6. Planned API endpoints (CA2)

| Method | Path | Purpose | Expected data |
| --- | --- | --- | --- |
| GET | `/api/products` | Cake menu (active cakes) | → array of Product |
| GET | `/api/products/:id` | One cake with its recipe and add-ons | → Product |
| POST | `/api/products` | Baker adds a cake | `{ name, description, basePrice, image, minAdvanceDays, recipe, addOns }` → Product |
| PUT | `/api/products/:id` | Edit a cake | Product fields → Product |
| DELETE | `/api/products/:id` | Delete a cake (refused if it has orders) | – |
| GET | `/api/orders` | Baker lists orders (`?status=&collectionDate=`) | → array of Order |
| GET | `/api/orders/:id` | One order | → Order |
| POST | `/api/orders` | Customer places one order or a whole cart | `[{ productId, quantity, addOnIds, collectionDate, customerName, phone, notes }]` → array of Order with `id`, `total`, `status` |
| PATCH | `/api/orders/:id/status` | Baker moves an order on | `{ status }` → Order |
| GET | `/api/ingredients` | Inventory list | → array of Ingredient |
| POST | `/api/ingredients` | Add an ingredient | `{ name, unit, stock, lowStockLevel }` → Ingredient |
| PUT | `/api/ingredients/:id` | Update stock or low-stock level | `{ stock, lowStockLevel }` → Ingredient |
| DELETE | `/api/ingredients/:id` | Delete an ingredient (refused if a cake uses it) | – |
| GET | `/api/planner?date=YYYY-MM-DD` | Ingredient needs for a collection date | → `{ orders, needs: [{ ingredient, needed, stock, short }], extraCakes: [{ product, cakes, limitedBy }] }` |
| POST | `/api/auth/login` | Baker login | `{ email, password }` → token |

In CA2 the server will also re-check each order's total and earliest collection date, because values from the browser can't be trusted.

---

## 7. How the CA1 requirements are met

| Requirement | Where |
| --- | --- |
| Multiple meaningful pages | 10 pages (section 3) |
| Components with clear responsibilities | One file per page; shared UI in `component.js`; date logic in `dateUtils.js` |
| Props | Data and handler functions passed from `App` and between components (section 4) |
| State | Data arrays, cart and current page in `App`; form inputs, selected add-ons, quantity, chosen date, recipe/add-on rows, search text, filters and planner date inside pages |
| Form with validation and feedback | Order form (`CakeDetails`), Add a cake (`ProductForm`), Add ingredient and stock update (`Inventory`) |
| List from an array of objects | Cake menu, cart, confirmation, products, ingredients, recipe rows, add-ons, planner orders and needs |
| Conditional rendering | Open/closed status, Popular badge, add-ons only if a cake has any, calendar day states, empty cart, low-stock warnings, shortfall alerts, error/success messages, no-result states, baker nav and cart button by role |

---

## 8. Teamwork distribution and individual contribution

| Student | Pages / feature owned | Files |
| --- | --- | --- |
| Thiha Aung | Inventory, Products, Add a cake, Bake Planner; baker navigation bar; min advance days per cake; mock data | `Inventory.js`, `ProductList.js`, `ProductForm.js`, `BakePlanner.js`, `Nav` in `component.js`, `data.js` |
| Ei Htet Htet Tun | Welcome, Cake Menu, Cake Details (order form + collection calendar), Cart, Order Confirmation, Baker Dashboard placeholder; shared components (except `Nav`) and date helpers | `Welcome.js`, `CakeMenu.js`, `CakeDetails.js`, `Cart.js`, `OrderConfirmation.js`, `component.js`, `dateUtils.js` |
| Steffi | | |
| Shared by all 3 members | App wiring (state, handlers, page switching) and styling | `App.js`, `index.css` |

### Contribution evidence

**Thiha Aung (25036723)**

- **Contribution summary:** built the baker side's stock and product features: Inventory (`Inventory.js`), Products (`ProductList.js`), Add a cake (`ProductForm.js`) and Bake Planner (`BakePlanner.js`); the baker navigation bar (`Nav`); the min advance days (notice period) for each cake; their state and handler functions in `App.js`; and the mock data in `data.js` (ingredients, cakes with recipes and add-ons, and orders).
- **Code explanation video (about 3 min):** [IngredientRow component and blocking negative stock input](https://youtu.be/imKb-OBOZ0g)
- **Improvements after feedback or testing:**
  - After lecturer feedback, changed the styling and form validation (`9bc1118`).
  - Inventory number boxes now block negative values while typing (`min="0"` and an `onKeyDown` check). The feedback was that negative stock made no sense, and checking only on submit still let users type a minus sign (`2bcba12`).
  - Product Form rejects an add-on whose name matches an ingredient, ignoring spaces and capitals, so "Dark Chocolate" can't be sold as an add-on (`2bcba12`).
- **Commit references (branch `Thiha`, merged into `main` through pull requests #2–#7 and later):**

  | Commit | What it did |
  | --- | --- |
  | `6646c20` | Initial commit: BakeDay starter template with `data.js` (mock data) and README |
  | `e31da50` | Split components into separate files |
  | `fa1853c` | Page rendering using state |
  | `2bcba12` | Blocked negative values in Inventory and stopped add-on names matching ingredients (feedback) |
  | `9bc1118` | Changed CSS and form validation according to lecturer feedback |
  | `8d6bfef` | Added min advance days per cake and a search bar on the Products page |
  | `7a4f61e` | Added the baker Nav, simplified product search and restyled baker pages |
  | `cf1fdd7`, `005a96c` | Baker pages: ingredient search, planner date dropdown, cleanup |
  | `4e39428` | Reduced CSS |
  | `db3f88b` | Fixed the Dashboard import name after merging the order pages |
  | `34dc985`, `bc49ef3` | Wrote and updated the README |
  | `d19e70d`, `f583994`, `55c9f44`, `9d315ca`, `997fe6a`, `d08088f` | Pull requests #2–#7 merged into `main` |

**Ei Htet Htet Tun (25036527)**

- **Contribution summary:** built the whole customer side: Welcome (`Welcome.js`), Cake Menu with search and filters (`CakeMenu.js`), Cake Details with the order form and collection calendar (`CakeDetails.js`), Cart (`Cart.js`) and Order Confirmation (`OrderConfirmation.js`); the Baker Dashboard placeholder; the shared components in `component.js` (`Card`, `PageHeader`, `SearchFilterBar`, `ProductCard`, `AddOnSelector`, `OrderSummary`, `CollectionCalendar`); the date helpers in `dateUtils.js`; and the cart, order and collection-date state and handlers in `App.js`.
- **Code explanation video (about 3 min):** [Cake Details order form and Collection Calendar](https://youtu.be/aDQYddG__Mw)
- **Improvements after feedback or testing:**
  - **Replaced the collection date dropdown with a calendar (`53711de`).** The first version used a `<select>` list of dates. Testing showed three problems: the dates had no weekdays (customers couldn't tell which day was a Saturday), dates too soon for a cake's notice period just disappeared from the list with no explanation, and a long list of date strings was hard to use on a phone. The new `CollectionCalendar` component shows the whole month by weekday, greys out and disables dates the cake can't be ready for, and has a legend (Available / Your choice / Not available) and a note on how many days' notice the cake needs. `handleSubmit` still re-checks the date before the order is placed.
  - Removed the baker's "Collection dates" page (`e935040`). The shop is open daily, so a page for opening and closing dates added a step the baker did not need. Customers can now pick any day in the next 31 days, limited by each cake's notice period.
  - Merged many small component files (`Card.js`, `PageHeader.js`, `Nav.js`, `ProductCard.js`, `SearchFilterBar.js`, `AddOnSelector.js`, `OrderSummary.js`, `CollectionCalendar.js`) into one `component.js` (`1a412ca`), so the shared UI is in one place and is easier to find and explain.
- **Commit references (branch `EIHTET`, merged into `main` through pull requests #1 and #8):**

  | Commit | What it did |
  | --- | --- |
  | `a513dfd` | Added the first bakery components |
  | `1bf9c84` | Improved the UI and features with new components and styling |
  | `53711de` | Added the cart, the collection calendar and the guest Welcome page |
  | `1a412ca` | Moved shared components into one `component.js` file |
  | `e935040` | Removed the Collection dates page from the baker side |
  | `1248603`, `d369905` | Pull requests #1 and #8 merged into `main` |

**Steffi (student ID: )**

- **Contribution summary:** _(which page, component or feature you created)_
- **Code explanation video (about 3 min):** _(add the link to your video explaining one component or feature you built)_
- **Improvement after feedback or testing:** _(one change you made after feedback or testing, and why it was needed)_
- **Commit references:** _(run `git log --oneline --author="<your GitHub name>"` and list your main commits)_

### GitHub Insights

TODO: screenshot of Insights → Contributors on `main`.

---

## 9. Folder structure

```
bakeday-app/
├── public/index.html
├── src/
│   ├── index.js                 entry, renders <App />
│   ├── index.css                all styles
│   ├── data.js                  mock data: ingredients, products, orders
│   ├── dateUtils.js             date helpers (earliest date, end of month, ...)
│   ├── images/                  background pattern
│   └── components/
│       ├── App.js               shared state + page switching
│       ├── component.js         shared components (Card, PageHeader, Nav, ProductCard, CollectionCalendar, ...)
│       ├── Welcome.js  CakeMenu.js  CakeDetails.js  Cart.js  OrderConfirmation.js     (customer)
│       └── Inventory.js  ProductList.js  ProductForm.js  BakePlanner.js              (baker)
├── package.json
└── README.md
```

---

## 10. Known limitations and next steps

- The Baker Dashboard is a placeholder; order list, order details and status updates are planned.
- The collection calendar shows the current month only, so near the end of a month few dates can be picked.
- Data resets on refresh until the CA2 backend is added; baker log in has no password yet (CA2 adds authentication).

---

## 11. Screenshots (optional)

_(none yet)_

---

## 12. AI use acknowledgement

Every student must be able to explain and change the code they submit.

| Student | AI support used |
| --- | --- |
| Thiha Aung | Used Claude (Anthropic) to help think through the logic of the Bake Planner (adding up ingredients needed per collection date and finding the limiting ingredient), to help write this README, and to help resolve a Git merge conflict. |
| Ei Htet Htet Tun | Used Claude (Anthropic) to help create this README and to explain parts of the code. |
| Steffi | _(describe any AI support you used, or write "None")_ |
