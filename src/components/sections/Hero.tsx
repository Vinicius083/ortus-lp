import type { CSSProperties } from "react";
import { cta, hero } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { HeroGlobe } from "@/components/three/HeroGlobe";
import { HeroClock } from "./HeroClock";

/** Atraso escalonado da entrada (CSS puro, ver `.hero-rise` em globals.css). */
const rise = (i: number) => ({ "--i": i }) as CSSProperties;

export function Hero() {
  const { stats } = hero;

  return (
    <section id="topo" aria-labelledby="hero-title" className="relative bg-madrugada-1">
      <div className="relative overflow-hidden">
        {/* A grade de 4 colunas, atrás do globo */}
        <div
          aria-hidden="true"
          className="wrap pointer-events-none absolute inset-0 z-0 grid grid-cols-4"
        >
          <div className="border-l border-madrugada-2" />
          <div className="border-l border-madrugada-2" />
          <div className="border-l border-madrugada-2" />
          <div className="border-x border-madrugada-2" />
        </div>

        <HeroGlobe place={hero.globeLabel.place} line={hero.globeLabel.line} />

        {/*
          Abaixo de 1024px o globo nasce na base do hero, como um horizonte:
          o padding inferior reserva a parte visível dele, min(88vw, 704px)
          (ver HORIZON_* em dawn-globe.ts), mais 48px de respiro após os botões.
        */}
        <div className="wrap pointer-events-none relative z-[2] flex flex-col gap-8 pt-14 pb-[calc(min(88vw,704px)+48px)] lg:min-h-[780px] lg:pt-28 lg:pb-24">
          <p style={rise(0)} className="hero-rise rotulo m-0 text-sol-3">
            {hero.eyebrow}
          </p>
          <h1
            id="hero-title"
            style={rise(1)}
            className="hero-rise m-0 max-w-[6ch] text-[clamp(72px,10.5vw,160px)] leading-[0.95] font-thin tracking-[-0.03em]"
          >
            {hero.title}
          </h1>
          <p
            style={rise(2)}
            className="hero-rise m-0 max-w-[18ch] text-[28px] leading-[1.25] font-light text-dia-5"
          >
            {hero.subtitle}
          </p>
          <p style={rise(3)} className="hero-rise m-0 max-w-[440px] text-lg leading-normal text-bruma-2">
            {hero.body}
          </p>
          <div style={rise(4)} className="hero-rise pointer-events-auto mt-2 flex flex-wrap gap-4">
            <ButtonLink href="#contato" variant="fill" className="py-[18px]">
              {cta.talk}
            </ButtonLink>
            <ButtonLink href="#fazemos" variant="stroke-light">
              {cta.services}
            </ButtonLink>
          </div>
        </div>
      </div>

      {/* Faixa de dados: tudo o que o globo mostra, também em texto */}
      <div className="relative z-[3] border-t border-linha-escura bg-madrugada-1">
        <dl className="wrap m-0 grid grid-cols-1 min-[760px]:grid-cols-3">
          <div className="flex flex-col gap-2 py-6 min-[760px]:pr-6">
            <dt className="rotulo text-bruma-2">{stats.sunrise.label}</dt>
            <dd className="m-0">
              <HeroClock kind="sunrise" />
            </dd>
            <dd className="m-0 text-sm leading-5 text-bruma-2">{stats.sunrise.note}</dd>
          </div>
          <div className="flex flex-col gap-2 border-t border-linha-escura py-6 min-[760px]:border-t-0 min-[760px]:border-l min-[760px]:px-6">
            <dt className="rotulo text-bruma-2">{stats.now.label}</dt>
            <dd className="m-0">
              <HeroClock kind="now" />
            </dd>
            <dd className="m-0 text-sm leading-5 text-bruma-2">{stats.now.note}</dd>
          </div>
          <div className="flex flex-col gap-2 border-t border-linha-escura py-6 min-[760px]:border-t-0 min-[760px]:border-l min-[760px]:px-6">
            <dt className="rotulo text-bruma-2">{stats.audience.label}</dt>
            <dd className="m-0 text-xl leading-7">{stats.audience.value}</dd>
            <dd className="m-0 text-sm leading-5 text-bruma-2">{stats.audience.note}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
