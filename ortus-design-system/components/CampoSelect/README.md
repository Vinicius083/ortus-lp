# CampoSelect

Select nativo com a seta da Ortus, para escolher uma opção numa lista curta.

**O que você passa:** `rotulo`, `ajuda`, `erro`, `opcoes` (textos ou `{ valor, rotulo, disabled }`), `placeholder` (primeira opção vazia, até a pessoa escolher) e os atributos de `<select>`. Também aceita `<option>` como filhos.

**Regras:**
- Use para até umas dez opções. Com duas ou três, prefira `Radio`, que mostra tudo de uma vez.
- Placeholder como pedido: "Escolha uma faixa".
- Mesma altura, borda, foco e erro do `CampoTexto`.
