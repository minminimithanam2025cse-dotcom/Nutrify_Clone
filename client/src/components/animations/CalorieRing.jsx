import React from 'react';
import { motion } from 'framer-motion';
import AnimatedCounter from './AnimatedCounter';

export default function CalorieRing({
  consumed = 0,
  goal = 2100,
  size = 210,
  strokeWidth = 14,
  accentColor = '#F4C95D',
  trackColor = 'rgba(255, 255, 255, 0.14)',
  label = 'kcal eaten',
  dark = true,
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const pct = Math.min(Math.max(consumed / Math.max(goal, 1), 0), 1);
  const dashOffset = circumference * (1 - pct);

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        display: 'grid',
        placeItems: 'center',
      }}
    >
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={accentColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: dashOffset }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div
        style={{
          position: 'absolute',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 2,
        }}
      >
        <span
          className="font-display tabular-nums"
          style={{
            fontSize: size * 0.18,
            fontWeight: 700,
            color: dark ? '#FAF7F0' : '#143628',
            lineHeight: 1.05,
          }}
        >
          <AnimatedCounter value={consumed} />
        </span>
        <span
          style={{
            fontSize: '0.78rem',
            color: dark ? 'rgba(250, 247, 240, 0.72)' : 'var(--text-muted)',
            fontWeight: 500,
          }}
        >
          {label}
        </span>
        <span
          style={{
            marginTop: 4,
            fontSize: '0.75rem',
            padding: '3px 10px',
            borderRadius: 999,
            background: dark ? 'rgba(244, 201, 93, 0.16)' : 'var(--green-pale)',
            color: dark ? '#F4C95D' : 'var(--green-primary)',
            fontWeight: 700,
          }}
        >
          {Math.round((consumed / Math.max(goal, 1)) * 100)}% of {goal}
        </span>
      </div>
    </div>
  );
}
