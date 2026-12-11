import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer
      style={{
        background: 'var(--bg-emerald)',
        color: 'var(--text-light)',
        padding: '64px 0 36px',
        marginTop: 48,
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 40,
            paddingBottom: 44,
            borderBottom: '1px solid rgba(250, 247, 240, 0.14)',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <span
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 12,
                  background: 'rgba(244, 201, 93, 0.16)',
                  color: 'var(--butter)',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <Leaf size={19} />
              </span>
              <span className="font-display" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                Nutrify
              </span>
            </div>
            <p style={{ color: 'rgba(250, 247, 240, 0.72)', fontSize: '0.92rem', maxWidth: 300 }}>
              Eat Smart. Track Healthy. Live Better. Intentional nutrition intelligence crafted for modern wellness.
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: '1rem', marginBottom: 14, color: 'var(--butter)' }}>Explore</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9, fontSize: '0.9rem', color: 'rgba(250, 247, 240, 0.8)' }}>
              <Link to="/foods">Food Gallery</Link>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/tracking">My Tracking</Link>
              <Link to="/meal-planner">Meal Planner</Link>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '1rem', marginBottom: 14, color: 'var(--butter)' }}>Wellness Hub</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9, fontSize: '0.9rem', color: 'rgba(250, 247, 240, 0.8)' }}>
              <Link to="/insights">Nutrition Insights</Link>
              <Link to="/achievements">Achievements</Link>
              <Link to="/profile">Profile & Goals</Link>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '1rem', marginBottom: 14, color: 'var(--butter)' }}>Daily Mantra</h4>
            <p style={{ color: 'rgba(250, 247, 240, 0.78)', fontSize: '0.9rem', fontStyle: 'italic' }}>
              “Nourishment is not restriction—it is learning what makes your body thrive.”
            </p>
          </div>
        </div>

        <div
          style={{
            paddingTop: 24,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            fontSize: '0.84rem',
            color: 'rgba(250, 247, 240, 0.62)',
          }}
        >
          <span>© {new Date().getFullYear()} Nutrify Wellness. All rights reserved.</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            Crafted with <Heart size={14} color="#E07A5F" fill="#E07A5F" /> for mindful living
          </span>
        </div>
      </div>
    </footer>
  );
}
