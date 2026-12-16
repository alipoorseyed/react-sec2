import { motion, useReducedMotion } from "framer-motion";
import { portfolioData } from "../data/portfolio-data";

const EASE = [0.22, 1, 0.36, 1];

export default function Hero() {
  const { hero } = portfolioData;
  const reduceMotion = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.1,
        delayChildren: reduceMotion ? 0 : 0.05,
      },
    },
  };

  const item = {
    hidden: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 16,
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.55,
        ease: EASE,
      },
    },
  };

  return (
    <section
      id={hero.id}
      aria-labelledby="hero-title"
      className="flex min-h-[calc(100svh-3.5rem)] flex-col justify-center py-16 sm:py-24"
    >
      <motion.div
        variants={container}
        initial={reduceMotion ? false : "hidden"}
        animate="show"
      >
        <motion.h1
          id="hero-title"
          variants={item}
          className="text-display text-ink"
        >
          {hero.name}
        </motion.h1>

        <motion.p variants={item} className="mt-4 text-lead text-muted">
          {hero.role}
        </motion.p>

        <motion.p
          variants={item}
          className="mt-7 max-w-[30em] text-lead text-ink"
        >
          {hero.statement}
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4"
        >
          {hero.links.map((link) =>
            link.kind === "primary" ? (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center justify-center rounded-portfolio bg-accent px-5 py-2.5 text-body text-surface transition-colors hover:bg-ink"
              >
                {link.label}
              </a>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center text-body text-ink underline decoration-accent decoration-2 underline-offset-8 transition-colors hover:decoration-ink"
              >
                {link.label}
              </a>
            ),
          )}
        </motion.div>

        <motion.p variants={item} className="mt-10 text-small text-muted">
          {hero.location}
        </motion.p>
      </motion.div>
    </section>
  );
}
