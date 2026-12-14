/* =====================================================================
   ÍCONES EM PIXEL ART (estilo Stardew Valley)
   Cada desenho é uma grade de 12x12 letras. Cada letra é uma cor da PALETA.
   "." = vazio. Para criar um desenho novo, copie um e troque as letras.
   ===================================================================== */

/* Cores: uma letra = uma cor. Mude aqui para mudar em todos os desenhos */
const PALETA = {
  k:'#2b4547',            /* contorno (verde-petróleo escuro) */
  r:'#d8452c', R:'#a52a1c', /* vermelho / vermelho escuro */
  o:'#f0902e', O:'#c06418', /* laranja */
  y:'#f4d548', Y:'#c9a02a', /* amarelo */
  g:'#6bb23c', G:'#3f7d2a', /* verde */
  b:'#9a6334', B:'#6b3f1d', /* marrom */
  t:'#e0b068',              /* massa / pão */
  w:'#fff6e0', c:'#f2dcae', /* branco / creme */
  l:'#c9c3b4', s:'#8f8a80', /* cinza */
  u:'#5a8fd0', U:'#3a64a0', /* azul */
  p:'#8a3a7a', P:'#5a1f55', /* roxo */
  n:'#f08a9a'               /* rosa */
};

/* Os desenhos. Cada linha tem exatamente 12 letras. */
const SPRITES = {
  maca: [
    '.....kk.....','....kgGk....','..kkkkkkkk..','.krrrrrrrrk.',
    '.krwwrrrrrk.','.krwrrrrrRk.','.krrrrrrrRk.','.krrrrrrrRk.',
    '..krrrrrRk..','..kkrrrRkk..','....kkkk....','............'],
  tomate: [
    '............','....kgkg....','...kkgGkk...','..krrrrrrk..',
    '.krwwrrrrrk.','.krwrrrrrrk.','.krrrrrrrRk.','.krrrrrrrRk.',
    '..krrrrrRk..','...kkkkkk...','............','............'],
  cenoura: [
    '......kgk...','.....kgGgk..','.....kkokk..','....koooOk..',
    '....kooOOk..','....koooOk..','....kooOk...','...koooOk...',
    '...kooOk....','...kooOk....','...kOOk.....','....kk......'],
  banana: [
    '........kk..','........kyk.','........kyYk','.......kyyYk',
    '......kyyyYk','.k...kyyyYk.','.kk.kyyyYk..','.kykyyyYYk..',
    '..kyyyYYk...','...kyYYkk...','....kkk.....','............'],
  pote: [
    '...kkkkkk...','...kBBBBk...','..kkkkkkkk..','..kcccccck..',
    '..kyyyyyyk..','..kywyyyyk..','..kywyyyYk..','..kyyyyyYk..',
    '..kyyyyyYk..','..kyyyyYYk..','..kkkkkkkk..','............'],
  bolacha: [
    '............','...kkkkkk...','..kttttttk..','.kttBttttbk.',
    '.ktttttBttk.','.kttBtttttk.','.ktttttBttk.','.kbttBtttbk.',
    '..kbtttbbk..','...kkkkkk...','............','............'],
  barra: [
    '............','.kkkkkkkkkk.','.kBBBkBBBBk.','.kBbBkBbBBk.',
    '.kBBBkBBBBk.','.kkkkkkkkkk.','.kBBBkBBBBk.','.kBbBkBbBBk.',
    '.kBBBkBBBBk.','.kkkkkkkkkk.','............','............'],
  garrafa: [
    '....kkkk....','....kBBk....','....kwwk....','...kuuuuk...',
    '..kuuuuuuk..','..kuwwwuuk..','..kuwkkwuk..','..kuwwwuuk..',
    '..kuuuuuuk..','..kuuuuUuk..','..kkkkkkkk..','............'],
  cafe: [
    '....l..l....','.....l..l...','............','.kkkkkkkk...',
    '.kBbBBbBkkk.','.kwwwwwwk.k.','.kwwwwwwk.k.','.kwwwwwwkk..',
    '..kwwwwwk...','..kkkkkkk...','............','............'],
  rap10: [
    '............','............','...kkkkkk...','..kttttttk..',
    '.kttttttttk.','.kcccccccck.','.kgrgyrgrgk.','.kttttttttk.',
    '..kttttttk..','...kkkkkk...','............','............'],
  brocolis: [
    '............','...kkk.kk...','..kgggkggk..','.kgGgggggGgk',
    '.kggggGgggk.','..kkggggkk..','....kggk....','....kggk....',
    '....kggk....','.....kk.....','............','............'],
  folha: [
    '............','............','......kkkk..','....kkgggGk.',
    '...kgggggGk.','..kggGgggGk.','..kgGggggkk.','.kgGgggkkk..',
    '.kGgggkk....','kkgkkk......','k.k.........','............'],
  pepino: [
    '............','............','............','...kkkkkkk..',
    '.kkgggggGggk','kggwgggggGgk','kggggggGGggk','.kkgggggggk.',
    '...kkkkkkk..','............','............','............'],
  cebola: [
    '............','.....kk.....','.....kyk....','....kyYk....',
    '...kkyykk...','..kpnnnnpk..','.kpnnnnnnpk.','.kpnpnnpnpk.',
    '.kpnpnnpnpk.','..kpnnnnpk..','...kkkkkk...','............'],
  alho: [
    '............','.....kk.....','.....kwk....','....kwwk....',
    '...kwwwwk...','..kwwcwwwk..','.kwwcwwcwwk.','.kwcwwwcwwk.',
    '.kwcwwwcwwk.','..kwwwwwwk..','...kkkkkk...','............'],
  batata: [
    '............','............','...kkkkkk...','.kkttttttkk.',
    'kttttbtttttk','ktttttttbttk','kttbtttttttk','.kktttttbkk.',
    '...kkkkkk...','............','............','............'],
  abobora: [
    '............','.....kk.....','.....kgk....','..kkkkkkkk..',
    '.kooOooOooOk','kooOooOoooOk','kooOooOoooOk','kooOooOoooOk',
    '.kooOooOooOk','..kkkkkkkk..','............','............'],
  abacate: [
    '............','....kkkk....','...kGGGGk...','..kGyyyyGk..',
    '.kGyyyyyyGk.','.kGyyBByyGk.','.kGyyBBByGk.','.kGyyyBByGk.',
    '..kGyyyyGk..','...kkkkkk...','............','............'],
  limao: [
    '............','............','....kkkk....','..kkyyyykk..',
    '.kyyYyyyyYk.','kyyyyyyyyyyk','kyyyyyyyyyYk','.kyyyyyyyYk.',
    '..kkYYYYkk..','....kkkk....','............','............'],
  mamao: [
    '............','............','...kkkkkk...','..kooooooOk.',
    '.kooyyyyooOk','.koyyBByyyOk','.kooyyyyooOk','..kooooooOk.',
    '...kkkkkk...','............','............','............'],
  morango: [
    '............','...kkgGkk...','..kgggGggk..','..krrrrrrk..',
    '.krryrrryrk.','.krrrrrrrrk.','.kryrrrrrRk.','..krrrryrk..',
    '...krrrRk...','.....kk.....','............','............'],
  leite: [
    '............','....kkkk....','...kuuuuk...','..kwwwwwwk..',
    '..kwwwwwwk..','..kwuuuuwk..','..kwuwwuwk..','..kwuuuuwk..',
    '..kwwwwwwk..','..kwwwwwlk..','..kkkkkkkk..','............'],
  ovo: [
    '............','............','....kkkk....','...kccccck..',
    '..kcwcccccck','..kcwcccccck','..kccccccttk','..kccccccttk',
    '...kcccttk..','....kkkkk...','............','............'],
  frango: [
    '............','....kkkkk...','...kttttttk.','..kttwtttbk.',
    '..ktttttttbk','..kttttttbk.','...kttttbk..','....kcck....',
    '...kcwwk....','..kcckkcck..','...kk..kk...','............'],
  carne: [
    '............','............','..kkkkkkk...','.krrrnnrrrk.',
    'krrnnnnrrrrk','krrnnnnnrrRk','krrrnnnrrrRk','.krrrrrrrRk.',
    '..kkkkkkkk..','............','............','............'],
  peixe: [
    '............','............','............','....kkkk..k.',
    '..kkuuuukkuk','.kuuuuuuuuuk','kuukuuuuUuuk','.kuuuuuuuuuk',
    '..kkwwwwkkuk','....kkkk..k.','............','............'],
  queijo: [
    '............','............','............','......kkkkk.',
    '....kkyyyyk.','..kkyyyyyyk.','.kyyyBByyyYk','kyyyyyyyyyYk',
    'kYYYYYYYYYYk','.kkkkkkkkkk.','............','............'],
  tigela: [
    '............','............','............','....wwww....',
    '..wwwwwwww..','.kkkkkkkkkk.','.kuuuuuuuuk.','.kuuuuuuuuk.',
    '..kuuuuuuk..','...kkkkkk...','............','............'],
  pao: [
    '............','..kkkkkkkk..','.kttttttttk.','kttttttttttk',
    'ktcccccccctk','.kcccccccck.','.kcccccccck.','.kcccccccck.',
    '.kcccccccck.','.kkkkkkkkkk.','............','............'],
  saco: [
    '............','...k.kk.k...','..kkwwwwkk..','..kwwwwwwk..',
    '.kwwwwwwwwk.','.kwwuuuuwwk.','.kwwuwwuwwk.','.kwwuuuuwwk.',
    '.kwwwwwwwwk.','.kllllllllk.','..kkkkkkkk..','............'],
  broto: [
    '............','....gg.gg...','...gGggGg...','....gGGg....',
    '.....gg.....','.....gg.....','..kkkkkkkk..','.kBbBBbBBbk.',
    '.kBBbBBBbBk.','..kBBBBBBk..','...kkkkkk...','............'],
  cesta: [
    '............','............','....kkkk....','...k....k...',
    '...k....k...','.kkkkkkkkkk.','.kttbttbttk.','.kbttbttbtk.',
    '..kttbttbk..','..kkkkkkkk..','............','............']
};

