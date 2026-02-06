function SearchBar({ setSearch, setLevel }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search courses..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="filter-buttons">
        <button onClick={() => setLevel("Beginner")}>🌱 Beginner</button>
        <button onClick={() => setLevel("Intermediate")}>🚀 Intermediate</button>
        <button onClick={() => setLevel("Advanced")}>🔥 Advanced</button>
        <button onClick={() => setLevel("All")}>📚 All</button>
      </div>
    </div>
  );
}

export default SearchBar;
