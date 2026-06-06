'use client';
import {useScroll, useTransform, motion, MotionValue} from 'framer-motion';

const STAGES = ['[SCOPE]', '[SITE PREP]', '[FRAME CLEAN]', '[GLASS POLISH]'] as const;

function StageLabel({stage, index, total, progress}: {stage: string; index: number; total: number; progress: MotionValue<number>}) {
  const opacity = useTransform(
    progress,
    [Math.max(0, (index - 0.5) / (total - 1)), index / (total - 1), Math.min(1, (index + 0.5) / (total - 1))],
    [0, 1, 0]
  );
  return (
    <motion.span
      className="absolute font-mono text-[10px] text-glass uppercase tracking-widest"
      style={{opacity}}
    >
      {stage}
    </motion.span>
  );
}

export function HustleProgressBar() {
  const {scrollYProgress} = useScroll();

  return (
    <div className="fixed top-0 left-0 right-0 z-50" role="progressbar" aria-label="Page progress">
      <div className="relative bg-frame h-5 flex items-center px-2">
        {STAGES.map((stage, i) => (
          <StageLabel
            key={stage}
            stage={stage}
            index={i}
            total={STAGES.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
      <div className="h-1 bg-smudge">
        <motion.div
          className="h-full bg-hustle origin-left"
          style={{scaleX: scrollYProgress}}
        />
      </div>
    </div>
  );
}
