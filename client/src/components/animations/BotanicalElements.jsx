import React from 'react';
import './BotanicalElements.css';

export function FreshLeaf({ size = 54, color = '#2E8B57', className = '', style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={`botanical-svg anim-sway-leaf ${className}`} style={style} aria-hidden="true">
      <path d="M54 10C29 11 13 26 10 54C38 51 53 35 54 10Z" fill={color} />
      <path d="M10 54C22 41 35 28 52 12" stroke="#D9F2DF" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M24 38L20 27M34 29L30 19M29 36L40 38" stroke="#D9F2DF" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function StrawberrySvg({ size = 48, className = '', style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={`botanical-svg anim-float-slow ${className}`} style={style} aria-hidden="true">
      <path d="M32 16C18 16 12 26 15 39C18 49 26 57 32 57C38 57 46 49 49 39C52 26 46 16 32 16Z" fill="#E34B3B" />
      <path d="M23 17C26 11 31 10 32 10C33 10 38 11 41 17L35 19L32 15L29 19L23 17Z" fill="#2E8B57" />
      <circle cx="25" cy="29" r="1.6" fill="#FCE694" />
      <circle cx="33" cy="27" r="1.6" fill="#FCE694" />
      <circle cx="40" cy="31" r="1.6" fill="#FCE694" />
      <circle cx="28" cy="39" r="1.6" fill="#FCE694" />
      <circle cx="36" cy="41" r="1.6" fill="#FCE694" />
      <circle cx="32" cy="49" r="1.6" fill="#FCE694" />
    </svg>
  );
}

export function OrangeSliceSvg({ size = 56, className = '', style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={`botanical-svg anim-float-gentle ${className}`} style={style} aria-hidden="true">
      <circle cx="32" cy="32" r="27" fill="#F79B26" />
      <circle cx="32" cy="32" r="22" fill="#FFF2CE" />
      <circle cx="32" cy="32" r="19" fill="#FBB73C" />
      <path d="M32 13V51M13 32H51M19 19L45 45M45 19L19 45" stroke="#FFF2CE" strokeWidth="2.5" />
    </svg>
  );
}

export function GreenAppleSvg({ size = 50, className = '', style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={`botanical-svg anim-orbit-float ${className}`} style={style} aria-hidden="true">
      <path d="M32 19C22 16 12 24 13 37C14 49 23 57 32 55C41 57 50 49 51 37C52 24 42 16 32 19Z" fill="#7AC74F" />
      <path d="M32 19C32 13 36 9 40 8" stroke="#6E4726" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M32 14C37 10 44 11 45 15C40 18 35 17 32 14Z" fill="#2E8B57" />
      <ellipse cx="22" cy="31" rx="3" ry="6" transform="rotate(-18 22 31)" fill="#B5E88A" fillOpacity="0.65" />
    </svg>
  );
}

export function BlueberryClusterSvg({ size = 44, className = '', style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={`botanical-svg anim-float-slow ${className}`} style={style} aria-hidden="true">
      <circle cx="24" cy="36" r="12" fill="#2E4C80" />
      <circle cx="40" cy="38" r="11" fill="#3C62A1" />
      <circle cx="32" cy="23" r="11" fill="#253E6B" />
      <circle cx="21" cy="32" r="3" fill="#89A8DC" fillOpacity="0.55" />
      <circle cx="38" cy="34" r="2.6" fill="#89A8DC" fillOpacity="0.55" />
    </svg>
  );
}

export function WaterDropletGraphic({ percentage = 60 }) {
  const clamped = Math.min(100, Math.max(0, Math.round(percentage)));
  const yFill = 118 - (clamped / 100) * 86;

  return (
    <div className="droplet-wrapper anim-droplet">
      <svg width="96" height="118" viewBox="0 0 96 118" fill="none" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <clipPath id="dropClip">
            <path d="M48 6C48 6 12 52 12 78C12 97.88 28.12 114 48 114C67.88 114 84 97.88 84 78C84 52 48 6 48 6Z" />
          </clipPath>
        </defs>
        <path
          d="M48 6C48 6 12 52 12 78C12 97.88 28.12 114 48 114C67.88 114 84 97.88 84 78C84 52 48 6 48 6Z"
          fill="#CBE7FA"
          stroke="#48A4EE"
          strokeWidth="2.5"
        />
        <g clipPath="url(#dropClip)">
          <rect x="0" y={yFill} width="96" height="120" fill="#2C92E6" />
          <path
            d={`M0 ${yFill} Q 24 ${yFill - 7}, 48 ${yFill} T 96 ${yFill} L 96 120 L 0 120 Z`}
            fill="#48A4EE"
          />
        </g>
        <ellipse cx="32" cy="70" rx="5" ry="11" transform="rotate(-16 32 70)" fill="#FFFFFF" fillOpacity="0.45" />
      </svg>
      <span className="droplet-pct">{clamped}%</span>
    </div>
  );
}
