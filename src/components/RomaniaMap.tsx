import { useEffect, useState } from "react";
import { useInView } from "@/lib/motion";

type MapData = { w: number; h: number; counties: { code: string; name: string; d: string; cx: number; cy: number }[] };

// Counties where ThinkUp ambassadors work (county codes in src/lib/ro-map.json, from geoBoundaries, CC BY 4.0).
const ACTIVE = ["AR", "BV", "BZ", "CJ", "DJ", "GJ", "HD", "MH", "MS", "OT", "SV", "VN"];
const LABEL: Record<string, string> = {
  AR: "Arad", BV: "Brașov", BZ: "Buzău", CJ: "Cluj", DJ: "Dolj", GJ: "Gorj",
  HD: "Hunedoara", MH: "Mehedinți", MS: "Mureș", OT: "Olt", SV: "Suceava", VN: "Vrancea",
};

export default function RomaniaMap({ dark }: { dark?: boolean }) {
  const [ref, seen] = useInView<SVGSVGElement>(0.25);
  const [map, setMap] = useState<MapData | null>(null);
  useEffect(() => {
    import("@/lib/ro-map.json").then((m) => setMap(m.default as MapData));
  }, []);

  const line = dark ? "#b0abc2" : "#403762";
  const on = dark ? "#ffffff" : "#403762";
  const w = map?.w ?? 800, h = map?.h ?? 567;
  return (
    <svg ref={ref} viewBox={`0 0 ${w} ${h}`} className="h-auto w-full" role="img" aria-label={`Județe cu licee partenere: ${Object.values(LABEL).join(", ")}`}>
      {map?.counties.map((c, i) => {
        const active = ACTIVE.includes(c.code);
        const idx = ACTIVE.indexOf(c.code);
        return (
          <path
            key={c.code}
            d={c.d}
            pathLength={1}
            strokeLinejoin="round"
            stroke={line}
            strokeWidth={active ? 1.6 : 1}
            strokeOpacity={active ? 1 : 0.55}
            strokeDasharray={1}
            strokeDashoffset={seen ? 0 : 1}
            fill={on}
            fillOpacity={seen && active ? (dark ? 0.9 : 0.85) : 0}
            style={{
              transition: `stroke-dashoffset 1.6s ease-in-out ${(i % 14) * 0.08}s, fill-opacity .7s ease ${active ? 1.6 + idx * 0.15 : 0}s`,
            }}
          />
        );
      })}
      {map?.counties.filter((c) => ACTIVE.includes(c.code)).map((c, i) => (
        <text
          key={c.code} x={c.cx} y={c.cy + 4} textAnchor="middle" fontSize={11} fontWeight={600}
          fontFamily="Poppins, sans-serif" fill={dark ? "#2a2442" : "#ffffff"}
          style={{ opacity: seen ? 1 : 0, transition: `opacity .5s ${2 + i * 0.15}s` }}
        >
          {LABEL[c.code]}
        </text>
      ))}
    </svg>
  );
}
