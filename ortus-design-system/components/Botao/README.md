# Botao

Botão de ação em `fill` ou `stroke`, com o glow de Primeiro Sol no hover do fill laranja.

**Quando usar:** para a ação que a pessoa vai tomar agora ("Vamos conversar", "Salvar pedido"). Para navegar sem agir, prefira um link; com `href`, o Botao vira um link com cara de botão.

**O que você passa:** `children` (o texto, curto, verbo primeiro), `variante` (`fill` padrão ou `stroke`), `tom` (`destaque` padrão ou `neutro`), `tamanho` (`p` 32px, `m` 40px, `g` 48px), `iconeInicio` / `iconeFim` (16px, em `currentColor`), `larguraTotal`, `href`, `disabled` e os atributos de botão de sempre.

**Hover:**
- Só o `fill` + `destaque` acende o `brilho`. Os `neutro` e os `stroke` não acendem. O brilho são camadas de Primeiro Sol sem deslocamento, que iluminam por igual para todos os lados. Não é sombra: não cai para baixo nem para um lado.
- O `stroke` vira fill com a própria cor a 15% e a borda some: laranja em `destaque-15`, neutro em `contraste-15` (preto no Dia, branco no Madrugada). O texto fica em `texto`.
- O `fill` laranja mantém a cor, com texto e ícones em `dia-5`, e só ganha o brilho.
- Desabilitado não acende. Com redução de movimento ligada, o brilho aparece sem transição.

**Regras:**
- Um `fill` + `destaque` por tela, na ação que importa. As outras ações ficam em `neutro` ou `stroke`.
- O texto sai em caixa-alta, estilo `rotulo`. Escreva em caixa normal no código ("Vamos conversar"), o CSS faz o resto.
- Sem "Clique aqui" e sem exclamação. Diga o que acontece: "Agendar visita técnica".
- Foco de teclado: anel `foco` de 2px com 2px de folga.
- `data-forcar="hover"` mostra o estado de hover parado. É só para documentação e testes.
