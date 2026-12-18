import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

export default function CountUp({ to, run, ms = 1600 }: { to: number; run: boolean; ms?: number }) {
  const [n, setN] = useState(prefersReducedMotion() ? to : 0);
  const cur = useRef(n);
  useEffect(() => {
    if (prefersReducedMotion()) return setN(to);
    const from = cur.current, target = run ? to : 0, t0 = performance.now();
    let id = requestAnimationFrame(function tick(t) {
      const k = Math.min(1, (t - t0) / ms);
      cur.current = Math.round(from + (target - from) * (1 - Math.pow(1 - k, 3)));
      setN(cur.current);
      if (k < 1) id = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(id);
  }, [run, to, ms]);
  return <>{n}</>;
}
