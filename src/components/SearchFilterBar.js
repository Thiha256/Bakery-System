import React from "react";

export default function SearchFilterBar({ query, onSearch, filter, onFilter }) {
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