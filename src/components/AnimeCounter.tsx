"use client";

import { useEffect, useRef } from "react";
import { animate } from "animejs";

interface AnimeCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}

export function AnimeCounter({
  value,
  prefix = "",
  suffix = "",
  duration = 2000,
  className = "",
}: AnimeCounterProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          const obj = { count: 0 };
          try {
            animate(obj, {
              count: value,
              ease: "outExpo",
              duration: duration,
              onUpdate: () => {
                if (el) {
                  const formatted = value % 1 === 0 
                    ? Math.round(obj.count).toLocaleString()
                    : obj.count.toFixed(1);
                  el.innerText = `${prefix}${formatted}${suffix}`;
                }
              },
            });
          } catch {
            // fallback
            if (el) {
              const formatted = value % 1 === 0 
                ? Math.round(value).toLocaleString()
                : value.toFixed(1);
              el.innerText = `${prefix}${formatted}${suffix}`;
            }
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, prefix, suffix, duration]);

  return (
    <span ref={spanRef} className={className}>
      {prefix}0{suffix}
    </span>
  );
}
