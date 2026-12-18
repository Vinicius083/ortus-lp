"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const DawnGlobe = dynamic(() => import("./DawnGlobe"), { ssr: false });

type Props = {
  place: string;
  line: string;
};

/**
 * Espera o conteúdo principal carregar (evento `load` + tempo ocioso) antes de
 * baixar three.js e os pontos de terra. O texto do hero nunca espera o globo.
 */
export function HeroGlobe(props: Props) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let idle = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const go = () => {
      if ("requestIdleCallback" in window) {
        idle = window.requestIdleCallback(() => setReady(true), { timeout: 1500 });
      } else {
        timer = setTimeout(() => setReady(true), 200);
      }
    };

    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });

    return () => {
      window.removeEventListener("load", go);
      if (idle) window.cancelIdleCallback(idle);
      if (timer) clearTimeout(timer);
    };
  }, []);

  return ready ? <DawnGlobe {...props} /> : null;
}
