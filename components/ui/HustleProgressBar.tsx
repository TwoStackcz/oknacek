'use client';
import {useScroll, motion} from 'framer-motion';

export function HustleProgressBar() {
  const {scrollYProgress} = useScroll();

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-1.5" role="progressbar" aria-label="Page progress">
      <motion.div
        className="h-full origin-left"
        style={{
          scaleX: scrollYProgress,
          background: 'linear-gradient(90deg, #7CFFCB 0%, #38BDF8 35%, #FF6B00 70%, #FF8FD8 100%)',
        }}
      />
    </div>
  );
}
