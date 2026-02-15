import Header from "./components/Header";

import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import CoinGrid from "./components/CoinGrid";

function App() {
  const [currency, setCurrency] = useState("usd");
  const [searchCoin, setSearchCoin] = useState("");
  return (
    <>
      <Header currency={currency} setCurrency={setCurrency} />
      <SearchBar searchCoin={searchCoin} setSearchCoin={setSearchCoin} />
      <CoinGrid currency={currency} searchCoin={searchCoin} />
    </>
  );
}

export default App;
