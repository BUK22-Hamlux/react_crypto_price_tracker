import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Star, AlertTriangle, DollarSign } from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { useCoinDetail } from "../hooks/useCoinDetail";
import { useApp } from "../context/AppContext";
import {
  formatPrice,
  formatLargeNumber,
  formatPercent,
  formatDate,
} from "../utils/formatPrice";
import Loader from "../components/Loader";

const RANGE_OPTIONS = [
  { label: "24h", days: 1 },
  { label: "7d", days: 7 },
  { label: "30d", days: 30 },
  { label: "90d", days: 90 },
  { label: "1y", days: 365 },
];

function StatCard({ label, value, sub }) {
  return (
    <div className="stat-card">
      <p className="stat-label">{label}</p>
      <p className="stat-value">{value}</p>
      {sub && <p className="stat-sub">{sub}</p>}
    </div>
  );
}

const CustomTooltip = ({ active, payload, currency }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <p>{formatDate(payload[0].payload.date)}</p>
      <p className="tooltip-price">{formatPrice(payload[0].value, currency)}</p>
    </div>
  );
};

export default function CoinDetailPage() {
  const { id } = useParams();
  const { currency, watchlist, toggleWatchlist, portfolio, updatePortfolio } =
    useApp();
  const { coin, chartData, loading, error, days, setDays } = useCoinDetail(
    id,
    currency,
  );
  const isWatched = watchlist.includes(id);
  const held = portfolio[id] || "";

  if (loading) return <Loader text="Loading coin data..." />;
  if (error)
    return (
      <div className="error-state">
        <AlertTriangle size={40} color="var(--down)" />
        <p>{error}</p>
        <Link to="/" className="btn-primary">
          <ArrowLeft size={15} style={{ display: "inline", marginRight: 6 }} />
          Back to Market
        </Link>
      </div>
    );
  if (!coin) return null;

  const md = coin.market_data;
  const price = md?.current_price?.[currency];
  const pct24h = md?.price_change_percentage_24h;
  const pct7d = md?.price_change_percentage_7d;
  const pct30d = md?.price_change_percentage_30d;
  const mcap = md?.market_cap?.[currency];
  const vol = md?.total_volume?.[currency];
  const supply = md?.circulating_supply;
  const maxSup = md?.max_supply;
  const ath = md?.ath?.[currency];
  const athDate = md?.ath_date?.[currency];
  const atl = md?.atl?.[currency];
  const positive = pct24h >= 0;
  const portfolioValue = held ? parseFloat(held) * price : null;

  return (
    <motion.div
      className="page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Back */}
      <Link to="/" className="back-link">
        <ArrowLeft size={16} /> Back to Market
      </Link>

      {/* Header */}
      <div className="coin-detail-header">
        <div className="cdh-left">
          <img
            src={coin.image?.large}
            alt={coin.name}
            className="coin-detail-img"
          />
          <div>
            <div className="cdh-name-row">
              <h1>{coin.name}</h1>
              <span className="coin-detail-symbol">
                {coin.symbol?.toUpperCase()}
              </span>
              {coin.market_cap_rank && (
                <span className="rank-badge">#{coin.market_cap_rank}</span>
              )}
            </div>
            <div className="cdh-price-row">
              <span className="cdh-price">{formatPrice(price, currency)}</span>
              <span className={`cdh-pct ${positive ? "up" : "down"}`}>
                {formatPercent(pct24h)} (24h)
              </span>
            </div>
          </div>
        </div>
        <div className="cdh-actions">
          <button
            onClick={() => toggleWatchlist(id)}
            className={`watch-btn-lg ${isWatched ? "watched" : ""}`}
          >
            <Star
              size={15}
              fill={isWatched ? "#f59e0b" : "none"}
              style={{ marginRight: 6, display: "inline" }}
            />
            {isWatched ? "Watching" : "Watch"}
          </button>
          <div className="portfolio-input-wrap">
            <input
              type="number"
              placeholder={`Holdings (${coin.symbol?.toUpperCase()})`}
              value={held}
              onChange={(e) => updatePortfolio(id, e.target.value)}
              className="portfolio-input"
              min="0"
            />
            {portfolioValue !== null && (
              <span className="portfolio-val">
                <DollarSign size={12} style={{ display: "inline" }} />
                {formatPrice(portfolioValue, currency)}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="chart-card">
        <div className="chart-header">
          <h2>Price Chart</h2>
          <div className="range-btns">
            {RANGE_OPTIONS.map((r) => (
              <button
                key={r.days}
                onClick={() => setDays(r.days)}
                className={`range-btn ${days === r.days ? "active" : ""}`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={340}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor={positive ? "#10b981" : "#ef4444"}
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor={positive ? "#10b981" : "#ef4444"}
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.05)"
            />
            <XAxis
              dataKey="date"
              tickFormatter={formatDate}
              tick={{ fontSize: 11 }}
              stroke="rgba(255,255,255,0.3)"
              tickLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              domain={["auto", "auto"]}
              tick={{ fontSize: 11 }}
              stroke="rgba(255,255,255,0.3)"
              tickLine={false}
              tickFormatter={(v) => formatPrice(v, currency)}
              width={80}
            />
            <Tooltip content={<CustomTooltip currency={currency} />} />
            <Area
              type="monotone"
              dataKey="price"
              stroke={positive ? "#10b981" : "#ef4444"}
              strokeWidth={2}
              fill="url(#chartGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <StatCard label="Market Cap" value={formatLargeNumber(mcap)} />
        <StatCard label="24h Volume" value={formatLargeNumber(vol)} />
        <StatCard
          label="24h Change"
          value={
            <span className={pct24h >= 0 ? "up" : "down"}>
              {formatPercent(pct24h)}
            </span>
          }
        />
        <StatCard
          label="7d Change"
          value={
            <span className={pct7d >= 0 ? "up" : "down"}>
              {formatPercent(pct7d)}
            </span>
          }
        />
        <StatCard
          label="30d Change"
          value={
            <span className={pct30d >= 0 ? "up" : "down"}>
              {formatPercent(pct30d)}
            </span>
          }
        />
        <StatCard
          label="Circulating Supply"
          value={formatLargeNumber(supply) ? formatLargeNumber(supply) : "—"}
          sub={maxSup ? `Max: ${maxSup.toLocaleString()}` : "No max supply"}
        />
        <StatCard
          label="All-Time High"
          value={formatPrice(ath, currency)}
          sub={athDate ? new Date(athDate).toLocaleDateString() : ""}
        />
        <StatCard label="All-Time Low" value={formatPrice(atl, currency)} />
      </div>

      {/* Description */}
      {coin.description?.en && (
        <div className="coin-desc">
          <h2>About {coin.name}</h2>
          <div
            className="desc-text"
            dangerouslySetInnerHTML={{
              __html:
                coin.description.en.split(". ").slice(0, 6).join(". ") + ".",
            }}
          />
        </div>
      )}
    </motion.div>
  );
}
