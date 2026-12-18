import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { Services } from "@/components/sections/Services";
import { Dawn } from "@/components/sections/Dawn";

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
      </main>
    </>
  );
}
