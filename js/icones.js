/* =====================================================================
   ÍCONES
   ===================================================================== */

/* Emoji de cada ingrediente:  ['emoji', 'palavras do código separadas por |']
   Para um ingrediente novo, acrescente uma linha. Sem correspondência, vira 🛒 */
const EMOJI=[
  ['🌱','chia'],
  ['🍯','doce-de-leite|geleia'],
  ['🍪','bolacha|biscoito'],
  ['🍫','barrinha|chocolate'],
  ['🥤','bebida-proteica'],
  ['🥕','cenoura'],
  ['🟣','beterraba'],
  ['☕','cafe'],
  ['🌯','rap10'],
  ['🥦','brocolis'],
  ['🥬','alface|couve|espinafre'],
  ['🥒','abobrinha|pepino'],
  ['🫑','pimentao'],
  ['🍅','tomate|molho'],
  ['🧅','cebola'],
  ['🧄','alho'],
  ['🍠','batata-doce'],
  ['🥔','batata'],
  ['🎃','abobora'],
  ['🍌','banana'],
  ['🍎','maca'],
  ['🍓','morango'],
  ['🥑','abacate'],
  ['🍋','limao'],
  ['🍈','mamao'],
  ['🥛','leite'],
  ['🥚','ovo'],
  ['🍗','frango|peito'],
  ['🥩','patinho|carne|porco'],
  ['🐟','tilapia|peixe|atum|salmao|sardinha'],
  ['🧀','queijo|requeijao|cream-cheese|polenguinho|mucarela'],
  ['🥣','iogurte|aveia'],
  ['🍚','arroz'],
  ['🫘','feijao|lentilha|grao'],
  ['🍝','macarrao'],
  ['🍞','pao'],
  ['🫓','goma|farinha'],
  ['🫒','azeite|oleo'],
  ['🥜','pasta-de-amendoim'],
  ['🍯','mel']
];

/* Descobre o emoji pelo código do ingrediente */
const iconOf=k=>(EMOJI.find(([,r])=>new RegExp('(^|-)('+r+')s?(-|$)').test(k))||['🛒'])[0];
