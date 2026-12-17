import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";
import Beam from "@/components/Beam";
import type { Tables } from "@/integrations/supabase/types";

const GRID = "grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3";

// Member photos come from very different sources; one plum tint makes them a set.
function Member({ m, exec }: { m: Tables<"members">; exec?: boolean }) {
  return (
    <figure className="group">
      <div className="relative aspect-[4/5] overflow-hidden bg-brand-lilac">
        {m.photo_url && (
          <img
            src={m.photo_url}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover brightness-125 grayscale transition group-hover:grayscale-0"
          />
        )}
        <div className="absolute inset-0 bg-brand-lilac opacity-60 mix-blend-multiply transition-opacity group-hover:opacity-0" />
      </div>
      <figcaption className="mt-3">
        <p className="font-heading text-lg font-semibold leading-snug text-brand-plum">{m.full_name}</p>
        <p className="mt-1 text-sm text-brand-ink/70">{exec ? m.exec_role ?? m.role : m.role}</p>
      </figcaption>
    </figure>
  );
}

export default function Departments() {
  const { data: departments, isLoading: isDepartmentsLoading } = useQuery({
    queryKey: ["departments"],
    queryFn: async () => {
      const { data } = await supabase
        .from("departments")
        .select("*")
        .order("order_index");
      return data ?? [];
    },
  });

  const { data: members, isLoading: isMembersLoading } = useQuery({
    queryKey: ["members-public"],
    queryFn: async () => {
      const { data } = await supabase
        .from("members")
        .select("*")
        .eq("visible", true)
        .order("order_index");
      return data ?? [];
    },
  });

  const isLoading = isDepartmentsLoading || isMembersLoading;

  // VPs (exec_role set) show in Executive Board too, besides their own department.
  const isExec = (name: string) => name === "Executive Board";
  const grouped = departments?.map((dept) => ({
    ...dept,
    members: (
      members?.filter(
        (m) =>
          !m.is_alumni &&
          (m.department === dept.name || (isExec(dept.name) && m.exec_role)),
      ) ?? []
    ).sort((a, b) =>
      isExec(dept.name)
        ? (a.exec_order ?? 999) - (b.exec_order ?? 999)
        : Number(/director/i.test(b.role)) - Number(/director/i.test(a.role)),
    ),
    alumni:
      members?.filter((m) => m.department === dept.name && m.is_alumni) ?? [],
  }));

  return (
    <div className="bg-white">
      <header className="overflow-hidden bg-brand-plum bg-[url('/waves.svg')] bg-cover pb-20 pt-36 md:pb-28">
        <Beam>
          <h1 className="text-4xl font-bold text-brand-plum md:text-7xl">Oamenii ThinkUp</h1>
        </Beam>
      </header>

      <div className="mx-auto max-w-6xl px-6">
        {isLoading && <Skeleton className="my-20 h-96" />}
        {grouped?.map((dept) => (
          <section key={dept.id} className="grid gap-10 border-b border-brand-plum/25 py-16 md:grid-cols-[14rem_1fr] md:py-24">
            <h2 className="self-start text-3xl font-bold text-brand-plum md:sticky md:top-32">{dept.name}</h2>
            <div>
              {dept.members.length > 0 ? (
                <div className={GRID}>
                  {dept.members.map((m) => (
                    <Member key={m.id} m={m} exec={isExec(dept.name)} />
                  ))}
                </div>
              ) : (
                <p className="text-brand-ink/70">Încă nu există membri în acest departament.</p>
              )}

              {dept.alumni.length > 0 && (
                <div className="mt-14">
                  <h3 className="mb-4 text-xl font-semibold text-brand-plum">Alumni</h3>
                  <ul className="grid gap-x-10 md:grid-cols-2">
                    {dept.alumni.map((m) => (
                      <li key={m.id} className="flex justify-between gap-4 border-b border-brand-plum/15 py-2 text-brand-ink">
                        <span>{m.full_name}</span>
                        <span className="text-brand-ink/60">{m.role}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
