"use server";

import { z } from "zod";
import { contact } from "@/content/site";

const { errors, needs } = contact;

export type ContactField = "nome" | "empresa" | "contato" | "necessidade" | "hoje";

export type ContactState = {
  status: "idle" | "error" | "success";
  errors?: Partial<Record<ContactField, string>>;
  /** O que a pessoa digitou, para não perder nada quando um campo volta com erro. */
  values?: Partial<Record<ContactField, string>>;
  need?: string;
};

const isEmail = (v: string) => z.email().safeParse(v).success;
/** WhatsApp com DDD: 10 a 13 dígitos (aceita +55, espaços, parênteses e hífen). */
const isPhone = (v: string) => /^[\d\s()+.-]+$/.test(v) && /^\d{10,13}$/.test(v.replace(/\D/g, ""));

const schema = z.object({
  nome: z.string().trim().min(1, errors.name).max(120, errors.tooLong),
  empresa: z.string().trim().max(120, errors.tooLong),
  contato: z
    .string()
    .trim()
    .max(120, errors.tooLong)
    .refine((v) => isEmail(v) || isPhone(v), errors.contact),
  necessidade: z.enum(needs, { error: errors.need }),
  hoje: z.string().trim().max(2000, errors.tooLong),
});

const FIELDS: ContactField[] = ["nome", "empresa", "contato", "necessidade", "hoje"];

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const values = Object.fromEntries(
    FIELDS.map((f) => [f, String(formData.get(f) ?? "")]),
  ) as Record<ContactField, string>;

  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    const fieldErrors: ContactState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as ContactField;
      fieldErrors[field] ??= issue.message;
    }
    return { status: "error", errors: fieldErrors, values };
  }

  // TODO: plugar o envio aqui (e-mail ou WhatsApp) com `parsed.data`.
  // Por enquanto a action só valida e responde sucesso; nenhuma mensagem sai do servidor.

  return { status: "success", need: parsed.data.necessidade };
}
