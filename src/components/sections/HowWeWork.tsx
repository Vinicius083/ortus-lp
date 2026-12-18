import { howWeWork } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** 04 · Como trabalhamos. A linha laranja se preenche com a rolagem; os passos aparecem um a um. */
export function HowWeWork() {
  return (
    <section id="jeito" data-a="proc" aria-labelledby="jeito-title" className="border-t border-dia-2">
      <div className="wrap flex flex-col gap-16 py-32">
        <SectionHeading
          tone="dia"
          label={howWeWork.label}
          title={howWeWork.title}
          intro={howWeWork.intro}
          titleId="jeito-title"
        />
        <div aria-hidden="true" className="relative h-px bg-dia-2">
          <div data-a="proc-fill" className="absolute inset-0 origin-left bg-sol-3" />
        </div>
        <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-x-8 gap-y-12 p-0">
          {howWeWork.steps.map((step) => (
            <li key={step.label} data-a="step" className="flex flex-col gap-4">
              <span className="rotulo text-sol-2">{step.label}</span>
              <h3 className="m-0 text-xl leading-7 font-normal">{step.title}</h3>
              <p className="m-0 text-base leading-6 text-penumbra-3">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
