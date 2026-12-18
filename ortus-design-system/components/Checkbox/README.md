# Checkbox

Caixa de marcar de 20px, para escolher vários itens de uma lista.

**O que você passa:** `rotulo` (ou `children`), `ajuda` (linha embaixo do texto), `checked` / `defaultChecked`, `onChange`, `indeterminado` (parte dos itens marcados), `disabled` e os atributos de `<input>`. Para agrupar, use `GrupoEscolhas` com `rotulo`.

**Regras:**
- Marcado em `texto`, com o check em `fundo`. O laranja não entra aqui: ele fica para a ação principal.
- O texto do item é a coisa que se escolhe ("Estoque"), não uma frase de instrução.
- Para ligar algo na hora, sem botão de salvar, use `Switch`.
