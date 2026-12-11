"use client";

import { Moon, Sun } from "lucide-react";

/**
 * Flips the `dark` class on <html> and remembers the choice.
 * Both icons are rendered and swapped with CSS, so the server markup
 * matches whatever theme the pre-paint script in layout.tsx applied.
 */
export default function ThemeToggle() {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      className="shrink-0 rounded-full p-[0.35em] -m-[0.35em] text-muted hover:text-ink transition-colors"
    >
      <Moon className="block dark:hidden" style={{ width: "1.15em", height: "1.15em" }} />
      <Sun className="hidden dark:block" style={{ width: "1.15em", height: "1.15em" }} />
    </button>
  );
}
