import { useEffect, type ReactNode } from "react";
import { setSeo } from "@/lib/seo";
import Beam from "@/components/Beam";
import Words from "@/components/Words";

export default function PageHeader({ title, children }: { title: ReactNode; children?: ReactNode }) {
  const seoTitle = typeof title === "string" ? title : undefined;
  const seoDesc = typeof children === "string" ? children : undefined;
  useEffect(() => setSeo(seoTitle, seoDesc), [seoTitle, seoDesc]);
  return (
    <header className="relative overflow-hidden bg-brand-plum pb-16 pt-36 text-white md:pb-20">
      <div aria-hidden className="wave-drift absolute inset-0 bg-[url('/waves.svg')] bg-cover" />
      <div className="beam-in relative">
        <Beam>
          <h1 className="text-balance text-3xl font-bold leading-[1.15] text-brand-plum md:text-6xl">
            {typeof title === "string" ? <Words text={title} delay={0.4} /> : title}
          </h1>
        </Beam>
      </div>
      {children && <div style={{ animationDelay: "1.1s" }} className="rise-in relative mx-auto mt-12 max-w-6xl px-6 text-lg leading-relaxed">{children}</div>}
    </header>
  );
}
