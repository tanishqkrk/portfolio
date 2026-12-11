import { ReactNode } from "react";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  { name: "GitHub", href: "https://github.com/tanishqkrk/" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/tanishqkrk/" },
  { name: "Twitter", href: "https://twitter.com/tanishqkrk" },
  { name: "Instagram", href: "https://instagram.com/tanishqkrkaushal/" },
];

/** Divider + small print at the bottom of every page. */
export default function Footer({ children }: { children?: ReactNode }) {
  return (
    <footer className="mt-[2.25em] border-t border-line pt-[1.25em] text-[0.875em] text-muted space-y-[0.75em]">
      {children}
      <div className="flex items-center justify-between gap-[1em]">
        <nav className="flex flex-wrap gap-x-[1em] gap-y-[0.25em]">
          {LINKS.map((l) => (
            <a
              key={l.name}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="hover:text-ink transition-colors"
            >
              {l.name}
            </a>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </footer>
  );
}
