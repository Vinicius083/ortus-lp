# Card

Card de conteúdo em `superficie`, com cantos `raio-card`.

**O que você passa:** `rotulo` (caixa-alta, acima do título), `titulo` (estilo `interface-titulo`), `children` (texto ou qualquer conteúdo), `acoes` (botões no pé), `contorno` (versão sobre `fundo` com borda `linha`) e `as` (elemento raiz, padrão `article`).

**Regras:**
- Uma ideia por card, como nas peças da marca: título concreto e frase curta.
- Use `contorno` quando o card fica sobre uma superfície, ou em grades de opções.
- No máximo uma ação `fill` + `destaque` por card. As outras ficam em `stroke`.
- Padding de `espaco-4` e espaço interno de `espaco-2`. Sem sombra: o card se separa pela cor da superfície ou pela linha.