/* Qual desenho (e quais trocas de cor) cada ingrediente usa.
   ['desenho', {trocas de cor}, 'palavras do código separadas por |'] */
const ICONES = [
  ['broto',   {},                         'chia'],
  ['pote',    {y:'t',Y:'b'},              'doce-de-leite|pasta-de-amendoim'],
  ['pote',    {y:'r',Y:'R'},              'geleia'],
  ['pote',    {},                         'mel'],
  ['bolacha', {},                         'bolacha|biscoito'],
  ['barra',   {},                         'barrinha|chocolate'],
  ['garrafa', {},                         'bebida-proteica'],
  ['cenoura', {},                         'cenoura'],
  ['maca',    {r:'p',R:'P',w:'n'},        'beterraba'],
  ['cafe',    {},                         'cafe'],
  ['rap10',   {},                         'rap10'],
  ['brocolis',{},                         'brocolis'],
  ['folha',   {},                         'alface|couve|espinafre'],
  ['pepino',  {},                         'abobrinha|pepino'],
  ['maca',    {r:'y',R:'Y',w:'w'},        'pimentao'],
  ['tomate',  {},                         'tomate|molho'],
  ['cebola',  {},                         'cebola'],
  ['alho',    {},                         'alho'],
  ['batata',  {t:'p',b:'P'},              'batata-doce'],
  ['batata',  {},                         'batata'],
  ['abobora', {},                         'abobora'],
  ['banana',  {},                         'banana'],
  ['maca',    {},                         'maca'],
  ['morango', {},                         'morango'],
  ['abacate', {},                         'abacate'],
  ['limao',   {},                         'limao'],
  ['mamao',   {},                         'mamao'],
  ['leite',   {},                         'leite'],
  ['ovo',     {},                         'ovo'],
  ['frango',  {},                         'frango|peito'],
  ['carne',   {},                         'patinho|carne|porco'],
  ['peixe',   {},                         'tilapia|peixe|atum|salmao|sardinha'],
  ['queijo',  {},                         'queijo|requeijao|cream-cheese|polenguinho|mucarela'],
  ['tigela',  {},                         'iogurte'],
  ['tigela',  {w:'t'},                    'aveia'],
  ['tigela',  {},                         'arroz'],
  ['tigela',  {w:'B'},                    'feijao|lentilha|grao'],
  ['tigela',  {w:'y'},                    'macarrao'],
  ['pao',     {},                         'pao'],
  ['saco',    {},                         'goma|farinha'],
  ['pote',    {y:'g',Y:'G'},              'azeite|oleo']
];

/* Transforma um desenho em imagem SVG (cada letra vira um quadradinho) */
const pixelSvg = (nome, trocas = {}) => {
  const grade = SPRITES[nome] || SPRITES.cesta;
  let rects = '';
  grade.forEach((linha, y) => [...linha].forEach((ch, x) => {
    if (ch === '.') return;
    const cor = PALETA[trocas[ch] || ch];
    if (cor) rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${cor}"/>`;
  }));
  return `<svg viewBox="0 0 12 12" width="36" height="36" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
};

/* Descobre o ícone (HTML) pelo código do ingrediente */
const iconOf = k => {
  const achou = ICONES.find(([, , r]) => new RegExp('(^|-)(' + r + ')s?(-|$)').test(k));
  return achou ? pixelSvg(achou[0], achou[1]) : pixelSvg('cesta');
};
