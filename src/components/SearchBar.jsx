function SearchBar({ searchCoin, setSearchCoin }) {
  function handleSearch(e) {
    setSearchCoin(e.target.value);
  }
  return (
    <div>
      <input
        type="text"
        value={searchCoin}
        onChange={handleSearch}
        placeholder="Search for a coin (e.g. BTC)..."
        className="w-full p-4 bg-slate-800 rounded-2xl mt-8 mb-8 border border-slate-600"
      ></input>
    </div>
  );
}

export default SearchBar;
