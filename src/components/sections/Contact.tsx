import { contact } from "@/content/site";
import { ContactForm } from "./ContactForm";

/** 07 · Contato. */
export function Contact() {
  return (
    <section id="contato" aria-labelledby="contato-title" className="border-t border-dia-2">
      <div className="wrap flex flex-wrap gap-16 py-32">
        <div className="flex flex-[1_1_360px] flex-col gap-6">
          <p className="rotulo m-0 text-sol-2">{contact.label}</p>
          <h2
            id="contato-title"
            className="m-0 text-[clamp(64px,7vw,112px)] leading-[0.95] font-thin tracking-[-0.03em]"
          >
            {contact.title}
          </h2>
          <p className="m-0 max-w-[20ch] text-[28px] leading-[1.25] font-light">{contact.subtitle}</p>
          <dl className="m-0 mt-6 flex flex-col border-t border-dia-2">
            {contact.channels.map((c) => (
              <div key={c.label} className="flex justify-between gap-4 border-b border-dia-2 py-4">
                <dt className="rotulo text-penumbra-3">{c.label}</dt>
                <dd className="m-0 text-base leading-6">{c.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="box-border min-w-0 flex-[1_1_480px] rounded-[32px] bg-dia-4 p-[clamp(24px,4vw,48px)]">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
