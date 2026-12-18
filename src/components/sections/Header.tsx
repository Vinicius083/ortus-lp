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

export function Header() {
  const light = useSyncExternalStore(subscribe, isOverLight, () => false);

  const ink = light ? "text-madrugada-1" : "text-dia-5";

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

        <nav aria-label="Principal" className="ml-auto hidden min-[901px]:block">
          <ul className="m-0 flex list-none gap-8 p-0">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`link-sol rotulo inline-flex min-h-11 items-center no-underline ${ink}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#contato"
          className={buttonClass(
            light ? "stroke-dark" : "stroke-light",
            "sm",
            "ml-auto shrink-0",
          )}
        >
          {cta.talk}
        </a>
      </div>
    </header>
  );
}
