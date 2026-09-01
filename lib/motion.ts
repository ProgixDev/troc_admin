import type { Transition } from "framer-motion";

/** Spring used by every panel / pill / toast entrance. Transform + opacity only. */
export const spring: Transition = { type: "spring", stiffness: 420, damping: 38, mass: 0.9 };

/** Shared easing curve for tweened fades and slides. */
export const ease = [0.22, 1, 0.36, 1] as const;
