# Feira do mês

App de planejamento de refeições e lista de compras mensal, com visual 8 bits em roxo escuro e cinza.

## O que faz

- Plano mensal por porções de cada receita (café da manhã, almoço, lanche e jantar)
- Média de kcal por refeição
- Lista de compras: o que o mês pede menos o que há na despensa, mais itens avulsos
- "Fiz 1 porção" desconta os ingredientes da despensa
- Sugestões de receitas parecidas com as que você já fez

## Como abrir

Abra o `index.html` no navegador. Não precisa instalar nada.

## Onde os dados ficam

| Onde o app roda | Dados | Ideias novas do Claude |
| --- | --- | --- |
| Publicado como artifact no Claude | Salvos na conta | Disponível |
| `index.html` aberto fora do Claude | Salvos só neste navegador (`localStorage`) | Indisponível |

Os dados de um não aparecem no outro. Fora do Claude, o app avisa que está sem conexão com o armazenamento.

## Estrutura

Tudo está em um único arquivo, `index.html` (HTML, CSS e JavaScript). As fontes vêm do Google Fonts.

Formato dos dados:

- `recipes/<id>`: `name`, `meal`, `yield`, `steps`, `made`, `items[{k,q}]`
- `pantry/<ingrediente>`: `qty`
- `plan/<AAAA-MM>`: `items{receita:{times,done}}`, `bought{}`, `extra{}`, `skip{}`
- `ing/<ingrediente>`: `name`, `unit`, `kcal`, `sec`

## Limites

- As kcal são valores aproximados, sem fonte conferida. Compare com os rótulos ou com a tabela TACO.
- O plano é para uma pessoa e conta porções no mês, sem calendário por dia.
