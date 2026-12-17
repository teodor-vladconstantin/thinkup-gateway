import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import Beam from "@/components/Beam";
import ImpactStats from "@/components/ImpactStats";
import ProjectCards from "@/components/ProjectCards";
import { supabase } from "@/integrations/supabase/client";

const STEPS = [
  { title: "Challenge cu temă", text: "În fiecare an stabilim challenge-uri cu o temă centrală." },
  { title: "Proiecte în licee", text: "Fiecare elev ambasador face un proiect în liceul lui, împreună cu profesorii ambasadori." },
  { title: "Feedback și note", text: "Proiectele primesc feedback și note pentru inovație, impact și eficiență." },
];

export default function Index() {
  const { data: partners } = useQuery({
    queryKey: ["partners-home"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("partners")
        .select("id, name, logo_url")
        .eq("visible", true)
        .order("order_index", { ascending: true });
      if (error) throw error;
      return data ?? [];
    },
  });

  return (
    <div className="bg-white text-brand-ink">
      <section className="overflow-hidden bg-brand-plum bg-[url('/waves.svg')] bg-cover pb-16 pt-36 text-white md:pb-24 md:pt-44">
        <Beam>
          <h1 className="text-balance text-4xl font-bold leading-[1.15] text-brand-plum md:text-6xl">
            Elevii au idei. Noi îi ajutăm să le ducă la capăt.
          </h1>
        </Beam>
        <div className="mx-auto mt-16 flex max-w-6xl flex-col gap-8 px-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xl text-lg leading-relaxed">
            ThinkUp Academy sprijină liceeni să conceapă și să conducă proiecte de educație non-formală în școlile și
            comunitățile lor.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/join-us" className="bg-white px-7 py-3 font-semibold text-brand-plum hover:bg-brand-mist">Înscrie-te</Link>
            <Link to="/partners" className="border-2 border-white px-7 py-3 font-semibold hover:bg-white hover:text-brand-plum">Devino partener</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 text-brand-plum md:grid md:grid-cols-[1fr_1.3fr] md:gap-16 md:py-28">
        <div className="mb-10 md:mb-0">
          <h2 className="text-3xl font-bold md:text-5xl">Ce au făcut ambasadorii până acum</h2>
          <Link to="/impact" className="mt-6 inline-block font-semibold underline underline-offset-4">Cum calculăm cifrele</Link>
        </div>
        <ImpactStats />
      </section>

      <section className="bg-brand-lilac py-20 text-brand-ink md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-12 text-3xl font-bold md:text-5xl">Un an în ThinkUp</h2>
          <ol className="grid gap-10 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <li key={step.title} className="border-t-[10px] border-brand-plum pt-5">
                <h3 className="text-2xl font-semibold">{i + 1}. {step.title}</h3>
                <p className="mt-3 text-lg leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <h2 className="mb-10 text-3xl font-bold text-brand-plum md:text-5xl">Trei proiecte din licee</h2>
        <ProjectCards />
      </section>

      {!!partners?.length && (
        <section className="bg-brand-mist py-16">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-2xl font-semibold text-brand-plum">Lucrăm alături de</h2>
            <ul className="mt-8 flex flex-wrap items-center gap-x-14 gap-y-8">
              {partners.map((partner) => (
                <li key={partner.id}>
                  {partner.logo_url ? (
                    <img src={partner.logo_url} alt={partner.name} className="h-16 w-auto object-contain mix-blend-multiply" />
                  ) : (
                    <span className="font-semibold">{partner.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="bg-brand-plum bg-[url('/waves.svg')] bg-cover py-20 text-white md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="max-w-3xl text-3xl font-bold md:text-5xl">Vrei să susții următorul challenge?</h2>
          <Link to="/contact?tip=sponsorship" className="mt-8 inline-block bg-brand-lilac px-7 py-3 font-semibold text-brand-ink hover:bg-white">
            Vorbește cu noi
          </Link>
        </div>
      </section>
    </div>
  );
}
