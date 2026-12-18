"use client";

import { useEffect, useRef } from "react";
import { createDawnGlobe } from "@/lib/dawn-globe";
import landPoints from "@/data/land-points.json";

type Props = {
  place: string;
  line: string;
};

const REDUCE = "(prefers-reduced-motion: reduce)";

/**
 * Monta a cena 3D do amanhecer. Decorativa (`aria-hidden`): tudo o que ela mostra
 * também existe em texto no hero. Carregada só no navegador, via `next/dynamic`.
 */
export default function DawnGlobe({ place, line }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;

    // Progresso da rolagem do hero: 0 no topo, 1 quando ele sai por cima da tela
    const hero = host.parentElement ?? host;
    const getProgress = () => {
      const r = hero.getBoundingClientRect();
      return Math.min(1, Math.max(0, -r.top / (r.height || 1)));
    };

    const mq = window.matchMedia(REDUCE);
    let globe: ReturnType<typeof createDawnGlobe> | null = null;
    try {
      globe = createDawnGlobe({
        canvas,
        host,
        label: labelRef.current,
        points: landPoints,
        reduce: mq.matches,
        getProgress,
      });
    } catch (error) {
      // Sem WebGL o hero continua completo: o globo é só ilustração.
      console.warn("Globo do amanhecer indisponível:", error);
      return;
    }

    const onChange = () => globe?.setReduce(mq.matches);
    mq.addEventListener("change", onChange);
    return () => {
      mq.removeEventListener("change", onChange);
      globe?.dispose();
    };
  }, []);

  return (
    <div ref={hostRef} aria-hidden="true" className="absolute inset-0 z-[1]">
      <canvas ref={canvasRef} className="block h-full w-full" />
      <div
        ref={labelRef}
        className="pointer-events-none absolute top-0 left-0 opacity-0 transition-opacity duration-700"
      >
        <div className="flex translate-x-3.5 -translate-y-1/2 flex-col gap-1 whitespace-nowrap">
          <span className="rotulo text-dia-5">{place}</span>
          <span className="text-sm leading-5 text-bruma-2">{line}</span>
        </div>
      </div>
    </div>
  );
}
