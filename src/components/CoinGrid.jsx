import React, { useEffect, useState } from "react";
import CoinCard from "./CoinCard";
import fetchCryptoPrices from "../services/cryptoApi";
import Loader from "./Loader";

function CoinGrid({ currency, searchCoin }) {
  const [coins, setCoins] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const displayCoin = coins.filter(
    (coin) =>
      coin.name.toLowerCase().includes(searchCoin.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(searchCoin.toLowerCase()),
  );

  useEffect(() => {
    async function getData() {
      setIsLoading(true);
      try {
        const data = await fetchCryptoPrices(currency);
        setCoins(data);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }
    getData();
  }, [currency]);
  if (isLoading) return <Loader />;
  if (displayCoin.length === 0) {
    return <p>No coins found</p>;
  }
  return (
    <div className="coin-grid gap-4">
      {displayCoin.map((coin) => (
        <CoinCard key={coin.id} coin={coin} currency={currency} />
      ))}
    </div>
  );
}

export default CoinGrid;
