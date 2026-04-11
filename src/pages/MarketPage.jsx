import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  RefreshCw,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import CoinRow from "../components/CoinRow";
import { SkeletonRow } from "../components/Loader";

const SORT_OPTIONS = [
  { value: "market_cap_rank", label: "Rank" },
  { value: "current_price", label: "Price" },
  { value: "price_change_percentage_24h", label: "24h %" },
  { value: "market_cap", label: "Market Cap" },
  { value: "total_volume", label: "Volume" },
];

export default function MarketPage() {
  const {
    coins,
    coinsLoading: loading,
    coinsError: error,
    refreshCoins: refresh,
  } = useApp();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("market_cap_rank");
  const [sortDir, setSortDir] = useState("asc");

  const PER_PAGE = 50;

  const filtered = useMemo(() => {
    let result = coins.filter(
      (c) =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.symbol.toLowerCase().includes(search.toLowerCase()),
    );
    result.sort((a, b) => {
      const av = a[sortBy] ?? 0,
        bv = b[sortBy] ?? 0;
      return sortDir === "asc" ? av - bv : bv - av;
    });
    return result;
  }, [coins, search, sortBy, sortDir]);

  // Client-side pagination on filtered results
  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const handleSort = (col) => {
    if (sortBy === col) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortBy(col);
      setSortDir("asc");
    }
  };

  const SortBtn = ({ col, label }) => (
    <button
      onClick={() => handleSort(col)}
      className={`sort-btn ${sortBy === col ? "sort-active" : ""}`}
    >
      {label}
      {sortBy === col ? (
        sortDir === "asc" ? (
          <ChevronUp size={13} style={{ display: "inline", marginLeft: 2 }} />
        ) : (
          <ChevronDown size={13} style={{ display: "inline", marginLeft: 2 }} />
        )
      ) : null}
    </button>
  );

  const topGainers = [...coins]
    .sort(
      (a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h,
    )
    .slice(0, 3);
  const topLosers = [...coins]
    .sort(
      (a, b) => a.price_change_percentage_24h - b.price_change_percentage_24h,
    )
    .slice(0, 3);

  return (
    <motion.div
      className="page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Hero */}
      <div className="market-hero">
        <div>
          <h1 className="page-title">
            Live <span>Crypto</span> Market
          </h1>
          <p className="page-sub">Real-time prices for 250+ cryptocurrencies</p>
        </div>
        <div className="live-badge">
          <span className="live-dot" />
          Live Data
        </div>
      </div>

      {/* Gainers / Losers */}
      {coins.length > 0 && (
        <div className="mover-strip">
          <div className="mover-group">
            <span className="mover-label up">
              <TrendingUp
                size={14}
                style={{ display: "inline", marginRight: 4 }}
              />
              Top Gainers
            </span>
            {topGainers.map((c) => (
              <div key={c.id} className="mover-pill up">
                <img src={c.image} alt={c.name} />
                <span>{c.symbol.toUpperCase()}</span>
                <span>+{c.price_change_percentage_24h?.toFixed(2)}%</span>
              </div>
            ))}
          </div>
          <div className="mover-group">
            <span className="mover-label down">
              <TrendingDown
                size={14}
                style={{ display: "inline", marginRight: 4 }}
              />
              Top Losers
            </span>
            {topLosers.map((c) => (
              <div key={c.id} className="mover-pill down">
                <img src={c.image} alt={c.name} />
                <span>{c.symbol.toUpperCase()}</span>
                <span>{c.price_change_percentage_24h?.toFixed(2)}%</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="market-controls">
        <input
          type="text"
          placeholder="Search coins..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        <div className="sort-chips">
          {SORT_OPTIONS.map((o) => (
            <SortBtn key={o.value} col={o.value} label={o.label} />
          ))}
        </div>
        <button onClick={refresh} className="refresh-btn">
          <RefreshCw size={14} style={{ display: "inline", marginRight: 5 }} />
          Refresh
        </button>
      </div>

      {/* Table */}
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
            <span>Volume (24h)</span>
            <span>7d Chart</span>
          </div>

          {error && (
            <div className="error-state">
              <AlertTriangle size={32} color="var(--down)" />
              <p>{error}</p>
              <button onClick={refresh} className="btn-primary">
                Try Again
              </button>
            </div>
          )}

          {loading
            ? Array(10)
                .fill(0)
                .map((_, i) => <SkeletonRow key={i} />)
            : paginated.map((coin, i) => (
                <CoinRow key={coin.id} coin={coin} rank={i} />
              ))}
        </div>
      </div>

      {/* Pagination */}
      <div className="pagination">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className="page-btn"
        >
          <ChevronLeft size={16} style={{ display: "inline" }} /> Prev
        </button>
        <span className="page-info">
          Page {page} of {totalPages || 1}
        </span>
        <button
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page >= totalPages}
          className="page-btn"
        >
          Next <ChevronRight size={16} style={{ display: "inline" }} />
        </button>
      </div>
    </motion.div>
  );
}
