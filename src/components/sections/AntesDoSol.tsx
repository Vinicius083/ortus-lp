import { antesDoSol } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { ORTO_PATH, SUN_QUADRANTS } from "@/lib/orto";

/** 06 · Antes do Sol. Fundo Areia; os quatro Ortos se juntam com a rolagem. */
export function AntesDoSol() {
  return (
    <section
      id="antes-do-sol"
      data-a="ads"
      aria-labelledby="ads-title"
      className="overflow-hidden bg-areia-4 text-madrugada-1"
    >
      <div className="wrap flex flex-wrap items-center gap-16 py-32">
        <svg
          role="img"
          aria-label={antesDoSol.graphicLabel}
          viewBox="-40 -40 280 280"
          className="h-auto w-full max-w-[520px] flex-[1_1_360px] overflow-visible"
        >
          {SUN_QUADRANTS.map((transform) => (
            <g key={transform} data-a="q">
              <path fill="#171717" transform={transform} d={ORTO_PATH} />
            </g>
          ))}
        </svg>

        <div className="flex flex-[1_1_400px] flex-col gap-6">
          <p className="rotulo m-0">{antesDoSol.label}</p>
          <h2
            id="ads-title"
            className="m-0 text-[clamp(64px,7vw,112px)] leading-[0.95] font-thin tracking-[-0.03em]"
          >
            {antesDoSol.title}
          </h2>
          <p className="m-0 max-w-[22ch] text-[28px] leading-[1.25] font-light">{antesDoSol.subtitle}</p>
          <p className="m-0 max-w-[44ch] text-lg leading-normal">{antesDoSol.body}</p>
          <div className="flex flex-wrap items-center gap-4">
            <ButtonLink href="#contato" variant="stroke-dark">
              {antesDoSol.cta}
            </ButtonLink>
            <span className="text-sm leading-5">{antesDoSol.next}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
