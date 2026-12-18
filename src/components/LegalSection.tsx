import type { ReactNode } from "react";

export default function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-brand-plum/25 py-10">
      <h2 className="mb-4 text-2xl font-semibold text-brand-plum">{title}</h2>
      <div className="space-y-4 text-lg leading-relaxed [&_a]:text-brand-mauve [&_a]:underline [&_a:hover]:text-brand-plum [&_ul]:ml-4 [&_ul]:list-inside [&_ul]:list-disc [&_ul]:space-y-2">
        {children}
      </div>
    </section>
  );
}
