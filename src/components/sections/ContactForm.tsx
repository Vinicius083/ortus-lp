"use client";

import { useActionState, useEffect, useRef } from "react";
import { sendContact, type ContactField, type ContactState } from "@/app/actions";
import { contact } from "@/content/site";
import { buttonClass } from "@/components/ui/Button";

const { form, needs, success } = contact;

const initialState: ContactState = { status: "idle" };

const fieldClass =
  "rounded-lg border border-penumbra-4 bg-dia-5 px-4 py-3 text-base leading-6 font-normal tracking-normal normal-case text-madrugada-1 aria-[invalid=true]:border-erro";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="m-0 text-sm leading-5 font-normal tracking-normal normal-case text-erro">
      {message}
    </p>
  );
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContact, initialState);
  const statusRef = useRef<HTMLDivElement>(null);

  const err = (f: ContactField) => state.errors?.[f];
  const value = (f: ContactField) => state.values?.[f] ?? "";
  const invalid = (f: ContactField) => (err(f) ? { "aria-invalid": true, "aria-describedby": `${f}-erro` } : {});

  useEffect(() => {
    if (state.status === "success") statusRef.current?.focus();
  }, [state.status]);

  if (state.status === "success") {
    return (
      <div
        ref={statusRef}
        role="status"
        tabIndex={-1}
        className="flex min-h-[360px] flex-col justify-center gap-4 outline-none"
      >
        <span className="rotulo text-sucesso">{success.label}</span>
        <span className="text-[64px] leading-none font-thin tracking-[-0.02em]">{success.title}</span>
        <p className="m-0 max-w-[36ch] text-lg leading-normal text-penumbra-3">
          {success.body} {state.need}.
        </p>
      </div>
    );
  }

  const selectedNeed = value("necessidade") || needs[0];

  return (
    <form action={formAction} noValidate className="flex flex-col gap-6">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="campo-nome" className="rotulo">
            {form.name}
          </label>
          <input
            id="campo-nome"
            name="nome"
            required
            autoComplete="name"
            defaultValue={value("nome")}
            className={fieldClass}
            {...invalid("nome")}
          />
          <FieldError id="nome-erro" message={err("nome")} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="campo-empresa" className="rotulo">
            {form.company}
          </label>
          <input
            id="campo-empresa"
            name="empresa"
            autoComplete="organization"
            defaultValue={value("empresa")}
            className={fieldClass}
            {...invalid("empresa")}
          />
          <FieldError id="empresa-erro" message={err("empresa")} />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="campo-contato" className="rotulo">
          {form.contact}
        </label>
        <input
          id="campo-contato"
          name="contato"
          required
          autoComplete="email"
          defaultValue={value("contato")}
          className={fieldClass}
          {...invalid("contato")}
        />
        <FieldError id="contato-erro" message={err("contato")} />
      </div>

      <fieldset
        className="m-0 flex flex-col gap-2 border-0 p-0"
        {...(err("necessidade") ? { "aria-describedby": "necessidade-erro" } : {})}
      >
        <legend className="rotulo mb-2 p-0">{form.need}</legend>
        <div className="flex flex-wrap gap-2">
          {needs.map((need) => (
            <label
              key={need}
              className="inline-flex min-h-11 cursor-pointer items-center rounded-lg border border-penumbra-4 bg-dia-5 px-4 py-2.5 text-sm leading-5 text-madrugada-1 has-checked:border-madrugada-1 has-checked:bg-madrugada-1 has-checked:text-dia-5 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-sol-2"
            >
              <input
                type="radio"
                name="necessidade"
                value={need}
                defaultChecked={need === selectedNeed}
                className="sr-only"
              />
              {need}
            </label>
          ))}
        </div>
        <FieldError id="necessidade-erro" message={err("necessidade")} />
      </fieldset>

      <div className="flex flex-col gap-2">
        <label htmlFor="campo-hoje" className="rotulo">
          {form.today}
        </label>
        <textarea
          id="campo-hoje"
          name="hoje"
          rows={4}
          defaultValue={value("hoje")}
          className={`${fieldClass} resize-y`}
          {...invalid("hoje")}
        />
        <FieldError id="hoje-erro" message={err("hoje")} />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className={buttonClass("fill", "md", "py-[18px] disabled:cursor-wait disabled:opacity-80")}
        >
          {pending ? form.submitting : form.submit}
        </button>
        <span className="text-sm leading-5 text-penumbra-3">{form.aside}</span>
      </div>

      {state.status === "error" && (
        <p role="alert" className="m-0 text-sm leading-5 text-erro">
          {contact.errors.generic}
        </p>
      )}
    </form>
  );
}
