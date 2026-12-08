// Motion tokens: the only easings, durations and variants used on the site.
import type { Transition, Variants } from "motion/react";

export const ease = {
  outExpo: [0.16, 1, 0.3, 1] as [number, number, number, number],
  inOut: [0.65, 0, 0.35, 1] as [number, number, number, number],
};

export const dur = { fast: 0.25, base: 0.6, slow: 1.0 };
export const stagger = 0.05;

export const t = (d: number = dur.base, delay = 0): Transition => ({ duration: d, delay, ease: ease.outExpo });

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number = 0) => ({ opacity: 1, y: 0, transition: t(dur.base, i * stagger) }),
};

export const maskReveal: Variants = {
  hidden: { clipPath: "inset(0 0 100% 0)", y: 8 },
  show: (i: number = 0) => ({ clipPath: "inset(0 0 0% 0)", y: 0, transition: t(dur.base, i * stagger) }),
};

export const blurIn: Variants = {
  hidden: { opacity: 0, filter: "blur(6px)" },
  show: (i: number = 0) => ({ opacity: 1, filter: "blur(0px)", transition: t(dur.base, i * stagger) }),
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.8, filter: "blur(6px)" },
  show: (i: number = 0) => ({ opacity: 1, scale: 1, filter: "blur(0px)", transition: t(dur.base, i * stagger) }),
};

// For text that appears character by character (see useTypewriter for the typing itself).
export const typeIn: Variants = {
  hidden: { opacity: 0, x: -4 },
  show: (i: number = 0) => ({ opacity: 1, x: 0, transition: { duration: dur.fast, delay: i * stagger, ease: ease.outExpo } }),
};

// Reduced motion: everything becomes a simple fade.
export const fadeOnly: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: dur.fast } },
};

export const container = (s = stagger, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: s, delayChildren } },
});
