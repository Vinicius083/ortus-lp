# Switch

Chave de liga e desliga, 40 × 24px, para algo que vale na hora.

**O que você passa:** `rotulo`, `ajuda`, `checked` / `defaultChecked`, `onChange`, `disabled`. Leitores de tela ouvem `role="switch"`.

**Regras:**
- Use quando a mudança vale sem botão de salvar ("Avisar quando faltar produto").
- O rótulo diz o que fica ligado, não "Ativar/Desativar".
- Ligado: trilho em `texto`, pino em `fundo`. Desligado: trilho em `fundo` com borda `borda`. Os cantos seguem `raio-controle`.
