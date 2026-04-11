import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useApp } from "../context/AppContext";
import CoinRow from "../components/CoinRow";
import { SkeletonRow } from "../components/Loader";
import { Link } from "react-router-dom";

export default function WatchlistPage() {
  const { coins, coinsLoading: loading, watchlist } = useApp();
  const watched = coins.filter((c) => watchlist.includes(c.id));

  return (
    <motion.div
      className="page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="market-hero">
        <div>
          <h1 className="page-title">
            My <span>Watchlist</span>
          </h1>
          <p className="page-sub">{watchlist.length} coins being tracked</p>
        </div>
      </div>

      {watchlist.length === 0 ? (
        <div className="empty-state">
          <Star size={48} color="var(--text3)" />
          <h2>Your watchlist is empty</h2>
          <p>Star coins on the Market page to track them here.</p>
          <Link to="/" className="btn-primary">
            Browse Market
          </Link>
        </div>
      ) : (
        <div className="market-table">
          <div className="market-table-scroll">
            <div className="table-header">
              <span>#</span>
              <span>Coin</span>
              <span>Price</span>
              <span>1h %</span>
              <span>24h %</span>
              <span>7d %</span>
              <span>Market Cap</span>
              <span>Volume</span>
              <span>7d Chart</span>
            </div>
            {loading
              ? Array(watchlist.length || 3)
                  .fill(0)
                  .map((_, i) => <SkeletonRow key={i} />)
              : watched.map((coin, i) => (
                  <CoinRow key={coin.id} coin={coin} rank={i} />
                ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
