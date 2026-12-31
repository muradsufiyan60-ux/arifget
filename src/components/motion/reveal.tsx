"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  /** Above-the-fold hero content: stays visible on SSR and glides up smoothly via CSS */
  immediate?: boolean;
}

/**
 * Progressive-enhancement scroll reveal.
 * - SSR HTML always renders at opacity: 1 (zero blank-screen risk, fast LCP).
 * - Above-the-fold `immediate` elements glide smoothly with a CSS keyframe.
 * - Below-the-fold elements fade & slide gently when entering the viewport,
 *   while anything already at or above the fold stays immediately visible.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 18,
  immediate = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [hiddenForReveal, setHiddenForReveal] = useState(false);

  useEffect(() => {
    if (immediate) return;
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const rect = node.getBoundingClientRect();
    // Only prime elements genuinely below the fold so nothing visible ever flashes.
    if (rect.top < window.innerHeight * 0.96) {
      return;
    }

    setHiddenForReveal(true);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setHiddenForReveal(false);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(node);

    // Safety fallback so rapid programmatic jumps can never leave content hidden
    const onScroll = () => {
      const r = node.getBoundingClientRect();
      if (r.top < window.innerHeight + 80) {
        setHiddenForReveal(false);
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [immediate]);

  if (immediate) {
    return (
      <div
        className={`hero-entrance ${className}`}
        style={
          delay > 0
            ? { animationDelay: `${Math.round(delay * 1000)}ms` }
            : undefined
        }
      >
        {children}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: hiddenForReveal ? 0 : 1,
        transform: hiddenForReveal ? `translate3d(0, ${y}px, 0)` : "translate3d(0, 0, 0)",
        transition: `opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform 0.55s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`,
        willChange: hiddenForReveal ? "opacity, transform" : "auto",
      }}
    >
      {children}
    </div>
  );
}
