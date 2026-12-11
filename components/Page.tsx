"use client";

import { ReactNode, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Shrinks `inner`'s base font size (17px down to 9px) until it fits inside
 * `outer`. Self-contained on purpose: it is also serialised into an inline
 * script (see FIT_SCRIPT) that runs before first paint, so a reload never
 * flashes the page at the wrong size while React is still loading.
 */
function fitContent(outer: HTMLElement, inner: HTMLElement) {
  const MAX = 17; // px, the normal body size
  const MIN = 9;
  const fits = (px: number) => {
    inner.style.fontSize = px + "px";
    return inner.offsetHeight <= outer.clientHeight;
  };
  if (fits(MAX)) return;
  let lo = MIN;
  let hi = MAX;
  while (hi - lo > 0.25) {
    const mid = (lo + hi) / 2;
    if (fits(mid)) lo = mid;
    else hi = mid;
  }
  fits(lo);
}

// Runs during HTML parsing, right after the content: measure and fit now,
// then again on resize and whenever a web font finishes loading (text
// metrics change), until React takes over.
// `fonts.ready` alone can resolve before Google Sans has even started loading.
const FIT_SCRIPT = `(function(){var s=document.currentScript,o=s.parentElement,i=s.previousElementSibling,f=${fitContent.toString()},r=function(){if(o.isConnected)f(o,i)};r();addEventListener("resize",r);var d=document.fonts;if(d){d.ready.then(r);d.addEventListener("loadingdone",r)}})()`;

/**
 * Page frame shared by every route, so the header never remounts.
 *
 * The header is laid out identically on every route (fixed px sizes, top
 * aligned) so it never shifts when navigating. On the home route the frame is
 * locked to the viewport height and the base font size of the content below
 * the header is shrunk until it fits, so the page never scrolls. Everything
 * inside the home page is sized in `em`, so it scales together.
 */
export default function Page({
  header,
  children,
}: {
  header: ReactNode;
  children: ReactNode;
}) {
  const fit = usePathname() === "/";
  const area = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const outer = area.current!;
    const inner = content.current!;
    if (!fit) {
      inner.style.fontSize = "";
      return;
    }

    const run = () => fitContent(outer, inner);

    run();
    const ro = new ResizeObserver(run);
    ro.observe(outer);
    const fonts = document.fonts;
    fonts?.ready.then(run);
    fonts?.addEventListener("loadingdone", run);
    return () => {
      ro.disconnect();
      fonts?.removeEventListener("loadingdone", run);
    };
  }, [fit]);

  return (
    <div
      className={
        fit ? "fit-screen h-dvh overflow-hidden flex flex-col" : undefined
      }
    >
      <header className="mx-auto w-full max-w-[40rem] shrink-0 px-6 pt-12 sm:pt-16">
        {header}
      </header>
      <div ref={area} className={fit ? "flex-1 min-h-0" : undefined}>
        <div
          ref={content}
          className="mx-auto w-full max-w-[40rem] px-6 pb-[2em] sm:pb-[3em]"
          style={{ fontSize: fit ? "clamp(12px, 2.4dvh, 17px)" : undefined }}
          // The inline script below may already have set the font size.
          suppressHydrationWarning
        >
          {children}
        </div>
        {fit && (
          <script
            dangerouslySetInnerHTML={{ __html: FIT_SCRIPT }}
            suppressHydrationWarning
          />
        )}
      </div>
    </div>
  );
}
