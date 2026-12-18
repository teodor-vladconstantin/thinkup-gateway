import type { ReactNode } from "react";
import { useInView } from "@/lib/motion";

/** Wipes its child in from the bottom edge, like a shutter lifting. */
export default function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const [ref, seen] = useInView<HTMLDivElement>(0.15);
  return (
    <div ref={ref}>
      <div
        style={{
          clipPath: seen ? "inset(0 0 0 0)" : "inset(100% 0 0 0)",
          transition: `clip-path 0.9s cubic-bezier(.2,.7,.2,1) ${delay}s`,
        }}
      >
        {children}
      </div>
    </div>
  );
}

