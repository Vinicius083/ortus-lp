"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";
import { cta, nav } from "@/content/site";
import { buttonClass } from "@/components/ui/Button";
import logoNegativa from "@/assets/logo/ortus-horizontal-negativa.svg";
import logoPositiva from "@/assets/logo/ortus-horizontal-positiva.svg";

const HEADER_HEIGHT = 72;

/** O cabeçalho fica claro enquanto uma área `data-header="dia"` passa por baixo dele. */
function isOverLight(): boolean {
  for (const el of document.querySelectorAll<HTMLElement>('[data-header="dia"]')) {
    const r = el.getBoundingClientRect();
    if (r.top <= HEADER_HEIGHT && r.bottom > HEADER_HEIGHT) return true;
  }
  return false;
}

function subscribe(onChange: () => void) {
  let frame = 0;
  const schedule = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(onChange);
  };
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
  };
}

/** Linha de leitura: a seção que cruza 40% da altura da tela é a seção atual. */
function activeSection(): string {
  const line = window.innerHeight * 0.4;
  for (const { href } of nav) {
    const el = document.getElementById(href.slice(1));
    const r = el?.getBoundingClientRect();
    if (r && r.top <= line && r.bottom > line) return href;
  }
  return "";
}

export function Header() {
  const light = useSyncExternalStore(subscribe, isOverLight, () => false);
  const active = useSyncExternalStore(subscribe, activeSection, () => "");

  const ink = light ? "text-madrugada-1" : "text-dia-5";
  // Rótulos laranja: #F25623 no escuro, #C24B26 no claro
  const sol = light ? "text-sol-2" : "text-sol-3";
  const muted = light ? "text-penumbra-3" : "text-bruma-2";
  const solLine = light ? "bg-sol-2" : "bg-sol-3";

  return (
    <header
      data-theme={light ? "dia" : "madrugada"}
      className={`sticky top-0 z-50 border-b transition-colors duration-500 ${
        light ? "border-dia-2 bg-dia-5" : "border-linha-escura bg-madrugada-1"
      }`}
    >
      <div className="wrap flex h-18 items-center gap-4 min-[400px]:gap-8">
        <a href="#topo" aria-label="Ortus, início" className="flex shrink-0">
          <Image
            src={logoNegativa}
            alt=""
            height={30}
            width={135}
            className={light ? "hidden" : "block h-[27px] w-auto min-[400px]:h-[30px]"}
          />
          <Image
            src={logoPositiva}
            alt=""
            height={30}
            width={135}
            className={light ? "block h-[27px] w-auto min-[400px]:h-[30px]" : "hidden"}
          />
        </a>

        {/* Logo sozinho à esquerda; navegação, divisória e chamada juntas à direita */}
        <div className="ml-auto flex items-center gap-8">
          <nav aria-label="Principal" className="hidden min-[1100px]:block">
            <ul className="m-0 flex list-none gap-7 p-0">
              {nav.map((item) => {
                const current = active === item.href;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      aria-current={current ? "location" : undefined}
                      className={`group rotulo inline-flex min-h-11 items-center gap-2 no-underline ${ink}`}
                    >
                      <span className={`tabular-nums transition-colors duration-300 ${current ? sol : muted}`}>
                        {item.n}
                      </span>
                      <span className="relative">
                        {item.label}
                        {/* A linha laranja: cresce no hover e fica na seção atual */}
                        <span
                          aria-hidden="true"
                          className={`absolute inset-x-0 -bottom-1.5 h-px origin-left transition-transform duration-500 ease-sol group-hover:scale-x-100 ${solLine} ${
                            current ? "scale-x-100" : "scale-x-0"
                          }`}
                        />
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <span
            aria-hidden="true"
            className={`hidden h-6 w-px min-[1100px]:block ${light ? "bg-dia-2" : "bg-linha-escura"}`}
          />

          <a href="#contato" className={buttonClass(light ? "stroke-dark" : "stroke-light", "sm", "shrink-0")}>
            {cta.talk}
          </a>
        </div>
      </div>
    </header>
  );
}
