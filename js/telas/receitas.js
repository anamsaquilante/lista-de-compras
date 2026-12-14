/* =====================================================================
   TELA RECEITAS: lista e formulário de cadastro
   ===================================================================== */

/* uma linha de ingrediente no formulário */
function ingRow(i) {
  const el = molde('moldeIngrediente');
  if (i) {
    const g = ing(i.k);
    el.querySelector('.n').value = g.name;
    el.querySelector('.q').value = i.q;
    el.querySelector('.u').value = g.unit;
  }
  return el;
}

/* abre o formulário para uma receita nova ou existente */
function abrirFormulario(id) {
  editing = id;
  const r = S.recipes[id] || { name: '', meal: 'almoco', yield: 1, steps: '', items: [null, null, null] };
  $('rName').value = r.name;
  $('rMeal').value = r.meal;
  $('rYield').value = r.yield;
  $('rSteps').value = r.steps;
  $('rows').replaceChildren(...(r.items.length ? r.items : [null, null, null]).map(ingRow));
  $('scroll').scrollTop = 0;
}

/* lê o formulário, confere e salva */
function salvarReceita() {
  const items = [], custom = [];
  for (const row of $('rows').children) {
    const v = c => row.querySelector(c).value.trim();
    const n = v('.n'), q = Number(v('.q'));
    if (!n && !q) continue;  // linha vazia
    if (!n || !(q > 0)) { toast('Cada ingrediente precisa de nome e quantidade.'); return; }
    const k = key(n), g = S.ing[k] || baseIng[k], u = v('.u');
    // ingrediente novo: guarda para aparecer nas sugestões da próxima vez
    if (g && g.unit !== u) { toast(`${g.name} é medido em ${g.unit}.`); return; }
    if (!g) custom.push([k, { name: n, unit: u, sec: 4 }]);
    items.push({ k, q });
  }
  custom.forEach(([k, v]) => save('ing', k, v));
  save('recipes', editing, {
    name: $('rName').value.trim(),
    meal: $('rMeal').value,
    yield: Math.max(1, Number($('rYield').value) || 1),
    steps: $('rSteps').value,
    made: S.recipes[editing]?.made || 0,
    items
  });
  editing = null;
  render();
}

TELA = {
  desenhar() {
    // receitas.html#nova abre direto o formulário (vem do + da tela Plano)
    if (location.hash === '#nova') {
      history.replaceState(null, '', 'receitas.html');
      abrirFormulario('r' + Date.now().toString(36));
    }
    $('rForm').hidden = !editing;
    $('listaReceitas').hidden = $('bar').hidden = !!editing;
    $('total').textContent = Object.keys(S.recipes).length;

    const mostrar = Object.entries(S.recipes).filter(([, r]) => passaFiltro(r));
    $('semFiltro').hidden = !!mostrar.length || !Object.keys(S.recipes).length;
    $('listaReceitas').replaceChildren(...mostrar.map(([id, r]) => {
      const el = molde('moldeReceita');
      marcarId(el, id);
      preencher(el, {
        nome: r.name,
        detalhe: `${MEALS[r.meal]} · rende ${r.yield}`
      });
      // ingredientes: um <li> por item, com marcador (•)
      campo(el, 'ingredientes').replaceChildren(...r.items.map(i => {
        const li = document.createElement('li');
        li.textContent = ing(i.k).name + ' · ' + fmt(i.q, ing(i.k).unit);
        return li;
      }));
      campo(el, 'preparo').replaceChildren(...preparoHtml(r.steps));
      campo(el, 'exemplo').hidden = !r.example;
      return el;
    }));
  }
};

/* Monta o modo de preparo: os passos viram uma lista numerada (1, 2, 3...)
   e as linhas que não são passos (avisos, "Leva: ...") viram um parágrafo. */
function preparoHtml(texto) {
  const linhas = (texto || '').split('\n').map(l => l.trim()).filter(Boolean);
  const numerada = l => /^\d+[.)]\s+/.test(l);
  const temNumeros = linhas.some(numerada);
  const ehPasso = l => temNumeros ? numerada(l) : !/^leva:/i.test(l);
  const passos = linhas.filter(ehPasso).map(l => l.replace(/^\d+[.)]\s+/, ''));
  const notas = linhas.filter(l => !ehPasso(l));
  const saida = notas.map(n => { const p = document.createElement('p'); p.textContent = n; return p; });
  if (passos.length) {
    const ol = document.createElement('ol');
    ol.className = 'preparo';
    passos.forEach(t => { const li = document.createElement('li'); li.textContent = t; ol.append(li); });
    saida.push(ol);
  }
  return saida;
}

/* ---------- Botões desta tela ---------- */
Object.assign(ACOES, {
  new() { abrirFormulario('r' + Date.now().toString(36)); },
  edit(id) { abrirFormulario(id); },
  cancel() { editing = null; },
  del(id) {
    const old = S.recipes[id];
    save('recipes', id, null);
    toast('Receita excluída', () => save('recipes', id, old));
  },
  addRow() { $('rows').append(ingRow()); return false; },
  rmRow(id, botao) { botao.parentElement.remove(); return false; }
});
