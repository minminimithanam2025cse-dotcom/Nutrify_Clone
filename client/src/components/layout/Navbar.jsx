import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Leaf,
  LayoutDashboard,
  UtensilsCrossed,
  Activity,
  CalendarDays,
  BarChart3,
  User,
  Award,
  LogOut,
  ChevronDown,
  Home,
  Bell,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Gallery', path: '/foods' },
  { label: 'Tracking', path: '/tracking' },
  { label: 'Planner', path: '/meal-planner' },
  { label: 'Insights', path: '/insights' },
  { label: 'Achievements', path: '/achievements' },
  { label: 'Profile', path: '/profile' },
];

const MOBILE_ITEMS = [
  { label: 'Home', path: '/', icon: Home },
  { label: 'Dash', path: '/dashboard', icon: LayoutDashboard },
  { label: 'Gallery', path: '/foods', icon: UtensilsCrossed },
  { label: 'Track', path: '/tracking', icon: Activity },
  { label: 'Plan', path: '/meal-planner', icon: CalendarDays },
  { label: 'Profile', path: '/profile', icon: User },
];

export default function Navbar() {
  const { isAuthenticated, user, logout, showToast } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const close = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <>
      <header className="top-nav-shell">
        <div className="top-nav-inner">
          <Link to="/" className="nav-brand">
            <span className="nav-brand-mark">
              <Leaf size={19} />
            </span>
            <span>Nutrify</span>
          </Link>

          <nav className="nav-links" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`nav-link-item ${active ? 'active' : ''}`}
                >
                  {active && (
                    <motion.span
                      layoutId="navActivePill"
                      className="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="nav-actions" ref={dropdownRef}>
            {isAuthenticated ? (
              <>
                <button
                  type="button"
                  className="nav-bell-btn"
                  aria-label="Notifications"
                  onClick={() => showToast('Stay hydrated & log your next meal!', 'info')}
                >
                  <Bell size={16} />
                </button>
                <button
                  type="button"
                  className="profile-trigger"
                  onClick={() => setMenuOpen((p) => !p)}
                  aria-expanded={menuOpen}
                >
                  <img
                    src={user?.avatar || '/images/hero-bowl.jpg'}
                    alt={user?.name || 'Profile'}
                    className="profile-avatar"
                  />
                  <span>{user?.name?.split(' ')[0] || 'Member'}</span>
                  <ChevronDown size={15} />
                </button>

                <AnimatePresence>
                  {menuOpen && (
                    <motion.div
                      className="profile-dropdown"
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.96 }}
                      transition={{ duration: 0.18 }}
                    >
                      <div className="dropdown-header">
                        <div className="dropdown-name">{user?.name}</div>
                        <div className="dropdown-email">{user?.email}</div>
                      </div>
                      <button type="button" className="dropdown-item" onClick={() => navigate('/profile')}>
                        <User size={16} /> Profile & Goals
                      </button>
                      <button type="button" className="dropdown-item" onClick={() => navigate('/achievements')}>
                        <Award size={16} color="#C58A0E" /> Achievements
                      </button>
                      <button type="button" className="dropdown-item" onClick={() => navigate('/insights')}>
                        <BarChart3 size={16} color="#1A5231" /> Nutrition Insights
                      </button>
                      <div className="dropdown-divider" />
                      <button
                        type="button"
                        className="dropdown-item danger"
                        onClick={() => {
                          logout();
                          navigate('/');
                        }}
                      >
                        <LogOut size={16} /> Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost" style={{ color: '#FAF7EE', padding: '8px 16px', fontSize: '0.84rem' }}>
                  Sign In
                </Link>
                <Link to="/register" className="btn btn-gold ripple-btn" style={{ padding: '8px 18px', fontSize: '0.84rem' }}>
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        {MOBILE_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          return (
            <Link key={item.path} to={item.path} className={`mobile-nav-item ${active ? 'active' : ''}`}>
              <Icon size={18} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
