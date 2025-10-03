/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import React from 'react';

type Props = {
  step: string;
  title: string;
  description: string;
  className?: string;
  width?: number;  // px
  height?: number;
};

export default function ProcessCardMotion({
  step,
  title,
  description,
  className = '',
  width = 320,
  height = 320,
}: Props) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const hover = useMotionValue(0); // 0..1

  // Smooth springs
  const xs = useSpring(x, { stiffness: 160, damping: 20 });
  const ys = useSpring(y, { stiffness: 160, damping: 20 });
  const hs = useSpring(hover, { stiffness: 160, damping: 20 });

  // Map cursor to rotation (deg)
  const rotateY = useTransform(xs, [-0.5, 0.5], [-12, 12]);
  const rotateX = useTransform(ys, [-0.5, 0.5], [10, -10]); // invert for realistic tilt
  const scale = useTransform(hs, [0, 1], [1, 1.02]);

  // Glow position in px
  const glowX = useTransform(xs, [-0.5, 0.5], [0, width]);
  const glowY = useTransform(ys, [-0.5, 0.5], [0, height]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;  // 0..1
    const py = (e.clientY - rect.top) / rect.height;  // 0..1
    x.set(px - 0.5); // -0.5..0.5
    y.set(py - 0.5);
  };

  const onEnter = () => hover.set(1);
  const onLeave = () => {
    hover.set(0);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      className={`relative [perspective:1100px] pb-5 w-full ${className}`}
      style={{ height }}
    >
      <motion.div
        onMouseMove={onMove}
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
        className="relative h-full w-full rounded-2xl overflow-hidden"
        style={{
          transformStyle: 'preserve-3d',
          rotateX,
          rotateY,
          scale,
        }}
        transition={{ type: 'spring', stiffness: 220, damping: 18 }}
      >
        {/* Surface */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#b3470c] via-[#e4580b] to-[#ff6a00]" />

        {/* Follow-light (glow) */}
        <motion.div
          className="pointer-events-none absolute inset-0"
          style={{
            background: glowBackground(glowX, glowY),
            opacity: hs, // only visible on hover
          }}
        />

        {/* Top-left Step (layer 1) */}
        <motion.div
          className="absolute left-5 top-5 text-white/95 font-semibold text-2xl tracking-tight"
          style={{ translateZ: 40 }}
          transition={{ type: 'spring', stiffness: 220, damping: 18 }}
        >
          {step}
        </motion.div>

        {/* Bottom-left content (layer 2, lifts more) */}
        <motion.div
          className="absolute bottom-5 left-5 right-6 text-white"
          style={{ translateZ: 70 }}
          transition={{ type: 'spring', stiffness: 220, damping: 18 }}
        >
          <h3 className="font-medium text-xl mb-4">{title}</h3>
          <p className="text-base leading-tight text-white/90">{description}</p>
        </motion.div>

        {/* Inner ring */}
        <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/15" />
      </motion.div>
    </motion.div>
  );
}

/** radial glow that follows the cursor (no Tailwind for dynamic positions) */
function glowBackground(x: any, y: any) {
  return (
    
    `radial-gradient(500px circle at ${x} ${y}, rgba(255,255,255,0.22), transparent 40%)`
  );
}
