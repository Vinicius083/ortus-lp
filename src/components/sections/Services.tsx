import { services } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Os quatro quartos do módulo do núcleo (viewBox 52 × 52, vão de 4). */
const QUARTERS = [
  "M0 24 L0 0 A24 24 0 0 1 24 24 Z",
  "M52 24 L28 24 A24 24 0 0 1 52 0 Z",
  "M0 28 L24 28 A24 24 0 0 1 0 52 Z",
  "M52 28 L52 52 A24 24 0 0 1 28 28 Z",
] as const;

/** Glifo do módulo do núcleo: um quarto aceso em Primeiro Sol. Gira no hover da linha. */
function CoreModule({ lit }: { lit: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 52 52" width="52" height="52" className="service-glyph shrink-0">
      {QUARTERS.map((d, i) => (
        <path key={d} d={d} fill={i === lit ? "#F25623" : "#565655"} />
      ))}
    </svg>
  );
}

/** 02 · O que fazemos. */
export function Services() {
  return (
    <section id="fazemos" aria-labelledby="fazemos-title" className="border-t border-linha-escura bg-madrugada-1">
      <div className="wrap flex flex-col gap-16 pt-32 pb-24">
        <SectionHeading
          tone="madrugada"
          label={services.label}
          title={services.title}
          intro={services.intro}
          titleId="fazemos-title"
        />
        <ul className="m-0 flex list-none flex-col border-t border-linha-escura p-0">
          {services.items.map((item) => (
            <li key={item.n}>
              <a
                href="#contato"
                className="service-row flex flex-wrap items-center gap-x-12 gap-y-6 border-b border-linha-escura px-6 py-10 text-dia-5 no-underline"
              >
                <CoreModule lit={item.corner} />
                <span className="rotulo w-8 text-bruma-2">{item.n}</span>
                <h3 className="m-0 flex-[1_1_260px] text-[clamp(28px,2.6vw,36px)] leading-[1.15] font-normal">
                  {item.title}
                </h3>
                <p className="m-0 flex-[1_1_340px] text-lg leading-normal text-bruma-2">{item.body}</p>
                <span aria-hidden="true" className="service-arrow text-[28px] text-bruma-2">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
