import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges Tailwind class names conditionally.
 * Combines clsx (conditional logic) with tailwind-merge (de-duplication).
 *
 * @param {...any} inputs - Class names or conditional class expressions
 * @returns {string} Merged class string
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
