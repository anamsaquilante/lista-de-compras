/* =====================================================================
   BASE: informações guardadas, salvamento e contas
   Usado por todas as telas.
   ===================================================================== */

/* ---------- O que fica salvo ---------- */
const S = {
  recipes: {},  // receitas
  pantry: {},   // despensa
  plan: {},     // plano e lista de cada mês
  ing: {}       // ingredientes criados por você
};

/* ---------- Filtro por refeição ----------
   '' = todas; ou cafe, almoco, lanche, jantar. Fica guardado ao trocar de tela. */
let filtro = '';
try { filtro = sessionStorage.getItem('feira-filtro') || ''; } catch (e) {}
/* true se a receita deve aparecer com o filtro atual */
const passaFiltro = r => !filtro || r.meal === filtro;

/* ---------- Situação atual da tela ---------- */
let db = null;       // armazenamento do Claude (fica null fora do Claude)
let ready = false;   // true depois que os dados carregam
const tab = document.body.dataset.tela;  // qual tela está aberta (vem do HTML)
let editing = null;  // receita sendo editada
let adding = false;  // formulário do botão + aberto


const now = new Date();
let month = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0');
// lembra o mês escolhido quando você troca de tela
try { month = sessionStorage.getItem('feira-mes') || month; } catch (e) {}

/* O arquivo da tela preenche estes dois */
let TELA = null;   // como desenhar a tela aberta
const ACOES = {};  // o que cada botão com data-a="nome" faz

/* ---------- Pequenas ajudas ---------- */
const $ = id => document.getElementById(id);
const clone = o => JSON.parse(JSON.stringify(o));
/* copia um <template> do HTML */
const molde = id => $(id).content.firstElementChild.cloneNode(true);
/* acha, dentro da cópia, o elemento com data-campo="nome" */
const campo = (el, nome) => el.querySelector(`[data-campo="${nome}"]`);
/* escreve vários textos de uma vez: preencher(el, {nome: 'Ovo'}) */
const preencher = (el, textos) => Object.entries(textos).forEach(([n, t]) => campo(el, n).textContent = t);
/* diz a todos os botões da cópia sobre qual item eles agem */
const marcarId = (el, id) => [el, ...el.querySelectorAll('[data-a]')].forEach(b => { if (b.dataset.a) b.dataset.id = id; });
/* dados de um ingrediente pelo código */
const ing = k => S.ing[k] || baseIng[k] || { name: k, unit: 'g', sec: 4 };
/* plano do mês */
const planDoc = (m = month) => S.plan[m] || { items: {}, bought: {} };

/* anda d meses para frente ou para trás */
function shift(m, d) {
  const [y, mm] = m.split('-').map(Number);
  const x = new Date(y, mm - 1 + d, 1);
  return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0');
}

/* escreve a quantidade: 1500 g vira "1,5 kg" */
const fmt = (q, u) =>
  u === 'un' ? (Math.round(q * 10) / 10).toLocaleString('pt-BR') + ' un'
  : q >= 1000 ? (q / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 2 }) + (u === 'g' ? ' kg' : ' L')
  : Math.round(q) + ' ' + u;

/* ---------- Contas ---------- */

/* Lista de compras = (o que o plano pede - o que há na despensa) + itens avulsos */
function shopping() {
  const need = {}, pl = planDoc(), extra = pl.extra || {}, skip = pl.skip || {};
  for (const [id, v] of Object.entries(pl.items)) {
    const r = S.recipes[id];
    if (!r) continue;
    const left = Math.max(0, v.times - (v.done || 0));  // porções que ainda faltam fazer
    for (const i of r.items) if (left) need[i.k] = (need[i.k] || 0) + i.q * left / (r.yield || 1);
  }
  for (const k in extra) need[k] = need[k] || 0;
  return Object.entries(need).map(([k, q]) => {
    const have = S.pantry[k]?.qty || 0;
    let buy = Math.max(0, q - have);
    // arredonda para cima: unidade inteira, ou de 10 em 10 g/ml
    buy = ing(k).unit === 'un' ? Math.ceil(buy - 1e-6) : Math.ceil((buy - 1e-6) / 10) * 10;
    return { k, need: q, have, buy: Math.max(0, buy) + (extra[k] || 0) };
  })
    .filter(x => !skip[x.k])
    .sort((a, b) => ing(a.k).name.localeCompare(ing(b.k).name, 'pt'));
}

/* ---------- Salvar ---------- */
const queue = {};  // garante uma gravação por vez em cada item
/* save('pantry', 'ovo', {qty: 6}) grava;  save('pantry', 'ovo', null) apaga */
function save(col, id, data) {
  if (data === null) delete S[col][id]; else S[col][id] = data;
  if (!db) {  // fora do Claude: guarda no próprio navegador
    try { localStorage.setItem('feira', JSON.stringify(S)); } catch (e) {}
    return;
  }
  const p = col + '/' + id, body = data === null ? null : clone(data);
  queue[p] = (queue[p] || Promise.resolve())
    .then(() => body === null ? db.doc(p).delete() : db.doc(p).set(body))
    .catch(() => { $('status').textContent = 'Não consegui salvar a última alteração. Recarregue a página e tente de novo.'; });
}

/* ---------- Aviso rápido ---------- */
let undo = null, tt;
/* toast('texto') ou toast('texto', funcaoQueDesfaz) */
function toast(msg, fn) {
  undo = fn || null;
  const t = $('toast');
  $('toastTexto').textContent = msg;
  $('toastDesfazer').hidden = !fn;
  t.style.display = 'flex';
  clearTimeout(tt);
  tt = setTimeout(() => t.style.display = 'none', 6000);  // 6000 = 6 segundos
}

/* ---------- Porções do plano: botões − + +4 ---------- */
ACOES.times = (id, botao) => {
  const p = clone(planDoc()), v = p.items[id] || { times: 0, done: 0 };
  v.times = Math.max(0, v.times + Number(botao.dataset.d));
  v.done = Math.min(v.done, v.times);
  p.items[id] = v;
  save('plan', month, p);
};

/* ---------- Botões do filtro ---------- */
ACOES.filtro = id => {
  filtro = id;
  try { sessionStorage.setItem('feira-filtro', filtro); } catch (e) {}
};
