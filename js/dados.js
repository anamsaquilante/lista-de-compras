/* =====================================================================
   DADOS FIXOS DO APP
   Aqui você edita: refeições, setores do mercado, ingredientes,
   receitas de exemplo.
   ===================================================================== */

/* Refeições do dia. O texto pode mudar; a chave (cafe, almoco...) não. */
const MEALS={cafe:'Café da manhã',almoco:'Almoço',lanche:'Lanche',jantar:'Jantar'};
const SECTIONS=['Hortifruti','Carnes, peixes e ovos','Laticínios','Mercearia','Outros'];

/* Ingredientes conhecidos, um por linha:  nome|unidade|setor
   unidade: g, ml ou un
   setor: posição na lista SECTIONS acima, começando em 0 */
const BASE=`Arroz integral|g|3
Arroz branco|g|3
Feijão carioca|g|3
Lentilha|g|3
Grão-de-bico|g|3
Macarrão integral|g|3
Aveia em flocos|g|3
Goma de tapioca|g|3
Pão integral (fatia)|un|3
Azeite|ml|3
Molho de tomate|g|3
Pasta de amendoim|g|3
Mel|g|3
Chia|g|3
Atum em lata (água)|g|3
Peito de frango|g|1
Patinho moído|g|1
Tilápia|g|1
Ovo|un|1
Leite integral|ml|2
Iogurte natural|g|2
Queijo minas frescal|g|2
Requeijão light|g|2
Banana|un|0
Maçã|un|0
Mamão|g|0
Morango|g|0
Abacate|g|0
Limão|un|0
Tomate|g|0
Cebola|g|0
Alho|g|0
Alface|g|0
Couve|g|0
Espinafre|g|0
Cenoura|g|0
Abobrinha|g|0
Abóbora|g|0
Brócolis|g|0
Pimentão|g|0
Batata-doce|g|0
Batata|g|0`;

/* Transforma um nome em código: "Feijão carioca" vira "feijao-carioca" */
const key=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60)||'item';

/* Monta a lista de ingredientes a partir do texto acima */
const baseIng={};BASE.split('\n').forEach(l=>{const[n,u,s]=l.split('|');baseIng[key(n)]={name:n,unit:u,sec:+s}});
const R=(name,meal,yieldN,list,steps)=>({name,meal,yield:yieldN,steps,made:0,example:true,items:list.split(';').map(x=>{const[n,q]=x.split(':');return{k:key(n),q:+q}})});

/* R(nome, refeição, rende quantas porções, 'Ingrediente:quantidade;...', preparo) */

/* Receitas de exemplo (usadas quando o app ainda não tem dados) */
const EXAMPLES={
'ex-aveia':R('Mingau de aveia com banana','cafe',1,'Aveia em flocos:40;Leite integral:200;Banana:1;Chia:5','Cozinhe a aveia no leite e finalize com banana e chia.'),
'ex-tapioca':R('Tapioca com ovo e queijo','cafe',1,'Goma de tapioca:60;Ovo:1;Queijo minas frescal:30;Tomate:40','Faça a tapioca e recheie com ovo mexido, queijo e tomate.'),
'ex-frango':R('Frango grelhado, arroz integral e feijão','almoco',4,'Peito de frango:500;Arroz integral:240;Feijão carioca:200;Brócolis:300;Cebola:100;Alho:12;Azeite:30','Cozinhe arroz e feijão, grelhe o frango e refogue o brócolis.'),
'ex-peixe':R('Tilápia assada com batata-doce','jantar',2,'Tilápia:300;Batata-doce:300;Abobrinha:200;Limão:1;Azeite:20','Tempere com limão e asse tudo na mesma forma.'),
'ex-omelete':R('Omelete de espinafre','jantar',1,'Ovo:2;Espinafre:60;Queijo minas frescal:30;Tomate:60;Azeite:5','Refogue o espinafre e junte aos ovos batidos.'),
'ex-iogurte':R('Iogurte com morango e aveia','lanche',1,'Iogurte natural:170;Morango:80;Aveia em flocos:20;Mel:10','Monte em camadas.')
};

