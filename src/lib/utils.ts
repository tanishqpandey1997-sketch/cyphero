import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// Teach tailwind-merge about the token type scale and colours, otherwise it
// treats `text-body` (size) and `text-ink` (colour) as the same group and
// drops one of them.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: ["caption", "body", "subheading", "heading", "heading-lg", "display"] }],
      "text-color": [{ text: ["fg", "fg-2", "fg-3", "ink", "whiteout", "haze", "void", "signal", "twilight", "live", "live-deep"] }],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
