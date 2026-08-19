import React, { useEffect, useRef } from "react";

function SearchBar({ searchText, setSearchText }) {
  const searchInputRef = useRef(null);
  const previousSearchRef = useRef("");

  useEffect(() => {
    searchInputRef.current.focus();
  }, []);

  useEffect(() => {
    if (previousSearchRef.current !== searchText) {
      console.log(
        "Previous Search:",
        previousSearchRef.current
      );

      console.log(
        "Current Search:",
        searchText
      );

      previousSearchRef.current = searchText;
    }
  }, [searchText]);

  return (
    <input
      ref={searchInputRef}
      className="search-input"
      type="text"
      placeholder="Search courses..."
      value={searchText}
      onChange={(event) => setSearchText(event.target.value)}
    />
  );
}

export default SearchBar;