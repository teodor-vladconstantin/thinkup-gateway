import { PROJECTS } from "@/lib/impact";
import { useInView } from "@/lib/motion";
import CountUp from "@/components/CountUp";

function Participants({ text }: { text: string }) {
  const [ref, seen] = useInView<HTMLSpanElement>(0.6);
  const n = Number(text.match(/\d+/)?.[0]);
  return (
    <span ref={ref} className="block font-heading text-3xl font-bold tabular-nums">
      {Number.isNaN(n) ? text : <>{text.startsWith("aprox") ? "~" : ""}<CountUp to={n} run={seen} ms={2000} /></>}
    </span>
  );
}

export default function ProjectCards() {
  return (
    <ul className="border-t border-brand-plum/25">
      {PROJECTS.map((project) => (
        <li key={project.title} className="grid gap-x-10 gap-y-3 border-b border-brand-plum/25 py-8 md:grid-cols-[1fr_1.4fr_10rem]">
          <h3 className="text-2xl font-semibold leading-snug">{project.title}</h3>
          <p className="leading-relaxed text-brand-ink/80">{project.text}</p>
          <p className="md:text-right">
            <Participants text={project.participants} />
            participanți
          </p>
        </li>
      ))}
    </ul>
  );
}
