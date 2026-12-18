"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const MOTION_OK = "(prefers-reduced-motion: no-preference)";
const INTENT_EVENTS = ["scroll", "wheel", "touchstart", "keydown", "pointerdown"] as const;

/**
 * Todas as animações de rolagem num lugar só. As seções são Server Components
 * e marcam seus elementos com `data-a`. O HTML do servidor já é o estado final.
 *
 * - `gsap.matchMedia`: só anima sem `prefers-reduced-motion`, e desfaz tudo se a
 *   preferência mudar com a página aberta.
 * - As animações só são montadas no primeiro sinal de rolagem: até lá nada fica
 *   num estado intermediário (o manifesto apagado, por exemplo), e o carregamento
 *   inicial não paga o custo do ScrollTrigger.
 */
export function ScrollAnimations() {
  useGSAP(() => {
    let mm: gsap.MatchMedia | null = null;

    const setup = () => {
      INTENT_EVENTS.forEach((e) => window.removeEventListener(e, setup));
      if (mm) return;
      mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // 01 · Manifesto: as frases acendem
        gsap.utils.toArray<HTMLElement>("[data-a=mf]").forEach((el) => {
          gsap.fromTo(
            el,
            { color: "#565655" },
            {
              color: "#F8F7F4",
              ease: "none",
              scrollTrigger: { trigger: el, start: "top 85%", end: "top 50%", scrub: true },
            },
          );
        });

        // 03 · Da planilha ao sistema: Madrugada → Dia, o sol sobe do canto
        gsap
          .timeline({
            scrollTrigger: { trigger: "[data-a=dawn]", start: "top 85%", end: "center 55%", scrub: true },
          })
          .fromTo("[data-a=dawn]", { backgroundColor: "#171717" }, { backgroundColor: "#F8F7F4", ease: "none" }, 0)
          .fromTo("[data-a=dawn-ink]", { color: "#F8F7F4" }, { color: "#171717", ease: "none" }, 0)
          .fromTo(
            "[data-a=dawn-sun]",
            { yPercent: 85, xPercent: -30 },
            { yPercent: 0, xPercent: 0, ease: "power1.out" },
            0,
          );

        // A planilha bagunçada se organiza
        gsap.from("[data-a=cell]", {
          x: () => gsap.utils.random(-140, 140),
          y: () => gsap.utils.random(-60, 90),
          rotation: () => gsap.utils.random(-12, 12),
          opacity: 0.3,
          stagger: { each: 0.03, from: "random" },
          ease: "none",
          scrollTrigger: { trigger: "[data-a=sheet]", start: "top 95%", end: "top 30%", scrub: true },
        });

        // 04 · Como trabalhamos: a linha laranja se preenche, os passos aparecem
        gsap.fromTo(
          "[data-a=proc-fill]",
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: "left center",
            ease: "none",
            scrollTrigger: { trigger: "[data-a=proc]", start: "top 75%", end: "bottom 75%", scrub: true },
          },
        );
        gsap.from("[data-a=step]", {
          y: 40,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "expo.out",
          scrollTrigger: { trigger: "[data-a=proc]", start: "top 60%" },
        });

        // 06 · Antes do Sol: os quatro Ortos se juntam, núcleo com núcleo
        const offsets = [
          [24, -24],
          [-24, -24],
          [24, 24],
          [-24, 24],
        ];
        gsap.utils.toArray<SVGGElement>("[data-a=q]").forEach((el, i) => {
          gsap.fromTo(
            el,
            { x: offsets[i][0], y: offsets[i][1] },
            {
              x: 0,
              y: 0,
              ease: "none",
              scrollTrigger: { trigger: "[data-a=ads]", start: "top 80%", end: "center 50%", scrub: true },
            },
          );
        });

        // Rodapé: o símbolo se monta raio a raio, a partir do núcleo
        gsap.from("[data-a=fr]", {
          scale: 0,
          svgOrigin: "0 96",
          duration: 1,
          stagger: 0.16,
          ease: "expo.out",
          scrollTrigger: { trigger: "[data-a=footer]", start: "top 70%" },
        });
      });
    };

    if (window.scrollY > 0) setup();
    else INTENT_EVENTS.forEach((e) => window.addEventListener(e, setup, { passive: true }));

    return () => {
      INTENT_EVENTS.forEach((e) => window.removeEventListener(e, setup));
      mm?.revert();
    };
  });

  return null;
}
