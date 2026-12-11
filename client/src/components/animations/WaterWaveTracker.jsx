import React from 'react';
import { motion } from 'framer-motion';
import { Droplets, Minus, Plus } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';

export default function WaterWaveTracker({ waterMl = 0, goalMl = 2500, onUpdate }) {
  const pct = Math.min(Math.max((waterMl / Math.max(goalMl, 1)) * 100, 0), 100);
  const fillTop = 100 - pct;

  return (
    <div
      className="surface-card"
      style={{
        padding: 24,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 18,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <span className="eyebrow" style={{ background: 'var(--teal-soft)', color: 'var(--teal)' }}>
            <Droplets size={13} /> Hydration
          </span>
          <h3 style={{ marginTop: 10, fontSize: '1.3rem' }}>Water Intake</h3>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className="font-display tabular-nums" style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--teal)' }}>
            <AnimatedCounter value={waterMl} suffix=" ml" />
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Goal: {goalMl} ml</div>
        </div>
      </div>

      {/* Animated Liquid Glass Vessel */}
      <div
        style={{
          position: 'relative',
          height: 150,
          borderRadius: 22,
          background: 'linear-gradient(180deg, #F0F9F7 0%, #E3F3F0 100%)',
          border: '1.5px solid rgba(42, 157, 143, 0.22)',
          overflow: 'hidden',
          display: 'grid',
          placeItems: 'center',
        }}
      >
        <motion.div
          animate={{ top: `${fillTop}%` }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(180deg, rgba(42, 157, 143, 0.78) 0%, rgba(20, 118, 108, 0.95) 100%)',
          }}
        >
          <svg
            viewBox="0 0 400 24"
            preserveAspectRatio="none"
            className="anim-wave"
            style={{
              position: 'absolute',
              top: -14,
              left: 0,
              width: '200%',
              height: 18,
            }}
          >
            <path
              d="M0 12 Q 50 0, 100 12 T 200 12 T 300 12 T 400 12 L 400 24 L 0 24 Z"
              fill="rgba(42, 157, 143, 0.78)"
            />
          </svg>
        </motion.div>

        <div
          style={{
            position: 'relative',
            zIndex: 2,
            padding: '6px 14px',
            borderRadius: 999,
            background: 'rgba(255, 255, 255, 0.86)',
            backdropFilter: 'blur(6px)',
            fontWeight: 700,
            fontSize: '0.9rem',
            color: 'var(--bg-emerald)',
          }}
        >
          {Math.round(pct)}% hydrated
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10 }}>
        <button
          type="button"
          className="btn btn-ghost"
          style={{ flex: 1, padding: '10px 14px' }}
          onClick={() => onUpdate(Math.max(0, waterMl - 250))}
        >
          <Minus size={16} /> 250 ml
        </button>
        <button
          type="button"
          className="btn btn-primary ripple-btn"
          style={{ flex: 1.5, padding: '10px 14px', background: 'var(--teal)' }}
          onClick={() => onUpdate(waterMl + 250)}
        >
          <Plus size={16} /> Add Glass
        </button>
      </div>
    </div>
  );
}
