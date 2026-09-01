"use client";

import * as React from "react";
import { animate, useInView } from "framer-motion";

import { formatNumber, formatPercent } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";

/** Big confident numbers: count up once, on mount or when scrolled into view. */
export function CountUp({
  value,
  format = "count",
  duration = 1.1,
  className,
}: {
  value: number;
  format?: "count" | "percent";
  duration?: number;
  className?: string;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = usePrefersReducedMotion();
  const render = React.useCallback(
    (n: number) => (format === "percent" ? formatPercent(n) : formatNumber(n)),
    [format],
  );
  const [display, setDisplay] = React.useState(() => render(reduced ? value : 0));

  React.useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setDisplay(render(value));
      return;
    }
    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(render(latest)),
    });
    return () => controls.stop();
  }, [inView, value, duration, reduced, render]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
