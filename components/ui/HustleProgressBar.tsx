'use client';
import {useScroll, motion} from 'framer-motion';

export function HustleProgressBar() {
  const {scrollYProgress} = useScroll();

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-1 bg-ink/10" role="progressbar" aria-label="Page progress">
      <motion.div
        className="h-full origin-left bg-hustle"
        style={{scaleX: scrollYProgress}}
      />
    </div>
  );
}
