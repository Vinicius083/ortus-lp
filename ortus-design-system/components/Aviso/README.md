# Aviso

Faixa de aviso dentro da página, com ícone, título, mensagem e uma ação opcional.

**O que você passa:** `tom` (`info` padrão, `sucesso`, `atencao`, `erro`), `titulo`, `children` (a mensagem), `acao` (um `LinkAcao`) e `onFechar` (mostra o botão de fechar).

**Regras:**
- Título diz o que aconteceu, a mensagem diz o próximo passo e o prazo: "Recebemos sua mensagem. Até as 16h você tem retorno."
- Sem "Infelizmente" e sem "Em breve". Erro explica o que fazer: "A conexão caiu. Seus dados continuam aqui: tente de novo."
- Cada tom tem forma própria de ícone (círculo para info e sucesso, triângulo para atenção, quadrado para erro) e uma palavra para leitores de tela.
- `erro` e `atencao` são anunciados na hora (`role="alert"`); `info` e `sucesso` com calma (`role="status"`).
- Fundo chapado no tom, sem borda lateral colorida.
