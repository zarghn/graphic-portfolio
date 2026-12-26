export const STUDIO_EASE = [0.22, 1, 0.36, 1] as const;

export const drawerSpring = {
  type: "spring" as const,
  stiffness: 340,
  damping: 34,
  mass: 0.9,
};

export const modalFade = {
  initial: { opacity: 0, y: 14, scale: 0.985 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: 10, scale: 0.985 },
  transition: { duration: 0.28, ease: STUDIO_EASE },
};
