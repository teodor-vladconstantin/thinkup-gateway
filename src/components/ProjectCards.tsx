import { PROJECTS } from "@/lib/impact";

export default function ProjectCards() {
  return (
    <ul className="border-t border-brand-plum/25">
      {PROJECTS.map((project) => (
        <li key={project.title} className="grid gap-x-10 gap-y-3 border-b border-brand-plum/25 py-8 md:grid-cols-[1fr_1.4fr_10rem]">
          <h3 className="text-2xl font-semibold leading-snug">{project.title}</h3>
          <p className="leading-relaxed text-brand-ink/80">{project.text}</p>
          <p className="md:text-right">
            <span className="block font-heading text-3xl font-bold">{project.participants.replace("aprox. ", "~")}</span>
            participanți
          </p>
        </li>
      ))}
    </ul>
  );
}
