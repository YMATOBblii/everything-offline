export function SearchBar() {
  return (
    <label className="search-bar" htmlFor="tool-search">
      <span className="search-indicator" aria-hidden="true">
        ⌕
      </span>
      <input
        id="tool-search"
        type="text"
        placeholder="Search any tool..."
        readOnly
      />
    </label>
  )
}
