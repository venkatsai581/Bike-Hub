/*
====================================================
SearchBar.jsx
----------------------------------------------------
Purpose:
Reusable search component.

Concepts:
✔ Props
✔ Controlled Input
====================================================
*/

function SearchBar({
  search,
  setSearch
}) {
  return (
    <div className="search-box">

      <input
        type="text"
        placeholder="Search bikes..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

    </div>
  );
}

export default SearchBar;