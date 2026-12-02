"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

// One typographic element that cycles through roles: a single role at a time,
// a vertical slide/fade between them, and a container that never changes size
// (every role shares the same grid cell, so the widest one defines the width).
//
// It keeps cycling with reduced motion, but without the movement: the role
// swaps instantly instead of sliding. It stops when the tab is in the
// background and while the reader is hovering it.
export function RotatingText({
  roles,
  intervalMs = 1500,
  className,
}: {
  roles: string[];
  intervalMs?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    onVisibility();
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (roles.length < 2 || hidden || hovered) return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % roles.length),
      intervalMs,
    );
    return () => clearInterval(timer);
  }, [roles.length, intervalMs, hidden, hovered]);

  if (roles.length === 0) return null;

  return (
    <span
      className={`inline-grid align-baseline ${className ?? ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {roles.map((role, i) => (
        <motion.span
          key={role}
          className="col-start-1 row-start-1 whitespace-nowrap"
          style={{ gridArea: "1 / 1" }}
          initial={false}
          animate={{
            opacity: i === index ? 1 : 0,
            y: i === index ? 0 : i > index ? -8 : 8,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.32,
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
