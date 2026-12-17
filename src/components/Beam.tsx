import type { ReactNode } from "react";

/** The slanted headline band from ThinkUp's social graphics. */
export default function Beam({ children }: { children: ReactNode }) {
  return (
    <div className="relative -mx-6 -rotate-3 border-y-[14px] border-brand-mauve bg-brand-lilac py-6 md:border-y-[22px] md:py-10">
      <div className="mx-auto max-w-6xl px-12">{children}</div>
    </div>
  );
}
