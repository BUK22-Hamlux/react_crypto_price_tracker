import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import { fetchMarkets } from "../services/cryptoApi";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [currency, setCurrency] = useState("usd");
  const [theme, setTheme] = useState(
    () => localStorage.getItem("ct_theme") || "dark",
  );
  const [watchlist, setWatchlist] = useState(() =>
    JSON.parse(localStorage.getItem("ct_watchlist") || "[]"),
  );
  const [portfolio, setPortfolio] = useState(() =>
    JSON.parse(localStorage.getItem("ct_portfolio") || "{}"),
  );

  // ── Shared market data — fetched ONCE, used everywhere ──────────────────
  const [coins, setCoins] = useState([]);
  const [coinsLoading, setCoinsLoading] = useState(true);
  const [coinsError, setCoinsError] = useState(null);

  const loadCoins = useCallback(async () => {
    setCoinsLoading(true);
    setCoinsError(null);
    try {
      const data = await fetchMarkets(currency, 250);
      setCoins(data);
    } catch (e) {
      setCoinsError(e.message);
    } finally {
      setCoinsLoading(false);
    }
  }, [currency]);

  // Fetch when currency changes
  useEffect(() => {
    loadCoins();
  }, [loadCoins]);

  // Auto-refresh every 60s
  useEffect(() => {
    const timer = setInterval(loadCoins, 60000);
    return () => clearInterval(timer);
  }, [loadCoins]);

  useEffect(() => {
    localStorage.setItem("ct_theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("ct_watchlist", JSON.stringify(watchlist));
  }, [watchlist]);
  useEffect(() => {
    localStorage.setItem("ct_portfolio", JSON.stringify(portfolio));
  }, [portfolio]);

  const toggleWatchlist = (coinId) => {
    setWatchlist((prev) =>
      prev.includes(coinId)
        ? prev.filter((id) => id !== coinId)
        : [...prev, coinId],
    );
  };

  const updatePortfolio = (coinId, amount) => {
    setPortfolio((prev) => {
      if (!amount || parseFloat(amount) === 0) {
        const { [coinId]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [coinId]: parseFloat(amount) };
    });
  };

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return (
    <AppContext.Provider
      value={{
        currency,
        setCurrency,
        theme,
        toggleTheme,
        watchlist,
        toggleWatchlist,
        portfolio,
        updatePortfolio,
        coins,
        coinsLoading,
        coinsError,
        refreshCoins: loadCoins,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
