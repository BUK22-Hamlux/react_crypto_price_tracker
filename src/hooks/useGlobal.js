import { useState, useEffect } from "react";
import { fetchGlobalStats, fetchTrending } from "../services/cryptoApi";

export function useGlobal() {
  const [stats, setStats] = useState(null);
  const [trending, setTrending] = useState([]);

  useEffect(() => {
    fetchGlobalStats()
      .then((d) => setStats(d.data))
      .catch(() => {});
    fetchTrending()
      .then((d) => setTrending(d.coins?.slice(0, 5) || []))
      .catch(() => {});
  }, []);

  return { stats, trending };
}
