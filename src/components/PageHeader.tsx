import type { ReactNode } from "react";
import Beam from "@/components/Beam";

export default function PageHeader({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <header className="overflow-hidden bg-brand-plum bg-[url('/waves.svg')] bg-cover pb-16 pt-36 text-white md:pb-20">
      <Beam>
        <h1 className="text-balance text-3xl font-bold leading-[1.15] text-brand-plum md:text-6xl">{title}</h1>
      </Beam>
      {children && <div className="mx-auto mt-12 max-w-6xl px-6 text-lg leading-relaxed">{children}</div>}
    </header>
  );
}
