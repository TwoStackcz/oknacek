'use client';
import {useScroll, useTransform, motion} from 'framer-motion';

/** Soap haze at the top — fades as you scroll, like the first squeegee pass. */
export function DirtyScrollOverlay() {
  const {scrollYProgress} = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.28], [0.12, 0]);

  return (
    <motion.div
      className="fixed inset-x-0 top-0 h-[70vh] pointer-events-none z-30 bg-sky/20"
      style={{opacity}}
      aria-hidden="true"
    />
  );
}
