type Props = {
  label: string;
  title: string;
  intro: string;
  /** id do <h2>, para o aria-labelledby da seção. */
  titleId: string;
  /** Tema da seção: o rótulo laranja usa #F25623 no escuro e #C24B26 no claro. */
  tone: "madrugada" | "dia";
};

/** Rótulo + título à esquerda, parágrafo de apoio à direita, alinhados pela base. */
export function SectionHeading({ label, title, intro, tone, titleId }: Props) {
  const dark = tone === "madrugada";
  return (
    <div className="flex flex-wrap items-end gap-x-12 gap-y-6">
      <div className="flex flex-[999_1_480px] flex-col gap-4">
        <p className={`rotulo m-0 ${dark ? "text-sol-3" : "text-sol-2"}`}>{label}</p>
        <h2
          id={titleId}
          className="m-0 text-[clamp(40px,4vw,56px)] leading-[1.1] font-normal tracking-[-0.01em]">
          {title}
        </h2>
      </div>
      <p
        className={`m-0 flex-[1_1_280px] text-lg leading-normal ${dark ? "text-bruma-2" : "text-penumbra-3"}`}
      >
        {intro}
      </p>
    </div>
  );
}
