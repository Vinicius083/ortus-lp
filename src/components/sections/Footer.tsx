import { footer, site } from "@/content/site";
import { ORTO_PARTS } from "@/lib/orto";

/**
 * Rodapé em Madrugada, sem linha divisória. O símbolo sangra a partir do canto
 * do núcleo e se monta raio a raio (ver ScrollAnimations).
 *
 * - A partir de 1280px: o símbolo ocupa a altura inteira do rodapé (encosta no
 *   topo e na base) e o texto fica numa coluna à direita.
 * - Abaixo disso: o texto vem primeiro e o símbolo preenche toda a largura da base.
 */
export function Footer() {
  return (
    <footer data-a="footer" className="relative overflow-hidden bg-madrugada-1 text-dia-5">
      <div className="wrap relative z-[1] flex flex-col pt-24 pb-16 xl:min-h-[640px] xl:pt-24 xl:pb-12">
        <div className="flex w-full flex-1 flex-col gap-16 xl:ml-auto xl:max-w-[480px]">
          <div className="flex flex-col gap-8">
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

          <div className="rotulo mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 text-bruma-2">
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
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 96 96"
        className="block aspect-square h-auto w-full xl:absolute xl:inset-y-0 xl:left-0 xl:h-full xl:w-auto"
      >
        {ORTO_PARTS.map((d) => (
          <path key={d} data-a="fr" fill="#F25623" d={d} />
        ))}
      </svg>
    </footer>
  );
}
