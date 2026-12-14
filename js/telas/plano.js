/* =====================================================================
   TELA PLANO: marque o que você fez para descontar da despensa
   ===================================================================== */

/* cartão de uma receita (o desenho está no <template> do plano.html) */
function cartaoPlano(id, r) {
  const el = molde('moldeReceita');
  marcarId(el, id);
  preencher(el, {
    nome: r.name
  });
  campo(el, 'exemplo').hidden = !r.example;
  return el;
}

TELA = {
  desenhar() {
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
  // "Fiz 1 porção": desconta a despensa.
  // Item que chega a 0 sai da despensa e entra na lista de compras sozinho.
  cook(id) {
    const r = S.recipes[id];
    const before = { pan: r.items.map(i => [i.k, S.pantry[i.k]]) };
    for (const i of r.items) {
      if (!S.pantry[i.k]) continue;
      // ovo: se a receita pede só a gema ou a clara, desconta o ovo inteiro (ver DESCONTA_INTEIRO em dados.js)
      let usado = i.q / r.yield;
      if (DESCONTA_INTEIRO.includes(i.k)) usado = Math.ceil(usado - 1e-6);
      save('pantry', i.k, { ...S.pantry[i.k], qty: Math.max(0, S.pantry[i.k].qty - usado) });
    }
    toast('Anotado. Descontei da despensa.', () => {
      before.pan.forEach(([k, q]) => q && save('pantry', k, q));
    });
  },
  examples() {
    Object.entries(EXAMPLES).forEach(([k, r]) => save('recipes', k, r));
  },
  // o + leva para a tela Receitas, já com o formulário aberto
  new() { location.href = 'receitas.html#nova'; return false; }
});
