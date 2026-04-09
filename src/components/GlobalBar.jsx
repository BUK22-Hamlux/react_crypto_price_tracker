import { Flame } from 'lucide-react';
import { useGlobal } from '../hooks/useGlobal';
import { formatLargeNumber } from '../utils/formatPrice';

export default function GlobalBar() {
  const { stats, trending } = useGlobal();

  if (!stats) return null;

  const marketCap = stats.total_market_cap?.usd;
  const volume    = stats.total_volume?.usd;
  const btcDom    = stats.market_cap_percentage?.btc?.toFixed(1);
  const ethDom    = stats.market_cap_percentage?.eth?.toFixed(1);
  const capChange = stats.market_cap_change_percentage_24h_usd?.toFixed(2);

  return (
    <div className="global-bar">
      <div className="global-bar-inner">
        <span className="global-stat">
          <span className="gs-label">Market Cap:</span>
          <span className={`gs-val ${capChange > 0 ? 'up' : 'down'}`}>
            {formatLargeNumber(marketCap)}
            {capChange && <span className="gs-change"> ({capChange > 0 ? '+' : ''}{capChange}%)</span>}
          </span>
        </span>
        <span className="global-stat">
          <span className="gs-label">24h Vol:</span>
          <span className="gs-val">{formatLargeNumber(volume)}</span>
        </span>
        <span className="global-stat">
          <span className="gs-label">BTC Dom:</span>
          <span className="gs-val">{btcDom}%</span>
        </span>
        <span className="global-stat">
          <span className="gs-label">ETH Dom:</span>
          <span className="gs-val">{ethDom}%</span>
        </span>
        {trending.length > 0 && (
          <span className="global-stat trending">
            <span className="gs-label trending-label">
              <Flame size={12} /> Trending:
            </span>
            {trending.map(t => (
              <span key={t.item.id} className="trending-coin">{t.item.symbol}</span>
            ))}
          </span>
        )}
      </div>
    </div>
  );
}
