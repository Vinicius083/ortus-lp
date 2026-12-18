import { footer, site } from "@/content/site";
import { ORTO_PARTS } from "@/lib/orto";

/** Tamanho do símbolo que sangra do canto inferior esquerdo. */
const SYMBOL = "clamp(280px,44vw,680px)";

/**
 * Rodapé em Madrugada, sem linha divisória. O símbolo sangra a partir do canto
 * do núcleo e se monta raio a raio (ver ScrollAnimations).
 */
export function Footer() {
  return (
    <footer data-a="footer" className="relative min-h-[640px] overflow-hidden bg-madrugada-1 text-dia-5">
      <svg
        aria-hidden="true"
        viewBox="0 0 96 96"
        className="absolute bottom-0 left-0 block h-auto"
        style={{ width: SYMBOL }}
      >
        {ORTO_PARTS.map((d) => (
          <path key={d} data-a="fr" fill="#F25623" d={d} />
        ))}
      </svg>

      {/* Abaixo de 1200px o texto fica acima do símbolo, sem encostar nele */}
      <div
        className="wrap relative flex min-h-[640px] flex-col gap-16 pt-32 pb-[calc(clamp(280px,44vw,680px)+48px)] min-[1200px]:pb-12"
      >
        <div className="flex flex-wrap justify-end gap-12">
          <div className="flex flex-[0_1_560px] flex-col gap-8">
            <p className="m-0 text-[clamp(56px,6vw,96px)] leading-none font-thin tracking-[-0.02em]">
              {footer.slogan}
            </p>
            <div className="grid grid-cols-2 gap-6">
              <nav aria-labelledby="rodape-nav" className="flex flex-col gap-3">
                <h2 id="rodape-nav" className="rotulo m-0 text-bruma-2">
                  {footer.navLabel}
                </h2>
                <ul className="m-0 flex list-none flex-col p-0">
                  {footer.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="link-sol inline-flex min-h-11 items-center text-base leading-6 text-dia-5 no-underline"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="flex flex-col gap-3">
                <h2 className="rotulo m-0 text-bruma-2">{footer.contactLabel}</h2>
                <p className="m-0 text-base leading-6">{site.email}</p>
                <p className="m-0 text-base leading-6">{site.whatsapp}</p>
                <p className="m-0 text-base leading-6">{site.city}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="rotulo mt-auto flex flex-wrap items-center justify-end gap-x-8 gap-y-4 text-bruma-2">
          <span>{site.coordinates}</span>
          <span>{site.domain}</span>
          <span>
            {/* A Kind Sans não tem o glifo © */}
            <span className="font-[system-ui,sans-serif]">©</span> {footer.year} {site.name}
          </span>
          <a href="#topo" className="link-sol inline-flex min-h-11 items-center text-dia-5 no-underline">
            {footer.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
