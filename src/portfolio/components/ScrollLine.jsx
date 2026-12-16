import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

export default function ScrollLine() {
  const { scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 32,
    restDelta: 0.001,
  });

  const scaleY = reduceMotion ? scrollYProgress : smoothProgress;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-y-0 right-0 z-50 w-[3px] bg-line/60"
    >
      <motion.div
        className="h-full w-full origin-top bg-accent"
        style={{ scaleY }}
      />
    </div>
  );
}
