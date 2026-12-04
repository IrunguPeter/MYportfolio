import type { Transition, Variants } from "framer-motion";

/** Shared animation constants tuned for the DevStudio shopfront feel. */
export const ease = [0.23, 1, 0.32, 1] as const;
export const easeOut = [0.25, 1, 0.5, 1] as const;

const spring: Transition = { type: "spring", stiffness: 300, damping: 30 };
const springFast: Transition = { type: "spring", stiffness: 400, damping: 17 };

/* ------------------------------------------------------------------ */
/* Page / route transitions                                           */
/* ------------------------------------------------------------------ */

export const pageVariants: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
};

export const pageTransition: Transition = spring;

/* ------------------------------------------------------------------ */
/* Scroll reveals (variants)                                          */
/* ------------------------------------------------------------------ */

export const reveal: Variants = {
  initial: { opacity: 0, y: 24 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easeOut },
  },
} as const;

export const revealFade: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOut } },
} as const;

/** Props to pair with reveal variants on a motion element. */
export const revealProps = {
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: { duration: 0.8, ease: easeOut },
} as const;

/* ------------------------------------------------------------------ */
/* Staggered containers                                               */
/* ------------------------------------------------------------------ */

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
} as const;

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easeOut },
  },
} as const;

/* ------------------------------------------------------------------ */
/* Card / button micro-interactions                                   */
/* ------------------------------------------------------------------ */

export const hoverLift = {
  whileHover: { y: -4, transition: springFast },
  whileTap: { y: 0, scale: 0.985 },
} as const;

export const hoverScale = {
  whileHover: { scale: 1.02, transition: springFast },
  whileTap: { scale: 0.96 },
} as const;

export const navLink = {
  whileHover: { scale: 1.03, transition: { duration: 0.2 } },
  whileTap: { scale: 0.95 },
} as const;

/* ------------------------------------------------------------------ */
/* Form / input                                                       */
/* ------------------------------------------------------------------ */

export const inputFocus = {
  whileFocus: { scale: [1, 0.99, 1], transition: { duration: 0.2 } },
} as const;

/* ------------------------------------------------------------------ */
/* Accordion / disclosure                                             */
/* ------------------------------------------------------------------ */

export const accordion: Variants = {
  collapsed: { height: 0, opacity: 0 },
  expanded: {
    height: "auto",
    opacity: 1,
    transition: spring,
  },
} as const;
