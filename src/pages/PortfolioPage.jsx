import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Briefcase, X } from "lucide-react";
import { useApp } from "../context/AppContext";
import { formatPrice, formatPercent } from "../utils/formatPrice";
import { SkeletonRow } from "../components/Loader";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const COLORS = [
  "#2563eb",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#06b6d4",
  "#f97316",
  "#84cc16",
];

export default function PortfolioPage() {
  const {
    coins,
    coinsLoading: loading,
    currency,
    portfolio,
    updatePortfolio,
  } = useApp();

  const holdings = coins
    .filter((c) => portfolio[c.id] && parseFloat(portfolio[c.id]) > 0)
    .map((c) => ({
      ...c,
      amount: parseFloat(portfolio[c.id]),
      value: parseFloat(portfolio[c.id]) * c.current_price,
    }))
    .sort((a, b) => b.value - a.value);

  const totalValue = holdings.reduce((s, h) => s + h.value, 0);

  const pieData = holdings.map((h) => ({
    name: h.symbol.toUpperCase(),
    value: h.value,
    pct: totalValue > 0 ? ((h.value / totalValue) * 100).toFixed(1) : 0,
  }));

  const total24hChange = holdings.reduce((s, h) => {
    const prev = h.value / (1 + (h.price_change_percentage_24h ?? 0) / 100);
    return s + (h.value - prev);
  }, 0);

  return (
    <motion.div
      className="page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="market-hero">
        <div>
          <h1 className="page-title">
            My <span>Portfolio</span>
          </h1>
          <p className="page-sub">Track your crypto holdings in real time</p>
        </div>
      </div>

      {/* Summary cards */}
      <div className="portfolio-summary">
        <div className="port-stat-card">
          <p className="port-stat-label">Total Value</p>
          <p className="port-stat-value">{formatPrice(totalValue, currency)}</p>
        </div>
        <div className="port-stat-card">
          <p className="port-stat-label">24h Change</p>
          <p
            className={`port-stat-value ${total24hChange >= 0 ? "up" : "down"}`}
          >
            {total24hChange >= 0 ? "+" : ""}
            {formatPrice(total24hChange, currency)}
          </p>
        </div>
        <div className="port-stat-card">
          <p className="port-stat-label">Assets</p>
          <p className="port-stat-value">{holdings.length}</p>
        </div>
        <div className="port-stat-card">
          <p className="port-stat-label">Best Performer</p>
          <p className="port-stat-value up">
            {holdings.length > 0
              ? holdings
                  .reduce((a, b) =>
                    a.price_change_percentage_24h >
                    b.price_change_percentage_24h
                      ? a
                      : b,
                  )
                  .symbol.toUpperCase()
              : "—"}
          </p>
        </div>
      </div>

      {holdings.length === 0 ? (
        <div className="empty-state">
          <Briefcase size={48} color="var(--text3)" />
          <h2>Your portfolio is empty</h2>
          <p>
            Go to any coin's detail page and enter your holdings to track them
            here.
          </p>
          <Link to="/" className="btn-primary">
            Browse Market
          </Link>
        </div>
      ) : (
        <div className="portfolio-layout">
          {/* Pie chart */}
          <div className="chart-card pie-card">
            <h2>Allocation</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={110}
                  dataKey="value"
                  nameKey="name"
                  paddingAngle={3}
                >
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => formatPrice(v, currency)} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Holdings table */}
          <div className="holdings-table">
            <div className="holdings-table-scroll">
              <div className="holdings-header">
                <span>Asset</span>
                <span>Price</span>
                <span>Holdings</span>
                <span>Value</span>
                <span>24h</span>
                <span>Allocation</span>
                <span>Remove</span>
              </div>
              {loading
                ? Array(holdings.length || 3)
                    .fill(0)
                    .map((_, i) => <SkeletonRow key={i} />)
                : holdings.map((h, i) => (
                    <motion.div
                      key={h.id}
                      className="holding-row"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Link to={`/coin/${h.id}`} className="cr-coin-link">
                        <img src={h.image} alt={h.name} className="cr-icon" />
                        <div>
                          <span className="cr-coin-name">{h.name}</span>
                          <span className="cr-symbol">
                            {h.symbol.toUpperCase()}
                          </span>
                        </div>
                      </Link>
                      <span>{formatPrice(h.current_price, currency)}</span>
                      <span className="holding-amount">
                        <input
                          type="number"
                          value={portfolio[h.id] || ""}
                          onChange={(e) =>
                            updatePortfolio(h.id, e.target.value)
                          }
                          className="holding-input"
                          min="0"
                        />
                      </span>
                      <span className="holding-value">
                        {formatPrice(h.value, currency)}
                      </span>
                      <span
                        className={
                          h.price_change_percentage_24h >= 0 ? "up" : "down"
                        }
                      >
                        {formatPercent(h.price_change_percentage_24h)}
                      </span>
                      <div className="alloc-bar-wrap">
                        <div className="alloc-bar">
                          <div
                            className="alloc-fill"
                            style={{
                              width: `${(h.value / totalValue) * 100}%`,
                              background: COLORS[i % COLORS.length],
                            }}
                          />
                        </div>
                        <span className="alloc-pct">
                          {((h.value / totalValue) * 100).toFixed(1)}%
                        </span>
                      </div>
                      <button
                        onClick={() => updatePortfolio(h.id, 0)}
                        className="remove-btn"
                        title="Remove"
                      >
                        <X size={14} />
                      </button>
                    </motion.div>
                  ))}
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
