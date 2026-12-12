import React, { useState, useEffect } from 'react';

export function FoodImage({ src, fallback = '/images/hero-bowl.jpg', alt, className = '', style = {} }) {
  const [imgSrc, setImgSrc] = useState(src || fallback || '/images/hero-bowl.jpg');

  useEffect(() => {
    setImgSrc(src || fallback || '/images/hero-bowl.jpg');
  }, [src, fallback]);

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      style={style}
      onError={() => {
        if (imgSrc !== fallback && fallback) {
          setImgSrc(fallback);
        } else if (imgSrc !== '/images/hero-bowl.jpg') {
          setImgSrc('/images/hero-bowl.jpg');
        }
      }}
    />
  );
}

export function RunnerIllustration({ size = 84 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" className="anim-float-gentle" aria-hidden="true">
      <circle cx="60" cy="60" r="52" fill="#E8F5E9" />
      <circle cx="68" cy="26" r="9" fill="#1F683A" />
      <path d="M62 36L52 62L69 74L64 98" stroke="#1F683A" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M52 62L36 74L26 92" stroke="#2E7D32" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M62 40L44 48L36 40" stroke="#74C638" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M62 40L82 48L92 38" stroke="#74C638" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
