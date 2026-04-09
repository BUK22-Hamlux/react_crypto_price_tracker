import { useState, useEffect, useCallback } from 'react';
import { fetchMarkets } from '../services/cryptoApi';

export function useMarkets(currency, page = 1) {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchMarkets(currency, page, 50);
      setCoins(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [currency, page]);

  useEffect(() => { load(); }, [load]);

  // Auto-refresh every 60s
  useEffect(() => {
    const timer = setInterval(load, 60000);
    return () => clearInterval(timer);
  }, [load]);

  return { coins, loading, error, refresh: load };
}
