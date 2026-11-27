"use client";

import { createContext, useContext } from "react";
import { MotionConfig } from "motion/react";
import { ReactLenis } from "lenis/react";

const IntroContext = createContext(true);
export const useIntroDone = () => useContext(IntroContext);

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.08,
        wheelMultiplier: 0.95,
        anchors: { offset: -80 },
        stopInertiaOnNavigate: true,
      }}
    >
      <MotionConfig reducedMotion="user">
        {children}
      </MotionConfig>
    </ReactLenis>
  );
}
