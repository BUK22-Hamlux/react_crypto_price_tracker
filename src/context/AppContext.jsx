import { createContext, useContext, useState, useEffect } from "react";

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
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
