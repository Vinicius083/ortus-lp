# Radio

Botão de rádio de 20px, para escolher uma opção entre poucas.

**O que você passa:** `rotulo`, `ajuda`, `name` (o mesmo em todo o grupo), `value`, `checked` / `defaultChecked`, `onChange`, `disabled`. Agrupe com `GrupoEscolhas`, que dá o `fieldset` e a legenda em `rotulo`.

**Regras:**
- De duas a cinco opções, todas visíveis. Mais do que isso, use `CampoSelect`.
- Deixe uma opção marcada quando houver um padrão razoável.
- Marcado em `texto`; foco com anel `foco`.
