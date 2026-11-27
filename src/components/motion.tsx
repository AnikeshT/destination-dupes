"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform, type MotionValue } from "motion/react";
import { useIntroDone } from "./Providers";

export const ease = [0.22, 1, 0.36, 1] as const;
export const easeInOut = [0.76, 0, 0.24, 1] as const;

const tags = { span: motion.span, h1: motion.h1, h2: motion.h2, h3: motion.h3, p: motion.p, div: motion.div };

/**
 * Masked word-by-word rise. Plays when scrolled into view.
 */
export function SplitText({
  text,
  className,
  delay = 0,
  stagger = 0.05,
  as: Tag = "h2",
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: "span" | "h1" | "h2" | "h3" | "p";
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const introDone = useIntroDone();
  const show = inView && introDone;
  const MotionTag = tags[Tag];

  const words = text.split(" ");

  return (
    <MotionTag ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: "115%" }}
            animate={show ? { y: "0%" } : undefined}
            transition={{ duration: 1.05, ease, delay: delay + i * stagger }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

/** Fade-up with spring/ease for supporting copy and cards. */
export function FadeIn({
  children,
  className,
  delay = 0,
  y = 30,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px" });
  const introDone = useIntroDone();
  const show = inView && introDone;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={show ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.95, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Image that unveils with a clip-path wipe and gentle parallax zoom. */
export function RevealImage({
  children,
  className,
  parallax = 8,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  parallax?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const introDone = useIntroDone();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${parallax}%`, `${parallax}%`]);

  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden ${className || ""}`}
      style={{ position: "relative" }}
      initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
      animate={inView && introDone ? { clipPath: "inset(0% 0% 0% 0%)" } : undefined}
      transition={{ duration: 1.35, ease: easeInOut, delay }}
    >
      <motion.div
        style={{ y, position: "relative" }}
        className="size-full"
        initial={{ scale: 1.25 }}
        animate={inView && introDone ? { scale: 1 } : undefined}
        transition={{ duration: 1.6, ease, delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/** Paragraph whose words brighten one by one as it scrolls through the viewport. */
export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");

  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  );
}

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <>
      <motion.span style={{ opacity }}>{children}</motion.span>{" "}
    </>
  );
}
