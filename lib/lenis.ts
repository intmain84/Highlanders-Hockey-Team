import type Lenis from "lenis";

// Keeps the Lenis instance, so other components can scroll the page.
let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function getLenis() {
  return instance;
}
