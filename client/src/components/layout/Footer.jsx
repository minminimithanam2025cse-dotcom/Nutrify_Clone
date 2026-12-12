import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Heart } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand-row">
              <span className="footer-brand-icon">
                <Leaf size={19} />
              </span>
              <span className="font-display" style={{ fontSize: '1.5rem', fontWeight: 700, color: '#FFFFFF' }}>
                Nutrify
              </span>
            </div>
            <p style={{ color: 'rgba(250, 247, 238, 0.78)', fontSize: '0.92rem', maxWidth: 300 }}>
              Eat Smart. Track Healthy. Live Better. Intentional nutrition intelligence crafted for modern wellness.
            </p>
          </div>

          <div>
            <h4 className="footer-heading">Explore</h4>
            <div className="footer-links">
              <Link to="/foods">Food Gallery</Link>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/tracking">My Tracking</Link>
              <Link to="/meal-planner">Meal Planner</Link>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">Wellness Hub</h4>
            <div className="footer-links">
              <Link to="/insights">Nutrition Insights</Link>
              <Link to="/achievements">Achievements</Link>
              <Link to="/profile">Profile & Goals</Link>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">Daily Mantra</h4>
            <p style={{ color: 'rgba(250, 247, 238, 0.84)', fontSize: '0.9rem', fontStyle: 'italic' }}>
              “Nourishment is not restriction—it is learning what makes your body thrive.”
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Nutrify Wellness. All rights reserved.</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            Crafted with <Heart size={14} color="#EF6C57" fill="#EF6C57" /> for mindful living
          </span>
        </div>
      </div>
    </footer>
  );
}
