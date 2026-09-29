export const MOTION_QUERY = "(prefers-reduced-motion: reduce)";
export const confettiColors = ["var(--fuchsia)", "var(--violet)", "var(--cyan)", "var(--lime)", "var(--orange)", "var(--coral)"];
export const prefersReducedMotion = () => typeof window !== "undefined" && window.matchMedia(MOTION_QUERY).matches;
