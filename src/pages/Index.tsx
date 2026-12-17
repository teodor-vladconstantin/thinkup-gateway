import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ImpactStats from "@/components/ImpactStats";
import ProjectCards from "@/components/ProjectCards";
import { supabase } from "@/integrations/supabase/client";

const PILLARS = [
  { title: "Creează", text: "Ideile capătă direcție și scop. Prin gândire ghidată, conceptele brute devin inițiative originale." },
  { title: "Implementează", text: "Cu structură, strategie și sprijin constant, fiecare concept devine un proiect cu schimbări vizibile în comunitate." },
  { title: "Exprimă", text: "Fiecare proiect devine o poveste spusă cu încredere, care inspiră și rămâne după eveniment." },
];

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
    <div className="bg-[#1a0b2e]">
      <section className="container mx-auto px-4 pb-16 pt-32 md:px-6 md:pt-40">
        <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl">
          Elevii au idei. Noi îi ajutăm să <span className="font-serif italic text-purple-300">le ducă la capăt.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-purple-100/80">
          ThinkUp Academy sprijină liceeni să conceapă și să conducă proiecte de educație non-formală în școlile și
          comunitățile lor.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button asChild size="lg" className="bg-white font-semibold text-[#1a0b2e] hover:bg-purple-50">
            <Link to="/join-us">
              Înscrie-te <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white">
            <Link to="/partners">Devino partener</Link>
          </Button>
        </div>
      </section>

      <section className="container mx-auto px-4 pb-20 md:px-6" aria-label="ThinkUp în cifre">
        <ImpactStats />
        <p className="mt-4 text-right">
          <Link to="/impact" className="text-sm text-purple-300 underline-offset-4 hover:underline">
            Cum calculăm cifrele
          </Link>
        </p>
      </section>

      <section className="bg-white py-20">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">Cum lucrăm</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {PILLARS.map((pillar) => (
              <div key={pillar.title} className="border-t-2 border-purple-600 pt-6">
                <h3 className="font-serif text-2xl italic text-slate-900">{pillar.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{pillar.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20 md:px-6">
        <h2 className="text-3xl font-bold text-white md:text-4xl">Programul anual</h2>
        <ol className="mt-10 grid gap-10 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step.title} className="border-t border-white/20 pt-6">
              <span className="font-heading text-sm font-bold text-purple-300">0{i + 1}</span>
              <h3 className="mt-2 text-xl font-bold text-white">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-purple-100/70">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="mb-10 text-3xl font-bold text-slate-900 md:text-4xl">Proiecte ale ambasadorilor</h2>
          <ProjectCards />
        </div>
      </section>

      {!!partners?.length && (
        <section className="bg-white py-16">
          <div className="container mx-auto px-4 text-center md:px-6">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-slate-500">Partenerii noștri</h2>
            <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
              {partners.map((partner) => (
                <li key={partner.id}>
                  {partner.logo_url ? (
                    <img src={partner.logo_url} alt={partner.name} className="h-12 w-auto object-contain" />
                  ) : (
                    <span className="font-heading font-bold text-slate-700">{partner.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="container mx-auto px-4 py-20 text-center md:px-6">
        <h2 className="text-3xl font-bold text-white md:text-4xl">Vrei să susții următorul challenge?</h2>
        <p className="mx-auto mt-4 max-w-xl text-purple-100/70">
          Spune-ne cum ai vrea să te implici și revenim cu detalii.
        </p>
        <Button asChild size="lg" className="mt-8 bg-white font-semibold text-[#1a0b2e] hover:bg-purple-50">
          <Link to="/contact?tip=sponsorship">Vorbește cu noi</Link>
        </Button>
      </section>
    </div>
  );
}
