"use client";

import { useEffect, useState } from "react";
import { promises } from "@/content/site";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const CYCLE_MS = 3200;

/**
 * Três promessas que se alternam: uma acesa, as outras em Penumbra.
 * Com movimento reduzido (e no HTML do servidor), todas aparecem acesas.
 */
export function Promises() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setActive((i) => (i + 1) % promises.items.length), CYCLE_MS);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <section aria-labelledby="promessas-title" className="border-t border-dia-2">
      <div className="wrap flex flex-col gap-2 py-24">
        <h2 id="promessas-title" className="rotulo m-0 mb-6 text-sol-2">
          {promises.label}
        </h2>
        <ol className="m-0 list-none p-0">
          {promises.items.map((text, i) => {
            const lit = reduce || i === active;
            return (
              <li
                key={text}
                className="flex items-baseline gap-6 border-b border-dia-2 py-4 transition-colors duration-[600ms]"
              >
                {/* Apagado, o número usa Penumbra 4 (5:1) para seguir legível em 12px */}
                <span
                  aria-hidden="true"
                  className={`rotulo w-8 shrink-0 transition-colors duration-[600ms] ${lit ? "text-madrugada-1" : "text-penumbra-4"}`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`text-[clamp(40px,5.6vw,88px)] leading-[1.05] font-thin tracking-[-0.02em] transition-colors duration-[600ms] ${lit ? "text-madrugada-1" : "text-penumbra-5"}`}
                >
                  {text}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
