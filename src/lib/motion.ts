import type { Variants } from 'framer-motion';

export const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const ARC_EASE: [number, number, number, number] = [0.37, 0, 0.22, 1];

export const CAROUSEL_SPRING_CONFIG = {
  stiffness: 112,
  damping: 25,
  mass: 0.56,
  restDelta: 0.0005,
} as const;

export const CARD_SPRING_TRANSITION = {
  type: 'spring',
  stiffness: 280,
  damping: 30,
  mass: 0.65,
} as const;

export const PANEL_TRANSITION = {
  duration: 0.26,
  ease: ARC_EASE,
} as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.12,
} as const;

export const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.58,
      delay,
      ease: CINEMATIC_EASE,
    },
  }),
};

export const maskedLineVariant: Variants = {
  hidden: { y: '105%', opacity: 0 },
  visible: (delay = 0) => ({
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.7,
      delay,
      ease: CINEMATIC_EASE,
    },
  }),
};

export const staggerParent: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.04,
    },
  },
};
