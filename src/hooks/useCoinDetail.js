import { useState, useEffect } from "react";
import { fetchCoinDetail, fetchCoinChart } from "../services/cryptoApi";

export function useCoinDetail(id, currency) {
  const [coin, setCoin] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [days, setDays] = useState(7);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError(null);
    Promise.all([fetchCoinDetail(id), fetchCoinChart(id, currency, days)])
      .then(([detail, chart]) => {
        setCoin(detail);
        setChartData(chart.prices.map(([ts, price]) => ({ date: ts, price })));
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id, currency, days]);

  return { coin, chartData, loading, error, days, setDays };
}
