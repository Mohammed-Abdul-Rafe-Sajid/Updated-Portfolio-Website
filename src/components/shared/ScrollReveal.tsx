import { type ReactNode, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export default function ScrollReveal({
  children,
  delay = 0,
  className = '',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{
        opacity: 0,
        y: reducedMotion ? 0 : 8,
      }}
      animate={isInView ? {
        opacity: 1,
        y: 0,
      } : {
        opacity: 0,
        y: reducedMotion ? 0 : 8,
      }}
      transition={{
        duration: reducedMotion ? 0.01 : 0.4,
        ease: [0.16, 1, 0.3, 1],
        delay: reducedMotion ? 0 : delay,
      }}
    >
      {children}
    </motion.div>
  );
}
