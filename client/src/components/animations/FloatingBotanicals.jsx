import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function BotanicalLeaf({ color = '#2D6A4F', size = 48, style = {}, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={`anim-sway-leaf ${className}`}
      style={style}
      aria-hidden="true"
    >
      <path
        d="M52 12C30 12 14 26 12 52C38 50 52 34 52 12Z"
        fill={color}
        fillOpacity="0.22"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 52C22 40 34 28 50 14"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CitrusSlice({ size = 56, color = '#F4C95D', style = {}, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={`anim-float-slow ${className}`}
      style={style}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="28" fill={color} fillOpacity="0.24" stroke={color} strokeWidth="2.5" />
      <circle cx="32" cy="32" r="21" stroke={color} strokeWidth="1.5" strokeDasharray="4 4" />
      <path d="M32 11V53M11 32H53M17 17L47 47M47 17L17 47" stroke={color} strokeWidth="1.4" strokeOpacity="0.65" />
    </svg>
  );
}

export function AvocadoHalf({ size = 54, style = {}, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={`anim-float-gentle ${className}`}
      style={style}
      aria-hidden="true"
    >
      <path
        d="M32 6C22 6 14 22 14 36C14 49 22 58 32 58C42 58 50 49 50 36C50 22 42 6 32 6Z"
        fill="#A3C9A8"
        fillOpacity="0.45"
        stroke="#2D6A4F"
        strokeWidth="2.2"
      />
      <circle cx="32" cy="40" r="9" fill="#E07A5F" fillOpacity="0.72" />
    </svg>
  );
}

export function BerryCluster({ size = 46, style = {}, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={`anim-float-slow ${className}`}
      style={style}
      aria-hidden="true"
    >
      <circle cx="24" cy="34" r="11" fill="#E07A5F" fillOpacity="0.32" stroke="#E07A5F" strokeWidth="2" />
      <circle cx="40" cy="36" r="10" fill="#2A9D8F" fillOpacity="0.28" stroke="#2A9D8F" strokeWidth="2" />
      <circle cx="32" cy="22" r="10" fill="#F4C95D" fillOpacity="0.35" stroke="#D9A42E" strokeWidth="2" />
    </svg>
  );
}

export default function FloatingBotanicals({ variant = 'light' }) {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 800], [0, -60]);
  const y2 = useTransform(scrollY, [0, 800], [0, 75]);
  const leafColor = variant === 'dark' ? '#74C69D' : '#2D6A4F';

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
      aria-hidden="true"
    >
      <motion.div style={{ position: 'absolute', top: '8%', left: '4%', y: y1 }}>
        <BotanicalLeaf color={leafColor} size={64} />
      </motion.div>
      <motion.div style={{ position: 'absolute', top: '16%', right: '7%', y: y2 }}>
        <CitrusSlice size={72} color="#F4C95D" />
      </motion.div>
      <motion.div style={{ position: 'absolute', bottom: '18%', left: '8%', y: y2 }}>
        <AvocadoHalf size={62} />
      </motion.div>
      <motion.div style={{ position: 'absolute', bottom: '12%', right: '10%', y: y1 }}>
        <BerryCluster size={54} />
      </motion.div>
    </div>
  );
}
