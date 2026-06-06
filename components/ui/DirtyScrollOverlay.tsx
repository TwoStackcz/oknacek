'use client';
import {useScroll, useTransform, motion} from 'framer-motion';

export function DirtyScrollOverlay() {
  const {scrollYProgress} = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.8], [0.08, 0]);

  return (
    <motion.div
      className="fixed inset-0 pointer-events-none z-40"
      style={{opacity}}
      aria-hidden="true"
    >
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <filter id="dirt-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#dirt-noise)" opacity="0.5" />
      </svg>
    </motion.div>
  );
}
