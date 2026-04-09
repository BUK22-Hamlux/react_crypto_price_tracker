import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import GlobalBar from './components/GlobalBar';
import MarketPage from './pages/MarketPage';
import CoinDetailPage from './pages/CoinDetailPage';
import WatchlistPage from './pages/WatchlistPage';
import PortfolioPage from './pages/PortfolioPage';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <GlobalBar />
        <Navbar />
        <div className="app-body">
          <Routes>
            <Route path="/"           element={<MarketPage />} />
            <Route path="/coin/:id"   element={<CoinDetailPage />} />
            <Route path="/watchlist"  element={<WatchlistPage />} />
            <Route path="/portfolio"  element={<PortfolioPage />} />
          </Routes>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
