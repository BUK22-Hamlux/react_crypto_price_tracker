function Header({ currency, setCurrency }) {
  function handleChange(e) {
    setCurrency(e.target.value);
  }
  return (
    <div className="flex flex-wrap gap-4 justify-between mb-4">
      <h1 className="font-bold text-xl sm:text-2xl md:text-4xl">
        Crypto<span className="text-blue-400">Tracker</span>
      </h1>

      <div className="flex gap-2 items-center bg-gray-800 rounded-2xl px-4">
        <div className="size-2 bg-green-600 rounded-full animate-ping shadow-lg shadow-green-500"></div>
        <p>Live market</p>
      </div>

      <select
        className="bg-slate-800 rounded-2xl px-2"
        value={currency}
        onChange={handleChange}
      >
        <option>USD</option>
        <option>EUR</option>
        <option>NGN</option>
      </select>
    </div>
  );
}

export default Header;
