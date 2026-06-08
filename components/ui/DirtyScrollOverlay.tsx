'use client';
import {useScroll, useTransform, motion} from 'framer-motion';

/** Soft soap-suds tint over the hero area — wipes away as you scroll, like a squeegee pass. */
export function DirtyScrollOverlay() {
  const {scrollYProgress} = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.35], [0.16, 0]);

  return (
    <motion.div
      className="fixed inset-x-0 top-0 h-screen pointer-events-none z-30"
      style={{
        opacity,
        background: 'radial-gradient(circle at 30% 20%, rgba(124,255,203,0.5), transparent 55%), radial-gradient(circle at 80% 10%, rgba(56,189,248,0.45), transparent 50%)',
      }}
      aria-hidden="true"
    />
  );
}
