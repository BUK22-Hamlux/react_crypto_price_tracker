import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, Star, Briefcase, Sun, Moon, Menu, X, Bitcoin } from 'lucide-react';
import { useApp } from '../context/AppContext';

const navItems = [
  { path: '/',          label: 'Market',    icon: <TrendingUp size={16} /> },
  { path: '/watchlist', label: 'Watchlist', icon: <Star size={16} /> },
  { path: '/portfolio', label: 'Portfolio', icon: <Briefcase size={16} /> },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const { currency, setCurrency, theme, toggleTheme } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <>
      <nav className="navbar">
        <Link to="/" className="navbar-brand" onClick={closeDrawer}>
          <span className="brand-icon"><Bitcoin size={18} /></span>
          <span className="brand-name">Crypto<span>Tracker</span></span>
        </Link>

        {/* Desktop links */}
        <div className="navbar-links">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link ${pathname === item.path ? 'active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
              {pathname === item.path && (
                <motion.div layoutId="nav-indicator" className="nav-indicator" />
              )}
            </Link>
          ))}
        </div>

        {/* Desktop actions */}
        <div className="navbar-actions">
          <select
            value={currency}
            onChange={e => setCurrency(e.target.value)}
            className="currency-select"
          >
            <option value="usd">USD $</option>
            <option value="eur">EUR €</option>
            <option value="ngn">NGN ₦</option>
            <option value="gbp">GBP £</option>
            <option value="btc">BTC ₿</option>
          </select>
          <button onClick={toggleTheme} className="theme-btn" title="Toggle theme">
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>

        {/* Hamburger — mobile only */}
        <button
          className="hamburger"
          onClick={() => setDrawerOpen(v => !v)}
          aria-label="Toggle menu"
        >
          {drawerOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            className="mobile-drawer open"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            {navItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-link ${pathname === item.path ? 'active' : ''}`}
                onClick={closeDrawer}
              >
                <span className="nav-icon">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
            <div className="mobile-drawer-actions">
              <select
                value={currency}
                onChange={e => { setCurrency(e.target.value); closeDrawer(); }}
                className="currency-select"
              >
                <option value="usd">USD $</option>
                <option value="eur">EUR €</option>
                <option value="ngn">NGN ₦</option>
                <option value="gbp">GBP £</option>
                <option value="btc">BTC ₿</option>
              </select>
              <button onClick={() => { toggleTheme(); closeDrawer(); }} className="theme-btn">
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop — closes drawer when tapping outside */}
      {drawerOpen && (
        <div
          style={{ position: 'fixed', inset: 0, zIndex: 84 }}
          onClick={closeDrawer}
        />
      )}
    </>
  );
}
