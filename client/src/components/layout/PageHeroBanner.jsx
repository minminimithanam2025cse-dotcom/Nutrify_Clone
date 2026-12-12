import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { FreshLeaf } from '../animations/BotanicalElements';
import './PageHeroBanner.css';

export default function PageHeroBanner({
  title,
  subtitle,
  slogan = 'Eat Smart · Track Healthy · Live Better',
  cutoutColor = 'var(--bg-cream)',
  badge,
  children,
}) {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <section className="phb-band" style={{ '--phb-cutout': cutoutColor }}>
      <div className="phb-gold-glow" />
      <FreshLeaf size={52} style={{ position: 'absolute', bottom: 30, left: 16 }} />

      <div className="container phb-inner">
        <div className="phb-left">
          {isAuthenticated && (
            <img
              src={user?.avatar || '/images/hero-bowl.jpg'}
              alt={user?.name || 'Member'}
              className="phb-avatar"
            />
          )}
          <div>
            <div className="phb-badge-row">
              {isAuthenticated && (
                <span className="phb-user-pill">
                  <Sparkles size={12} /> {user?.name || 'Member'}
                </span>
              )}
              {badge && <span className="eyebrow eyebrow-gold">{badge}</span>}
            </div>
            <h1 className="phb-title">{title}</h1>
            {subtitle && <p className="phb-subtitle">{subtitle}</p>}
          </div>
        </div>

        <div className="phb-right">
          {slogan && <div className="phb-slogan">{slogan}</div>}
          {children}
          {isAuthenticated ? (
            <button
              type="button"
              className="btn btn-gold"
              style={{ padding: '10px 18px', fontSize: '0.86rem' }}
              onClick={() => {
                logout();
                navigate('/');
              }}
            >
              <LogOut size={16} /> Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="btn btn-gold"
              style={{ padding: '10px 18px', fontSize: '0.86rem' }}
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
