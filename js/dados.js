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
