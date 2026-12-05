// Baker navigation bar
// Used on every baker page (Dashboard, Inventory, Products, Add a cake, Bake Planner, Collection dates).
// It only shows buttons; App decides which page is shown.
//   currentPage = the page showing now (its button is highlighted)
//   onNavigate  = function from App that changes the page

// The baker pages, in the order the buttons appear
const bakerPages = [
  { id: "dashboard", label: "Dashboard" },
  { id: "inventory", label: "Inventory" },
  { id: "products", label: "Products" },
  { id: "addCake", label: "Add a cake" },
  { id: "planner", label: "Bake Planner" },
  { id: "dates", label: "Collection dates" },
];

function Nav({ currentPage, onNavigate }) {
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

export default Nav;
