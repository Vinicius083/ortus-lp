# CampoTexto

Campo de texto de uma linha, com rótulo, ajuda e erro.

**O que você passa:** `rotulo`, `ajuda`, `erro` e todos os atributos de `<input>` (`type`, `value`, `onChange`, `placeholder`, `required`, `disabled`...). Sem `id`, ele gera um para ligar rótulo, ajuda e erro ao campo.

**Regras:**
- O rótulo sempre aparece. O placeholder é exemplo ("Ex.: Padaria Sol Nascente"), não substitui o rótulo.
- `erro` diz o que fazer, não só o que deu errado: "Falta o domínio. Ex.: contato@empresa.com.br". Ele marca o campo com `aria-invalid` e borda `erro`.
- A ajuda fica abaixo, em `legenda`, curta e com ponto final.
- 48px de altura, texto `interface`, borda `borda`, foco com borda e anel `foco`.
