"use client";

import { useSyncExternalStore } from "react";
import { EMPTY_TIME, sunriseAt, timeAt } from "@/lib/sun";

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 10_000);
  return () => clearInterval(id);
}

const readTime = () => timeAt(new Date());
const readSunrise = () => sunriseAt(new Date());
const serverValue = () => EMPTY_TIME;

/**
 * Hora atual (ou nascer do sol) na Ponta do Seixas. No servidor mostra `--:--`;
 * o valor real só aparece depois de montar no navegador, sem erro de hidratação.
 */
export function HeroClock({ kind }: { kind: "now" | "sunrise" }) {
  const value = useSyncExternalStore(subscribe, kind === "now" ? readTime : readSunrise, serverValue);
  return <time className="text-5xl leading-none font-thin tracking-[-0.02em]">{value}</time>;
}
