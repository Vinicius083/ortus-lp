# Ortus · site institucional

Next.js 16 (App Router, TypeScript estrito), Tailwind CSS v4, three.js e GSAP.

## Rodar

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # build de produção
pnpm start        # serve o build
pnpm lint
```

Pronto para a Vercel. Defina `NEXT_PUBLIC_SITE_URL` (padrão: `https://ortustec.com`). É a URL usada no canonical, na imagem Open Graph, no `sitemap.xml` e no `robots.txt`.

## Onde editar

| O quê | Onde |
| --- | --- |
| **Todos os textos** (seções, serviços, passos, promessas, pilares, estoque de exemplo, opções do formulário, mensagens de erro) | `src/content/site.ts` |
| Placeholders `[SEU E-MAIL]`, `[SEU WHATSAPP]` | `site.email` e `site.whatsapp`, no mesmo arquivo |
| Placeholder `[DATA E LOCAL]` | `antesDoSol.next` |
| Cores, fonte e utilitários da marca (`rotulo`, `wrap`) | `src/app/globals.css` (`@theme`) |
| Animações de rolagem | `src/components/motion/ScrollAnimations.tsx` |
| Cena 3D do globo | `src/lib/dawn-globe.ts` |
| Nascer do sol e hora em João Pessoa | `src/lib/sun.ts` |

## Formulário de contato

A Server Action fica em `src/app/actions.ts`. Por enquanto ela só valida os campos (zod) e responde sucesso: nenhuma mensagem é enviada. Para plugar o envio por e-mail ou WhatsApp, troque o `TODO` em `sendContact`, logo depois da validação, usando `parsed.data`.

## Estrutura

```
src/
  app/          layout, página, globals.css, Server Action, OG image, ícones, sitemap, robots
  assets/       fontes Kind Sans (woff2) e logos oficiais (SVG)
  components/
    sections/   uma seção por arquivo (Server Components; "use client" só onde há estado)
    three/      DawnGlobe (carregado com next/dynamic, ssr: false, depois do conteúdo principal)
    motion/     ScrollAnimations (useGSAP + gsap.matchMedia)
    ui/         Button, SectionHeading
  content/      site.ts: todos os textos
  data/         land-points.json: pontos de terra do globo
  lib/          dawn-globe.ts, sun.ts, orto.ts (geometria do símbolo), use-reduced-motion.ts
```

## Notas

- **Pontos de terra do globo:** `src/data/land-points.json` é gerado por `pnpm gen:land` (Natural Earth 1:110m, malha de Fibonacci, sem a Antártida).
- **Movimento reduzido:** com `prefers-reduced-motion`, o globo aparece parado, já com o amanhecer na Ponta do Seixas, as promessas aparecem todas e não há animação de rolagem. O site reage se a preferência mudar com a página aberta.
- **Fonte:** Kind Sans é da Gravitype. Para uso comercial, a família precisa de licença.
- `ortus-design-system/` é a referência da marca (tokens, logos, componentes) e fica fora do lint e do TypeScript.