/* =====================================================================
   DADOS DA PLANILHA (claudeeeeeeee.xlsx)
   Entram no app uma única vez, na primeira vez que ele abre.
   ===================================================================== */

/* Lista de compras do mês, uma linha por item:
   [nome, unidade, setor, quantidade]
   unidade: g, ml ou un   (2,5 kg de frango = 2500 g; 4 litros = 4000 ml)
   setor: 0 Hortifruti, 1 Carnes e ovos, 2 Laticínios, 3 Mercearia, 4 Outros
   Os itens com "un" que são pacote, caixa ou bandeja contam 1 por embalagem. */
const LISTA_PLANILHA = [
  ['Ovos',               'un', 1, 60],
  ['Peito de frango',    'g',  1, 2500],
  ['Carne moída',        'g',  1, 2000],
  ['Atum em lata',       'un', 3, 4],
  ['Iogurte natural',    'un', 2, 30],
  ['Pão de forma',       'un', 3, 2],
  ['Arroz',              'g',  3, 2000],
  ['Batata',             'g',  0, 3000],
  ['Rap10',              'un', 3, 1],
  ['Leite desnatado',    'ml', 2, 4000],
  ['Requeijão light',    'un', 2, 3],
  ['Polenguinho light',  'un', 2, 1],
  ['Cream cheese light', 'un', 2, 1],
  ['Café',               'un', 3, 1],
  ['Chia',               'un', 3, 1],
  ['Aveia',              'un', 3, 1],
  ['Grão de bico',       'un', 3, 1],
  ['Mamão',              'un', 0, 4],
  ['Morango',            'un', 0, 2],
  ['Banana',             'un', 0, 15],
  ['Cenoura',            'g',  0, 2000],
  ['Beterraba',          'un', 0, 4],
  ['Brócolis',           'un', 0, 4]
];

/* Receitas da planilha: [refeição, nome, o que leva (ou '')]
   Refeição: cafe, almoco, lanche ou jantar.
   Ficam sem quantidades; a lista de compras vem da LISTA_PLANILHA acima. */
const RECEITAS_PLANILHA = [
  ['cafe',   'Café, pão, ovo mexido e fruta',                  'café; pão; ovo mexido; fruta'],
  ['cafe',   'Mingau de aveia',                                ''],
  ['almoco', 'Arroz integral, feijão, peito de frango grelhado e salada', 'arroz integral; feijão; peito de frango grelhado; salada'],
  ['almoco', 'Purê de batata, carne moída e salada',           'purê de batata; carne moída; salada'],
  ['lanche', 'Banana, mel, aveia e canela',                    'banana; mel; aveia; canela'],
  ['lanche', 'Iogurte, morango e chia',                        'iogurte; morango; chia'],
  ['jantar', 'Pizza de rap 10',                                ''],
  ['jantar', 'Lanche de frango com requeijão',                 ''],
  ['jantar', 'Salada de grão de bico com atum e cream cheese', ''],
  ['jantar', 'Hamburger fit',                                  '']
];

/* =====================================================================
   MINGAUS (café da manhã)
   Entram no app uma única vez, junto com a planilha.
   ===================================================================== */

/* Ingredientes novos dos mingaus: [nome, unidade, setor]  (setor: 3 = Mercearia) */
const INGREDIENTES_MINGAUS = [
  ['Aveia em flocos',                'g',  3],
  ['Leite desnatado',                'ml', 2],
  ['Banana',                         'un', 0],
  ['Morango médio',                  'un', 0],
  ['Geleia de morango',              'g',  3],
  ['Barrinha de cereal de morango',  'un', 3],
  ['Chocolate em pó',                'g',  3],
  ['Bolacha maizena',                'un', 3],
  ['Leite em pó',                    'g',  3],
  ['Bebida proteica capuccino',      'un', 3],
  ['Biscoito Teens',                 'g',  3],
  ['Biscoito Belvita cacau',         'un', 3],
  ['Doce de leite',                  'g',  3],
  ['Biscoito de chocolate',          'un', 3]
];

