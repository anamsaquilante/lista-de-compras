# Feira do mês

App de planejamento de refeições e lista de compras por necessidade, com visual creme, contornos marrons e cartões arredondados.

## O que faz

- Plano mensal por porções de cada receita (café da manhã, almoço, lanche e jantar)
- Lista de compras (não é mensal): o que acabou na despensa (quantidade 0; repõe a quantidade definida em "repor"), mais o que as receitas planejadas no mês de hoje pedem e a despensa não cobre, mais itens avulsos
- Rap10 e pão de forma são comprados em pacotes (`PACOTE`, em `js/dados.js`)
- "Fiz 1 porção" desconta os ingredientes da despensa
- Filtro por refeição (café da manhã, almoço, lanche, jantar) nas telas Plano e Receitas

## Como abrir

Abra o `index.html` no navegador, mantendo as pastas juntas. Não precisa instalar nada.

## Onde os dados ficam

Esta versão salva no próprio navegador (`localStorage`). A versão publicada no Claude tem os dados dela, separados destes.

## Estrutura

```
index.html       entrada: abre a tela Compras
compras.html     tela Compras
despensa.html    tela Despensa
plano.html       tela Plano
receitas.html    tela Receitas
css/style.css    visual das 4 telas
js/dados.js      ingredientes, receitas de exemplo
js/icones.js     emoji de cada ingrediente
js/base.js       salvamento e contas
js/app.js        cliques, formulários e carregamento
js/telas/        o que cada tela faz (um arquivo por tela)
```

## Onde mexer

| Quero mudar | Arquivo |
| --- | --- |
| Textos, botões e ordem das coisas numa tela | o `.html` da tela |
| Desenho de um cartão | o `<template>` no fim do `.html` da tela |
| Cores e fonte | `css/style.css`, seção 1 |
| Ingredientes | `js/dados.js` |
| Emoji de um ingrediente | `js/icones.js` |

O topo e as abas se repetem nos 4 arquivos `.html`: ao mudar um deles, mude nos outros também.

Não apague os atributos `id`, `data-a`, `data-campo`, `data-refeicao` e `data-secao`: o JavaScript usa esses nomes para achar cada parte.

Formato dos dados:

- `recipes/<id>`: `name`, `meal`, `yield`, `steps`, `made`, `items[{k,q}]`
- `pantry/<ingrediente>`: `qty`
- `plan/<AAAA-MM>`: `items{receita:{times,done}}`, `bought{}`, `extra{}`, `skip{}`
- `ing/<ingrediente>`: `name`, `unit`, `sec`

## Limites

- O plano é para uma pessoa e conta porções no mês, sem calendário por dia.
