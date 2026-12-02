"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

// One typographic element that cycles through roles: a single role at a time,
// a vertical slide/fade between them, and a container that never changes size
// (every role shares the same grid cell, so the widest one defines the width).
// It stops when the tab is in the background and never animates when the
// reader asked for reduced motion.
export function RotatingText({
  roles,
  intervalMs = 2500,
  className,
}: {
  roles: string[];
  intervalMs?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion || roles.length < 2) return;

    let timer: ReturnType<typeof setInterval> | undefined;
    const stop = () => {
      if (timer) {
        clearInterval(timer);
        timer = undefined;
      }
    };
    const start = () => {
      stop();
      timer = setInterval(
        () => setIndex((i) => (i + 1) % roles.length),
        intervalMs,
      );
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    if (!document.hidden) start();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [roles.length, intervalMs, reduceMotion]);

  if (roles.length === 0) return null;

  return (
    <span className={`inline-grid align-baseline ${className ?? ""}`}>
      {roles.map((role, i) => (
        <motion.span
          key={role}
          className="col-start-1 row-start-1"
          style={{ gridArea: "1 / 1" }}
          initial={false}
          animate={{
            opacity: i === index ? 1 : 0,
            y: i === index ? 0 : i > index ? -10 : 10,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.45,
            ease: [0.16, 1, 0.3, 1],
          }}
          aria-hidden={i !== index}
        >
          {role}
        </motion.span>
      ))}
    </span>
  );
}

export default RotatingText;
