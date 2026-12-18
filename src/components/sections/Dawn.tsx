import { dawn } from "@/content/site";

const statusColor = {
  ok: "text-sucesso",
  buy: "text-atencao",
  out: "text-erro",
} as const;

// As linhas usam subgrid: as colunas são da tabela inteira e ficam alinhadas.
// No celular, número e situação se ajustam ao conteúdo, sem quebrar o status.
const table =
  "grid grid-cols-[minmax(0,1fr)_min-content_max-content] gap-x-4 gap-y-2 min-[520px]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]";
const row = "col-span-3 grid grid-cols-subgrid border-b border-dia-2";

/**
 * 03 · Da planilha ao sistema. Com a rolagem o fundo vai de Madrugada a Dia,
 * um quarto de sol sobe do canto e a planilha bagunçada se organiza.
 * O HTML já é o estado final (Dia): é o que aparece com movimento reduzido.
 */
export function Dawn() {
  const { sheet } = dawn;

  return (
    <section
      data-a="dawn"
      aria-labelledby="dawn-title"
      className="relative overflow-hidden bg-dia-5 text-madrugada-1"
    >
      {/* O sol sangra do canto inferior esquerdo, onde ele nasce */}
      <div
        data-a="dawn-sun"
        aria-hidden="true"
        className="absolute bottom-0 left-0 aspect-square w-[clamp(220px,30vw,460px)] rounded-tr-full bg-sol-3"
      />
      <div className="wrap relative flex flex-wrap items-start gap-16 pt-40 pb-[clamp(200px,30vw,440px)]">
        <div data-a="dawn-ink" className="flex flex-[1_1_380px] flex-col gap-6 text-madrugada-1">
          <p className="rotulo m-0">{dawn.label}</p>
          <h2
            id="dawn-title"
            className="m-0 text-[clamp(64px,8vw,128px)] leading-[0.95] font-thin tracking-[-0.03em]"
          >
            {dawn.title}
          </h2>
          <p className="m-0 max-w-[20ch] text-[28px] leading-[1.25] font-light">{dawn.subtitle}</p>
        </div>

        <div
          data-a="sheet"
          className="flex min-w-0 flex-[1_1_440px] flex-col gap-2 rounded-3xl border border-dia-2 bg-dia-5 p-6 text-madrugada-1 min-[520px]:p-8"
        >
          <div data-a="cell" className="flex items-center justify-between gap-4 pb-4">
            <span id="sheet-title" className="text-xl leading-7">
              {sheet.title}
            </span>
            <span className="rotulo text-penumbra-3">{sheet.updated}</span>
          </div>

          <div role="table" aria-labelledby="sheet-title" className={table}>
            <div data-a="cell" role="row" className={`${row} rotulo py-2 text-penumbra-3`}>
              {sheet.columns.map((c) => (
                <span key={c} role="columnheader">
                  {c}
                </span>
              ))}
            </div>
            {sheet.rows.map((r) => {
              const s = sheet.statusLabel[r.status];
              return (
                <div key={r.product} data-a="cell" role="row" className={`${row} py-3 text-base leading-6`}>
                  <span role="cell">{r.product}</span>
                  <span role="cell">{r.qty}</span>
                  <span role="cell" className={`whitespace-nowrap ${statusColor[r.status]}`}>
                    <span aria-hidden="true">{s.icon}</span> {s.text}
                  </span>
                </div>
              );
            })}
          </div>

          <p data-a="cell" className="m-0 flex items-center gap-2 pt-4 text-sm leading-5 text-penumbra-3">
            <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-sol-3" />
            {sheet.note}
          </p>
        </div>
      </div>
    </section>
  );
}
