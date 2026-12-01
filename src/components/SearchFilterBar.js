import React from "react";

export default function SearchFilterBar({ query, onSearch, filter, onFilter }) {
  function handleSearch(e) {
    onSearch(e.target.value);
  }

  function handleFilter(e) {
    onFilter(e.target.value);
  }

  return (
    <div>
      <label>
        Search:
        <input type="text" value={query} onChange={handleSearch} placeholder="e.g. chocolate" />
      </label>

      <p>Show:</p>
      <label>
        <input type="radio" name="filter" value="all"
               checked={filter === "all"} onChange={handleFilter} />
        All cakes
      </label>
      <label>
        <input type="radio" name="filter" value="under50"
               checked={filter === "under50"} onChange={handleFilter} />
        Under $50
      </label>
      <label>
        <input type="radio" name="filter" value="addons"
               checked={filter === "addons"} onChange={handleFilter} />
        Has more than 1 add-on
      </label>
    </div>
  );
}