import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatPrice, formatLargeNumber, formatPercent } from '../utils/formatPrice';
import SparklineChart from './SparklineChart';

export default function CoinRow({ coin, rank }) {
  const { currency, watchlist, toggleWatchlist } = useApp();
  const isWatched = watchlist.includes(coin.id);

  const pct1h  = coin.price_change_percentage_1h_in_currency;
  const pct24h = coin.price_change_percentage_24h_in_currency ?? coin.price_change_percentage_24h;
  const pct7d  = coin.price_change_percentage_7d_in_currency;

  const pctClass = v => v > 0 ? 'pct-up' : v < 0 ? 'pct-down' : 'pct-neutral';

  return (
    <motion.div
      className="coin-row"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: rank * 0.02, duration: 0.3 }}
      whileHover={{ scale: 1.005 }}
    >
      <div className="cr-rank">{coin.market_cap_rank}</div>

      <div className="cr-name">
        <button
          onClick={e => { e.preventDefault(); toggleWatchlist(coin.id); }}
          className={`watch-btn ${isWatched ? 'watched' : ''}`}
          title={isWatched ? 'Remove from watchlist' : 'Add to watchlist'}
        >
          <Star size={14} fill={isWatched ? '#f59e0b' : 'none'} />
        </button>
        <Link to={`/coin/${coin.id}`} className="cr-coin-link">
          <img src={coin.image} alt={coin.name} className="cr-icon" />
          <div>
            <span className="cr-coin-name">{coin.name}</span>
            <span className="cr-symbol">{coin.symbol.toUpperCase()}</span>
          </div>
        </Link>
      </div>

      <div className="cr-price">{formatPrice(coin.current_price, currency)}</div>
      <div className={`cr-pct ${pctClass(pct1h)}`}>{formatPercent(pct1h)}</div>
      <div className={`cr-pct ${pctClass(pct24h)}`}>{formatPercent(pct24h)}</div>
      <div className={`cr-pct ${pctClass(pct7d)}`}>{formatPercent(pct7d)}</div>
      <div className="cr-mcap">{formatLargeNumber(coin.market_cap)}</div>
      <div className="cr-volume">{formatLargeNumber(coin.total_volume)}</div>
      <div className="cr-spark">
        {coin.sparkline_in_7d?.price && (
          <SparklineChart data={coin.sparkline_in_7d.price} positive={pct7d >= 0} />
        )}
      </div>
    </motion.div>
  );
}
