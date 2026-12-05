"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

interface SiteChromeProps {
  header: React.ReactNode;
  footer: React.ReactNode;
  mobileBar: React.ReactNode;
  children: React.ReactNode;
}

/**
 * Fades each page section (and the footer) up as it scrolls into view.
 * Uses the Web Animations API, so no classes are added to React's markup
 * and content stays visible if JavaScript does not run.
 */
function useScrollReveal(pathname: string | null, enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const main = document.getElementById("main");
    const root = main?.parentElement;
    if (!main || !root) return;

    const seen = new WeakSet<Element>();
    const pending = new Map<Element, Animation>();

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          pending.get(entry.target)?.play();
          pending.delete(entry.target);
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -60px 0px" },
    );

    const scan = () => {
      const targets = [
        ...Array.from(main.children),
        ...Array.from(root.querySelectorAll(":scope > footer")),
      ];

      targets.forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        // Leave anything already on screen alone, to avoid a flash.
        if (el.getBoundingClientRect().top < window.innerHeight) return;

        const animation = el.animate(
          [
            { opacity: 0, transform: "translate3d(0, 40px, 0)" },
            { opacity: 1, transform: "translate3d(0, 0, 0)" },
          ],
          { duration: 700, easing: "ease-out", fill: "backwards" },
        );
        animation.pause(); // hold the hidden first frame until visible
        pending.set(el, animation);
        io.observe(el);
      });
    };

    scan();

    // Catch sections that stream in after the first render.
    const mo = new MutationObserver(scan);
    mo.observe(main, { childList: true });
    mo.observe(root, { childList: true });

    return () => {
      mo.disconnect();
      io.disconnect();
      pending.forEach((animation) => animation.cancel());
    };
  }, [pathname, enabled]);
}

export function SiteChrome({
  header,
  footer,
  mobileBar,
  children,
}: SiteChromeProps) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin") ?? false;

  useScrollReveal(pathname, !isAdmin);

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      {header}
      <main id="main" className="site-main" tabIndex={-1}>
        {children}
      </main>
      {footer}
      {mobileBar}
    </>
  );
}
