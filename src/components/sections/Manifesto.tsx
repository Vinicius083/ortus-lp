import { manifesto } from "@/content/site";

/** 01 · Manifesto. As frases acendem com a rolagem (ver ScrollAnimations). */
export function Manifesto() {
  return (
    <section aria-labelledby="manifesto-title" className="border-t border-linha-escura bg-madrugada-1">
      <div className="wrap flex flex-wrap gap-12 py-32">
        <div className="flex flex-[1_1_200px] flex-col gap-4">
          <h2 id="manifesto-title" className="rotulo m-0 text-sol-3">
            {manifesto.label}
          </h2>
          <p className="m-0 max-w-[220px] text-sm leading-5 text-bruma-2">{manifesto.note}</p>
        </div>
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-2 text-[clamp(32px,4.2vw,60px)] leading-[1.15] font-light tracking-[-0.01em]">
          {manifesto.lines.map((line) => (
            <p key={line} data-a="mf" className="m-0 text-dia-5">
              {line}
            </p>
          ))}
          <p className="mt-8 mb-0 text-dia-5">
            {manifesto.signature.lead} <span className="text-sol-3">{manifesto.signature.slogan}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
