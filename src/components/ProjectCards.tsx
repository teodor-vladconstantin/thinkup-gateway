import { PROJECTS } from "@/lib/impact";

export default function ProjectCards() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {PROJECTS.map((project) => (
        <article key={project.title} className="flex flex-col rounded-xl border border-slate-200 bg-white p-8">
          <h3 className="text-xl font-bold text-slate-900">{project.title}</h3>
          <p className="mt-3 flex-1 leading-relaxed text-slate-600">{project.text}</p>
          <p className="mt-6 border-t border-slate-100 pt-4 text-sm font-semibold text-purple-700">
            {project.participants} participanți
          </p>
        </article>
      ))}
    </div>
  );
}
