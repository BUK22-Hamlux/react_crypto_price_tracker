const BASE = "https://api.coingecko.com/api/v3";

export async function fetchMarkets(currency = "usd", page = 1, perPage = 50) {
  const res = await fetch(
    `${BASE}/coins/markets?vs_currency=${currency}&order=market_cap_desc&per_page=${perPage}&page=${page}&sparkline=true&price_change_percentage=1h,24h,7d`,
  );
  if (!res.ok) throw new Error("Failed to fetch markets");
  return res.json();
}

export async function fetchCoinDetail(id) {
  const res = await fetch(
    `${BASE}/coins/${id}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false`,
  );
  if (!res.ok) throw new Error("Failed to fetch coin detail");
  return res.json();
}

export async function fetchCoinChart(id, currency = "usd", days = 7) {
  const res = await fetch(
    `${BASE}/coins/${id}/market_chart?vs_currency=${currency}&days=${days}`,
  );
  if (!res.ok) throw new Error("Failed to fetch chart");
  return res.json();
}

export async function fetchGlobalStats() {
  const res = await fetch(`${BASE}/global`);
  if (!res.ok) throw new Error("Failed to fetch global stats");
  return res.json();
}

export async function fetchTrending() {
  const res = await fetch(`${BASE}/search/trending`);
  if (!res.ok) throw new Error("Failed to fetch trending");
  return res.json();
}
