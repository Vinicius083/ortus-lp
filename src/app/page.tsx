import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { Services } from "@/components/sections/Services";
import { Dawn } from "@/components/sections/Dawn";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { Promises } from "@/components/sections/Promises";
import { Pillars } from "@/components/sections/Pillars";
import { AntesDoSol } from "@/components/sections/AntesDoSol";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { ScrollAnimations } from "@/components/motion/ScrollAnimations";

export default function Home() {
  return (
    <>
      <a
        href="#conteudo"
        className="rotulo fixed top-2 left-2 z-[60] -translate-y-24 rounded-lg bg-dia-5 px-4 py-3 text-madrugada-1 no-underline focus:translate-y-0"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" className="w-full">
        <Hero />
        <Manifesto />
        <Services />
        <Dawn />
        {/* Do 04 ao 07 a página é clara: o cabeçalho troca de tema e de logo aqui */}
        <div data-header="dia" data-theme="dia" className="bg-dia-5 text-madrugada-1">
          <HowWeWork />
          <Promises />
          <Pillars />
          <AntesDoSol />
          <Contact />
        </div>
      </main>
      <Footer />
      <ScrollAnimations />
    </>
  );
}
