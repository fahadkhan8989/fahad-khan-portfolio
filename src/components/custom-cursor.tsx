"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isTouchDevice] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(pointer: coarse)").matches;
  });

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { damping: 35, stiffness: 350, mass: 0.2 });
  const springY = useSpring(y, { damping: 35, stiffness: 350, mass: 0.2 });

  useEffect(() => {
    const moveCursor = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setIsVisible(true);

      const target = event.target as HTMLElement | null;
      const hoveringInteractive = Boolean(
        target?.closest("a, button, input, textarea, select, [data-cursor-hover='true']"),
      );
      setIsHovering(hoveringInteractive);
    };

    const hideCursor = () => setIsVisible(false);

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseleave", hideCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseleave", hideCursor);
    };
  }, [x, y]);

  if (isTouchDevice) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[100] h-3 w-3 rounded-full bg-indigo-400 shadow-[0_0_16px_rgba(129,140,248,0.45)]"
        style={{ x: springX, y: springY, translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: isHovering ? 2.6 : 1, opacity: isVisible ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 280, damping: 22 }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[99] h-9 w-9 rounded-full border border-indigo-300/60 bg-indigo-400/6 shadow-[0_0_28px_rgba(99,102,241,0.22)]"
        style={{ x: springX, y: springY, translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: isHovering ? 1.4 : 1, opacity: isVisible ? 1 : 0.65 }}
        transition={{ type: "spring", stiffness: 160, damping: 18 }}
      />
    </>
  );
}
