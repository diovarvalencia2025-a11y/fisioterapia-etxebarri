"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { NAV_LINKS } from "@/data/site-content";
import { cn } from "@/lib/utils";

interface NavLinksBarProps {
  className?: string;
}

export function NavLinksBar({ className }: NavLinksBarProps) {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const activeHref =
    NAV_LINKS.find((l) =>
      l.href === "/" ? pathname === "/" : pathname.startsWith(l.href)
    )?.href ?? "/";

  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [indicator, setIndicator] = useState<{
    left: number;
    width: number;
    ready: boolean;
  }>({ left: 0, width: 0, ready: false });

  const targetHref = hoveredHref ?? activeHref;

  const measureIndicator = useCallback((href: string) => {
    const navEl = navRef.current;
    const itemEl = itemRefs.current[href];
    if (!navEl || !itemEl) return;
    const navRect = navEl.getBoundingClientRect();
    const itemRect = itemEl.getBoundingClientRect();
    setIndicator({
      left: itemRect.left - navRect.left,
      width: itemRect.width,
      ready: true,
    });
  }, []);

  useLayoutEffect(() => {
    measureIndicator(targetHref);
  }, [targetHref, measureIndicator]);

  useEffect(() => {
    const onResize = () => measureIndicator(targetHref);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [targetHref, measureIndicator]);

  return (
    <nav
      ref={navRef}
      aria-label="Navegación principal"
      onMouseLeave={() => setHoveredHref(null)}
      className={cn(
        "relative hidden items-center gap-8 md:flex lg:gap-10",
        className
      )}
    >
      {NAV_LINKS.map((link) => {
        const isActive = link.href === activeHref;
        const isHovered = link.href === hoveredHref;
        const isOtherHovered = hoveredHref !== null && !isHovered;

        return (
          <Link
            key={link.href}
            href={link.href}
            ref={(el) => {
              itemRefs.current[link.href] = el;
            }}
            onMouseEnter={() => setHoveredHref(link.href)}
            onFocus={() => setHoveredHref(link.href)}
            onBlur={() => setHoveredHref(null)}
            className={cn(
              "nav-spring-link relative inline-block origin-center py-2 text-[15.5px] font-semibold select-none",
              isHovered
                ? "-translate-y-[5px] scale-[1.12] text-[#4f7d0b]"
                : isActive
                  ? isOtherHovered
                    ? "translate-y-0 scale-100 text-[#161d18]/65"
                    : "translate-y-0 scale-100 text-[#161d18]"
                  : isOtherHovered
                    ? "translate-y-0 scale-[0.98] text-[#505b53]/55"
                    : "translate-y-0 scale-100 text-[#505b53]"
            )}
          >
            {link.label}
          </Link>
        );
      })}

      {/* Smooth sliding brand-green underline indicator */}
      <span
        aria-hidden="true"
        style={{
          transform: `translate3d(${indicator.left}px, 0, 0)`,
          width: `${indicator.width}px`,
        }}
        className={cn(
          "nav-spring-indicator pointer-events-none absolute bottom-0 left-0 h-[3px] rounded-full bg-[#6ea815]",
          indicator.ready ? "opacity-100" : "opacity-0",
          hoveredHref && "shadow-[0_4px_12px_rgba(110,168,21,0.45)]"
        )}
      />
    </nav>
  );
}
