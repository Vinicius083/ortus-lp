# Toast

Aviso passageiro no canto da tela, sempre no tema oposto ao da página.

**O que você passa:** `tom` (`info`, `sucesso`, `atencao`, `erro`), `titulo`, `children`, `acao` (um `LinkAcao`, como "Desfazer"), `onFechar` e `tema` (força `dia` ou `madrugada`; por padrão ele pega o oposto do tema em volta e acompanha a troca de tema). Empilhe dentro de `RegiaoToasts`, fixa no canto inferior direito com `aria-live`; `fixa={false}` deixa a pilha no fluxo.

**Regras:**
- Use para confirmar algo que a pessoa acabou de fazer ("Pedido salvo.") ou para uma falha que não trava a tela. O que exige decisão vai num `Aviso`, não num toast.
- Uma frase de título, uma de mensagem. A ação, quando houver, é curta: "Desfazer", "Tentar de novo".
- Some sozinho depois de uns 5 segundos, menos quando tem ação ou é `erro`: esses esperam a pessoa fechar. O tempo fica no seu código.
- Entra subindo 8px em 240ms; com redução de movimento, aparece direto.
