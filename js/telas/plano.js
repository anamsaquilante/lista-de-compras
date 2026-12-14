/* =====================================================================
   TELA PLANO: porções de cada receita no mês
   ===================================================================== */

/* cartão de uma receita (o desenho está no <template> do plano.html) */
function cartaoPlano(id, r) {
  const v = planDoc().items[id] || { times: 0, done: 0 };
  const el = molde('moldeReceita');
  marcarId(el, id);
  preencher(el, {
    nome: r.name,
    detalhe: v.done ? `${v.done} já feitas` : '',
    porcoes: v.times
  });
  campo(el, 'exemplo').hidden = !r.example;
  return el;
}

TELA = {
  desenhar() {
    // oferece repetir o mês anterior quando este está vazio
    const temPlano = m => Object.values(planDoc(m).items).some(v => v.times);
    $('btnRepetir').hidden = temPlano(month) || !temPlano(shift(month, -1));

    // receitas agrupadas por refeição
    document.querySelectorAll('[data-secao]').forEach(secao => {
      const rs = Object.entries(S.recipes).filter(([, r]) => r.meal === secao.dataset.secao && passaFiltro(r));
      secao.hidden = !rs.length;
      secao.querySelector('.list').replaceChildren(...rs.map(([id, r]) => cartaoPlano(id, r)));
    });
    const total = Object.keys(S.recipes).length;
    $('semFiltro').hidden = !total || !!document.querySelector('[data-secao]:not([hidden])');
    $('vazia').hidden = !!total;
    $('total').textContent = total;
  }
};

/* ---------- Botões desta tela ---------- */
Object.assign(ACOES, {
  // "Fiz 1 porção": desconta a despensa e conta a receita como feita
  cook(id) {
    const r = clone(S.recipes[id]);
    const before = { r: S.recipes[id], p: planDoc(), m: month, pan: r.items.map(i => [i.k, S.pantry[i.k]]) };
    const p = clone(planDoc()), v = p.items[id] || { times: 0, done: 0 };
    if (v.done < v.times) { v.done++; p.items[id] = v; save('plan', month, p); }
    for (const i of r.items) if (S.pantry[i.k]) save('pantry', i.k, { ...S.pantry[i.k], qty: Math.max(0, S.pantry[i.k].qty - i.q / r.yield) });
    r.made = (r.made || 0) + 1;
    save('recipes', id, r);
    toast('Anotado. Descontei da despensa.', () => {
      save('recipes', id, before.r);
      save('plan', before.m, before.p);
      before.pan.forEach(([k, q]) => q && save('pantry', k, q));
    });
  },
  copyPrev() {
    const p = clone(planDoc(shift(month, -1)));
    Object.values(p.items).forEach(v => v.done = 0);
    p.bought = {}; p.extra = {}; p.skip = {};
    save('plan', month, p);
  },
  examples() {
    Object.entries(EXAMPLES).forEach(([k, r]) => save('recipes', k, r));
  },
  // o + leva para a tela Receitas, já com o formulário aberto
  new() { location.href = 'receitas.html#nova'; return false; }
});
