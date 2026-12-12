import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import {
  FreshLeaf,
  OrangeSliceSvg,
  StrawberrySvg,
  GreenAppleSvg,
  BlueberryClusterSvg,
} from './BotanicalElements';
import './InteractivePageBackdrop.css';

export default function InteractivePageBackdrop() {
  const shouldReduceMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawXFast = useMotionValue(0);
  const rawYFast = useMotionValue(0);

  const smoothX = useSpring(rawX, { stiffness: 65, damping: 16 });
  const smoothY = useSpring(rawY, { stiffness: 65, damping: 16 });
  const smoothXFast = useSpring(rawXFast, { stiffness: 85, damping: 18 });
  const smoothYFast = useSpring(rawYFast, { stiffness: 85, damping: 18 });

  useEffect(() => {
    if (shouldReduceMotion) return undefined;

    const handlePointerMove = (e) => {
      const nx = e.clientX / Math.max(window.innerWidth, 1) - 0.5;
      const ny = e.clientY / Math.max(window.innerHeight, 1) - 0.5;
      rawX.set(nx * -48);
      rawY.set(ny * -40);
      rawXFast.set(nx * 68);
      rawYFast.set(ny * 54);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [shouldReduceMotion, rawX, rawY, rawXFast, rawYFast]);

  return (
    <div className="interactive-backdrop-root" aria-hidden="true">
      {/* Clearly visible light botanical nutrition photo covering entire viewport & gliding on mouse move */}
      <motion.div
        className="interactive-backdrop-photo-layer"
        style={shouldReduceMotion ? undefined : { x: smoothX, y: smoothY }}
      >
        <img
          src="/images/register-wellness.jpg"
          alt=""
          className="interactive-backdrop-photo"
        />
        <div className="interactive-backdrop-soft-veil" />
      </motion.div>

      {/* Floating fruits & leaves moving interactively with the pointer */}
      <motion.div
        className="interactive-backdrop-float-layer"
        style={shouldReduceMotion ? undefined : { x: smoothXFast, y: smoothYFast }}
      >
        <FreshLeaf
          size={78}
          style={{ position: 'absolute', top: '14%', left: '3%', opacity: 0.34 }}
        />
        <OrangeSliceSvg
          size={72}
          style={{ position: 'absolute', top: '20%', right: '5%', opacity: 0.32 }}
        />
        <GreenAppleSvg
          size={64}
          style={{ position: 'absolute', bottom: '16%', left: '6%', opacity: 0.30 }}
        />
        <StrawberrySvg
          size={58}
          style={{ position: 'absolute', bottom: '20%', right: '7%', opacity: 0.32 }}
        />
        <BlueberryClusterSvg
          size={52}
          style={{ position: 'absolute', top: '54%', left: '46%', opacity: 0.24 }}
        />
      </motion.div>
    </div>
  );
}
