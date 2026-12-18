import { COUNTIES } from "@/lib/impact";
import { useInView } from "@/lib/motion";

// Schematic outline and county seats, [lat, lon]. Not survey-accurate.
const OUTLINE: [number, number][] = [
  [47.95, 22.9], [47.95, 24.0], [48.25, 24.7], [47.75, 25.6], [47.95, 26.0], [48.25, 26.7], [47.9, 27.25],
  [47.15, 27.6], [46.6, 28.2], [46.0, 28.25], [45.45, 28.1], [45.2, 28.7], [45.2, 29.65], [44.75, 29.65],
  [44.2, 28.7], [43.75, 28.58], [43.75, 28.2], [44.12, 27.26], [43.9, 25.97], [43.75, 24.87], [43.78, 23.95],
  [43.98, 22.95], [44.7, 22.4], [44.73, 21.67], [44.85, 21.4], [45.25, 20.9], [45.75, 20.75], [46.1, 20.3],
  [46.5, 21.15], [46.85, 21.5], [47.2, 22.0], [47.55, 22.4],
];
const SEATS: Record<string, [number, number, "l" | "r"]> = {
  Arad: [46.18, 21.31, "l"], Brașov: [45.65, 25.6, "r"], Buzău: [45.15, 26.82, "r"], Cluj: [46.77, 23.59, "l"],
  Dolj: [44.32, 23.8, "l"], Gorj: [45.04, 23.27, "l"], Hunedoara: [45.88, 22.91, "l"], Mehedinți: [44.63, 22.66, "l"],
  Mureș: [46.54, 24.56, "r"], Olt: [44.43, 24.37, "r"], Suceava: [47.65, 26.26, "r"], Vrancea: [45.7, 27.18, "r"],
};
const x = (lon: number) => 20 + (lon - 20.2) * 76.4;
const y = (lat: number) => 20 + (48.4 - lat) * 110;
const PATH = OUTLINE.map(([la, lo], i) => `${i ? "L" : "M"}${x(lo).toFixed(1)} ${y(la).toFixed(1)}`).join("") + "Z";

export default function RomaniaMap({ dark }: { dark?: boolean }) {
  const [ref, seen] = useInView<SVGSVGElement>(0.3);
  const line = dark ? "#b0abc2" : "#403762";
  const dot = dark ? "#ffffff" : "#403762";
  return (
    <svg ref={ref} viewBox="0 0 780 580" className="h-auto w-full" role="img" aria-label={`Județe cu licee partenere: ${COUNTIES.join(", ")}`}>
      <path
        d={PATH} pathLength={1} fill={dark ? "#ffffff10" : "#40376214"} stroke={line} strokeWidth={2.5} strokeLinejoin="round"
        strokeDasharray={1} strokeDashoffset={seen ? 0 : 1} style={{ transition: "stroke-dashoffset 2.4s ease-in-out" }}
      />
      {COUNTIES.map((name, i) => {
        const [la, lo, side] = SEATS[name];
        const delay = `${1.4 + i * 0.18}s`;
        return (
          <g key={name} style={{ opacity: seen ? 1 : 0, transition: `opacity .5s ${delay}` }}>
            {seen && <circle cx={x(lo)} cy={y(la)} r={7} fill="none" stroke={dot} strokeWidth={2} className="map-ping" style={{ animationDelay: delay }} />}
            <circle cx={x(lo)} cy={y(la)} r={7} fill={dot} />
            <text x={x(lo) + (side === "r" ? 16 : -16)} y={y(la) + 6} textAnchor={side === "r" ? "start" : "end"} fill={dot} fontSize={19} fontWeight={600} fontFamily="Poppins, sans-serif">
              {name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
