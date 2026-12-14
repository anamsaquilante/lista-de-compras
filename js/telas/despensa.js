/* =====================================================================
   TELA DESPENSA: o que você já tem em casa
   ===================================================================== */

TELA = {
  desenhar() {
    const l = Object.entries(S.pantry).sort((a, b) => ing(a[0]).name.localeCompare(ing(b[0]).name, 'pt'));
    $('pForm').hidden = !adding;
    $('vazia').hidden = !!l.length;
    $('total').textContent = l.length;

    $('listaDespensa').replaceChildren(...l.map(([k, v]) => {
      const el = molde('moldeItem');
      marcarId(el, k);
      preencher(el, { icone: iconOf(k), nome: ing(k).name, unidade: ing(k).unit, aviso: v.qty > 0 ? '' : 'acabou: está na lista de compras' });
      const qtd = campo(el, 'quantidade');
      qtd.value = Math.round(v.qty * 10) / 10;
      qtd.id = 'q-' + k;
      qtd.dataset.q = k;
      qtd.setAttribute('aria-label', 'Quantidade de ' + ing(k).name);
      const rep = campo(el, 'repor');
      rep.value = Math.round(reporDe(k) * 10) / 10;
      rep.id = 'r-' + k;
      rep.dataset.repor = k;
      rep.setAttribute('aria-label', 'Repor ' + ing(k).name + ' quando acabar');
      el.querySelector('[data-a="delP"]').setAttribute('aria-label', 'Remover ' + ing(k).name);
      return el;
    }));
  },

  /* o que o formulário do + faz nesta tela */
  adicionar(k, qtd) {
    save('pantry', k, { ...S.pantry[k], qty: qtd });
    if (qtd > 0) limparSkip(k);
  }
};

/* ---------- Botões desta tela ---------- */
Object.assign(ACOES, {
  // remover item da despensa
  delP(id) {
    const old = S.pantry[id];
    save('pantry', id, null);
    toast('Removido', () => save('pantry', id, old));
  }
});
