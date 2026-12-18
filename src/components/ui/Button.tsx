import type { ComponentProps } from "react";

type Variant = "fill" | "stroke-light" | "stroke-dark";
type Size = "md" | "sm";

const base =
  "btn rotulo inline-flex items-center justify-center rounded-lg text-center no-underline cursor-pointer";

const variants: Record<Variant, string> = {
  // Principal: fundo Primeiro Sol, texto Dia, brilho só no hover
  fill: "btn-fill border-0 bg-sol-3 text-dia-5",
  // Secundário: contorno de 1px; no hover, 15% da cor de contraste
  "stroke-light": "btn-stroke-light border border-dia-5 bg-transparent text-dia-5",
  "stroke-dark": "btn-stroke-dark border border-madrugada-1 bg-transparent text-madrugada-1",
};

const sizes: Record<Size, string> = {
  md: "min-h-12 px-7 py-[17px]",
  // No cabeçalho: abaixo de 400px o padding lateral encolhe para caber em 360px
  sm: "min-h-11 px-3.5 py-3 min-[400px]:px-5",
};

export function buttonClass(variant: Variant = "fill", size: Size = "md", extra = "") {
  return [base, variants[variant], sizes[size], extra].filter(Boolean).join(" ");
}

type ButtonLinkProps = ComponentProps<"a"> & { variant?: Variant; size?: Size };

export function ButtonLink({ variant, size, className = "", ...props }: ButtonLinkProps) {
  return <a className={buttonClass(variant, size, className)} {...props} />;
}

type ButtonProps = ComponentProps<"button"> & { variant?: Variant; size?: Size };

export function Button({ variant, size, className = "", type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClass(variant, size, className)} {...props} />;
}