/* Cada mingau: nome, ingredientes [nome, quantidade na unidade acima],
   o que é "a gosto" ou opcional (texto) e o passo a passo.
   As colheres de sopa viraram gramas (2 col. de aveia = 20 g, 1 col. de pó = 10 g, 1 col. de doce = 20 g). */
const MINGAUS = [
  {
    nome: 'Mingau de morango',
    itens: [['Aveia em flocos', 20], ['Leite desnatado', 200], ['Morango médio', 10], ['Geleia de morango', 20], ['Barrinha de cereal de morango', 1]],
    agosto: 'Stevia a gosto.',
    passos: [
      'Amasse 5 morangos até formar uma geleia e separe o resto.',
      'Misture a aveia, o leite, a stevia e os morangos amassados.',
      'Leve ao fogo até engrossar.',
      'Monte com a barrinha, os 5 morangos separados e a geleia.'
    ]
  },
  {
    nome: 'Mingau de pavê',
    itens: [['Aveia em flocos', 20], ['Leite desnatado', 200], ['Chocolate em pó', 10], ['Bolacha maizena', 4], ['Leite em pó', 10]],
    agosto: 'Adoçante a gosto.',
    passos: [
      'Prepare o mingau com o chocolate e reserve metade.',
      'Triture 3 bolachas no mingau separado.',
      'Coloque o restante do mingau por cima.',
      'Faça uma pastinha com o leite em pó e água.',
      'Monte o mingau com a última bolacha maizena triturada por cima.'
    ]
  },
  {
    nome: 'Mingau de capuccino',
    itens: [['Aveia em flocos', 20], ['Bebida proteica capuccino', 1], ['Biscoito Teens', 5], ['Biscoito Belvita cacau', 3], ['Banana', 0.5], ['Leite em pó', 10]],
    agosto: '',
    passos: [
      'Prepare o mingau e reserve.',
      'Monte com a banana, os biscoitos e o leite em pó por cima.'
    ]
  },
  {
    nome: 'Mingau de banoffe',
    itens: [['Banana', 1], ['Aveia em flocos', 20], ['Doce de leite', 20], ['Bolacha maizena', 4]],
    agosto: 'Canela a gosto. Opcional: 1 col. de sopa de iogurte grego desnatado.',
    passos: [
      'Prepare o mingau com metade da banana (adicione água se necessário) e separe a outra metade.',
      'Triture as bolachas maizena.',
      'Monte o mingau com a outra metade da banana picada, o doce de leite, as bolachas e a canela.',
      'Se quiser o iogurte, misture algumas gotas de essência de baunilha.'
    ]
  },
  {
    nome: 'Mingau de chocolate',
    itens: [['Aveia em flocos', 20], ['Leite desnatado', 200], ['Chocolate em pó', 20], ['Leite em pó', 10], ['Biscoito de chocolate', 1]],
    agosto: '',
    passos: [
      'Misture a aveia, 1 col. de chocolate e o leite.',
      'Prepare o mingau e reserve.',
      'Misture 1 col. de chocolate e o leite em pó, adicione água até formar uma pastinha.',
      'Monte o mingau com a cobertura de chocolate e o biscoito.'
    ]
  }
];

/* =====================================================================
   RECEITAS DA PLANILHA, COM INGREDIENTES E PREPARO
   Cada receita é para 1 PORÇÃO e foi pensada para o dia somar menos de
   1400 kcal (café + almoço + lanche + jantar). As quantidades dos
   ingredientes de peso estão CRUAS. A chave (planilha-1...) é a ordem
   das receitas em RECEITAS_PLANILHA.
   ===================================================================== */

