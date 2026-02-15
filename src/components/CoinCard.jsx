import formatPrice from "../utils/formatPrice";
function CoinCard({ coin, currency }) {
  return (
    <div className="bg-slate-800 border border-slate-700 p-4 rounded-2xl space-y-4">
      <div className="flex gap-2 items-center">
        <img src={coin.image} className="size-8" />
        <h2 className="text-lg font-semibold">
          {coin.name} <span>({coin.symbol.toUpperCase()})</span>
        </h2>
      </div>
      <h3 className="font-bold text-2xl">
        {formatPrice(coin.current_price, currency)}
      </h3>
      <p
        className={`${coin.price_change_percentage_24h < 0 ? "text-red-500" : "text-green-500"}`}
      >
        {coin.price_change_percentage_24h}% (24h)
      </p>
    </div>
  );
}

export default CoinCard;
