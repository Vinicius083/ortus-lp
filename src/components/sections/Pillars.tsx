import { pillars, type PillarIcon } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ORTO_CORE, ORTO_PARTS, ORTO_RAYS, SUN_QUADRANTS } from "@/lib/orto";

const SOL = "#F25623";
const BRUMA = "#D5D4D3";

/** Cada pilar mora numa parte do símbolo; essa parte acende em Primeiro Sol. */
function Icon({ icon }: { icon: PillarIcon }) {
  const svg = { "aria-hidden": true, width: 72, height: 72, className: "overflow-visible" } as const;

  if (icon === "gente") {
    // Quatro Ortos, núcleo com núcleo: os núcleos acesos
    return (
      <svg {...svg} viewBox="0 0 200 200">
        {SUN_QUADRANTS.map((transform, q) => (
          <g key={transform} className={`pl-q pl-q${q + 1}`}>
            {ORTO_PARTS.map((d, i) => (
              <path key={d} transform={transform} d={d} fill={i === 0 ? SOL : BRUMA} />
            ))}
          </g>
        ))}
      </svg>
    );
  }

  if (icon === "reto") {
    // O ângulo reto: uma linha que contorna o canto do símbolo
    return (
      <svg {...svg} viewBox="0 0 96 96">
        {ORTO_PARTS.map((d) => (
          <path key={d} d={d} fill={BRUMA} />
        ))}
        <path className="pl-line" d="M-6 -6 V102 H102" fill="none" stroke={SOL} strokeWidth="5" />
      </svg>
    );
  }

  // Luz: os raios acesos. Nascer: o núcleo aceso.
  const raysLit = icon === "luz";
  return (
    <svg {...svg} viewBox="0 0 96 96">
      <path className="pl-core" d={ORTO_CORE} fill={raysLit ? BRUMA : SOL} />
      {ORTO_RAYS.map((d) => (
        <path key={d} className="pl-ray" d={d} fill={raysLit ? SOL : BRUMA} />
      ))}
    </svg>
  );
}

/** 05 · Quatro pilares. Grade de 4, 2 ou 1 coluna: nunca um card sozinho na linha. */
export function Pillars() {
  return (
    <section aria-labelledby="pilares-title" className="border-t border-dia-2">
      <div className="wrap flex flex-col gap-16 py-32">
        <SectionHeading
          tone="dia"
          label={pillars.label}
          title={pillars.title}
          intro={pillars.intro}
          titleId="pilares-title"
        />
        <ul className="m-0 grid list-none grid-cols-1 border-t border-l border-dia-2 p-0 min-[621px]:grid-cols-2 min-[1101px]:grid-cols-4">
          {pillars.items.map((p) => (
            <li key={p.name} className="pillar flex flex-col gap-10 border-r border-b border-dia-2 p-8">
              <div className="flex items-start justify-between gap-4">
                <Icon icon={p.icon} />
                <span className="rotulo text-right text-penumbra-3">{p.part}</span>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="rotulo m-0 text-sol-2">{p.name}</h3>
                <p className="m-0 text-xl leading-7">{p.title}</p>
                <p className="m-0 text-sm leading-5 text-penumbra-3">{p.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