/* Ingredientes novos: [nome, unidade, setor]  (setor: 2 = Laticínios, 3 = Mercearia) */
const INGREDIENTES_DETALHES = [
  ['Chia em grãos',         'g',  3],
  ['Requeijão light (g)',   'g',  2],
  ['Cream cheese light (g)','g',  2],
  ['Grão-de-bico cozido',   'g',  3],
  ['Muçarela light',        'g',  2]
];

/* itens: [nome, quantidade]   agosto: o que é "a gosto"   passos: modo de preparo */
const DETALHES = {
  'planilha-1': {
    itens: [['Pão de forma', 2], ['Ovos', 2], ['Mamão', 0.5]],
    agosto: 'Café sem açúcar (ou com adoçante) e uma pitada de sal. Dá para trocar o mamão por outra fruta.',
    passos: [
      'Bata os ovos com uma pitada de sal.',
      'Aqueça uma frigideira antiaderente em fogo baixo e mexa os ovos até firmarem.',
      'Toste o pão.',
      'Sirva com meio mamão em pedaços e o café.'
    ]
  },
  'planilha-2': {
    itens: [['Aveia em flocos', 30], ['Leite desnatado', 200], ['Banana', 1]],
    agosto: 'Canela e adoçante a gosto.',
    passos: [
      'Leve a aveia e o leite ao fogo baixo, mexendo, por uns 5 minutos até engrossar.',
      'Amasse metade da banana e misture no mingau.',
      'Sirva com a outra metade da banana em rodelas e canela por cima.'
    ]
  },
  'planilha-3': {
    itens: [['Arroz', 40], ['Feijão carioca', 30], ['Peito de frango', 120], ['Tomate', 80], ['Alface', 40], ['Cenoura', 40], ['Azeite', 5]],
    agosto: 'Alho, sal, limão e ervas a gosto. Use arroz integral.',
    passos: [
      'Cozinhe o arroz integral (40 g crus rendem uns 4 colheres de sopa cozidas).',
      'Cozinhe o feijão e tempere com alho (30 g crus rendem mais ou menos uma concha).',
      'Tempere o frango com alho, sal e limão. Grelhe em frigideira antiaderente, uns 4 a 5 minutos de cada lado, até ficar bem cozido.',
      'Monte a salada com tomate, alface e cenoura ralada e tempere com o azeite e limão.'
    ]
  },
  'planilha-4': {
    itens: [['Batata', 200], ['Carne moída', 100], ['Leite desnatado', 50], ['Cebola', 30], ['Tomate', 80], ['Alface', 40], ['Azeite', 5]],
    agosto: 'Alho, sal, salsinha e pimenta a gosto.',
    passos: [
      'Cozinhe a batata em água com sal até ficar bem macia (uns 15 a 20 minutos).',
      'Escorra e amasse ainda quente, juntando o leite morno aos poucos até formar um purê.',
      'Refogue a cebola e o alho no azeite, junte a carne moída e mexa até dourar. Acerte o sal.',
      'Sirva o purê com a carne e a salada de tomate e alface.'
    ]
  },
  'planilha-5': {
    itens: [['Banana', 1], ['Mel', 7], ['Aveia em flocos', 15]],
    agosto: 'Canela a gosto.',
    passos: [
      'Corte a banana em rodelas.',
      'Regue com o mel e salpique a aveia e a canela.',
      'Se quiser, aqueça 30 segundos no micro-ondas.'
    ]
  },
  'planilha-6': {
    itens: [['Iogurte natural', 1], ['Morango médio', 5], ['Chia em grãos', 10]],
    agosto: 'Adoçante a gosto.',
    passos: [
      'Corte os morangos em pedaços.',
      'Misture a chia no iogurte e deixe uns 5 minutos para ela hidratar.',
      'Coloque os morangos por cima.'
    ]
  },
  'planilha-7': {
    itens: [['Rap10', 1], ['Molho de tomate', 30], ['Muçarela light', 30], ['Peito de frango', 50], ['Tomate', 40]],
    agosto: 'Orégano a gosto. O frango é opcional (use já cozido e desfiado).',
    passos: [
      'Abra o Rap10 e espalhe o molho de tomate.',
      'Cubra com o frango desfiado, o tomate em fatias finas, a muçarela e o orégano.',
      'Leve à frigideira antiaderente em fogo baixo, tampada, até o queijo derreter. No forno, uns 10 minutos a 180 °C.'
    ]
  },
  'planilha-8': {
    itens: [['Pão de forma', 2], ['Peito de frango', 80], ['Requeijão light (g)', 15], ['Cenoura', 30], ['Alface', 20]],
    agosto: 'Sal, cheiro-verde e limão a gosto.',
    passos: [
      'Cozinhe o frango, desfie e deixe esfriar.',
      'Misture o frango com o requeijão light e a cenoura ralada. Tempere.',
      'Recheie o pão com a pasta e a alface.'
    ]
  },
  'planilha-9': {
    itens: [['Grão-de-bico cozido', 100], ['Atum em lata', 0.5], ['Cream cheese light (g)', 20], ['Tomate', 80], ['Cebola', 20], ['Cenoura', 30], ['Azeite', 5]],
    agosto: 'Limão, cheiro-verde, sal e pimenta a gosto. Use atum em água.',
    passos: [
      'Escorra o grão-de-bico e o atum.',
      'Misture com o tomate picado, a cebola em cubinhos e a cenoura ralada.',
      'Junte o cream cheese e mexa até ficar cremoso.',
      'Tempere com azeite, limão, sal e cheiro-verde. Se der, deixe 30 minutos na geladeira.'
    ]
  },
  'planilha-10': {
    itens: [['Carne moída', 120], ['Aveia em flocos', 10], ['Ovos', 0.5], ['Cebola', 20], ['Batata', 100], ['Alface', 30], ['Tomate', 50]],
    agosto: 'Alho, salsinha, cebolinha, orégano, sal e pimenta a gosto. Para fazer vários de uma vez, multiplique tudo e use 1 ovo a cada 2 hambúrgueres. Dá para congelar crus.',
    passos: [
      'Misture a carne com a cebola picada, o alho, a aveia, o ovo e os temperos.',
      'Modele o hambúrguer.',
      'Grelhe em frigideira antiaderente, uns 3 minutos de cada lado, ou asse a 200 °C por uns 20 minutos.',
      'Asse a batata em cubos ou rodelas no forno (ou na airfryer) até dourar.',
      'Sirva com a salada de alface e tomate.'
    ]
  }
};

/* =====================================================================
   LISTA x RECEITAS
   Estes itens da planilha já são calculados pelas receitas (quantas
   porções você planeja no mês). Por isso NÃO entram como item avulso na
   lista de compras: senão seriam contados duas vezes. O ingrediente
   continua existindo, só não vira quantidade fixa.
   ===================================================================== */
const COBERTOS_PELAS_RECEITAS = ['Pão de forma', 'Ovos', 'Peito de frango', 'Carne moída', 'Atum em lata', 'Iogurte natural', 'Arroz', 'Batata', 'Rap10', 'Leite desnatado', 'Mamão', 'Banana', 'Cenoura'];

/* =====================================================================
   EMBALAGENS
   Itens que você compra em pacote com várias unidades. A receita conta
   a unidade (1 Rap10, 2 fatias) e a lista de compras mostra em PACOTES.
   Formato:  código do ingrediente: quantas unidades vêm no pacote
   ===================================================================== */
const PACOTE = {
  'rap10': 9,          // 9 Rap10 por pacote
  'pao-de-forma': 15   // 15 fatias por pacote
};
