const BASE_URL = "https://api.coingecko.com/api/v3";

async function fetchCryptoPrices(currency = "usd") {
  try {
    const response = await fetch(
      `${BASE_URL}/coins/markets?vs_currency=${currency}`,
    );

    if (!response.ok) {
      throw new Error("Failed to fetch crypto data");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export default fetchCryptoPrices;
