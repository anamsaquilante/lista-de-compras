/* =====================================================================
   TELA COMPRAS
   A lista não segue datas: o item entra aqui quando ACABA na despensa
   (quantidade 0) ou quando você adiciona com o +. Tocar em "Comprei"
   manda o item de volta para a despensa.
   ===================================================================== */

/* um cartão da lista (o desenho está no <template> do compras.html) */
function cartaoCompra(x) {
  const el = molde('moldeItem');
  marcarId(el, x.k);
  preencher(el, { nome: ing(x.k).name, quantidade: qtd(x) });
  campo(el, 'icone').innerHTML = iconOf(x.k); /* ícone em pixel art */
  el.querySelector('[data-a="cart"]').setAttribute('aria-label', 'Comprei ' + ing(x.k).name);
  el.querySelector('[data-a="drop"]').setAttribute('aria-label', 'Tirar ' + ing(x.k).name + ' da lista');
  return el;
}

TELA = {
  desenhar() {
    // ordenado pelo setor do mercado
    const buy = shopping().filter(x => x.buy > 0).sort((x, y) => ing(x.k).sec - ing(y.k).sec);
    $('pForm').hidden = !adding;
    $('vazia').hidden = !!buy.length || adding;
    $('listaFaltam').replaceChildren(...buy.map(cartaoCompra));
  },

  /* o que o formulário do + faz nesta tela: item avulso na lista */
  adicionar(k, qtd) {
    const p = clone(listaDoc());
    p.extra = p.extra || {};
    p.extra[k] = (p.extra[k] || 0) + qtd;
    if (p.skip) delete p.skip[k];
    save('plan', 'lista', p);
  }
};

/* ---------- Botões desta tela ---------- */
Object.assign(ACOES, {
  // "Comprei": o item volta para a despensa com a quantidade comprada
  cart(id) {
    const x = shopping().find(i => i.k === id);
    if (!x) return;
    const antesDespensa = S.pantry[id] ? clone(S.pantry[id]) : null, antesLista = clone(listaDoc());
    const l = clone(listaDoc());
    if (l.extra) delete l.extra[id];
    if (l.skip) delete l.skip[id];
    save('pantry', id, { ...S.pantry[id], qty: (S.pantry[id]?.qty || 0) + x.buy * (x.pack || 1) });
    save('plan', 'lista', l);
    toast(ing(id).name + ' foi para a despensa', () => {
      save('pantry', id, antesDespensa);
      save('plan', 'lista', antesLista);
    });
  },
  // X: tira da lista (se acabou na despensa, deixa de acompanhar o item)
  drop(id) {
    const antesDespensa = S.pantry[id] ? clone(S.pantry[id]) : null, antesLista = clone(listaDoc());
    const l = clone(listaDoc());
    if (l.extra) delete l.extra[id];
    if (S.pantry[id] && !(S.pantry[id].qty > 0)) save('pantry', id, null);
    save('plan', 'lista', l);
    toast('Tirado da lista', () => {
      save('pantry', id, antesDespensa);
      save('plan', 'lista', antesLista);
    });
  },
  // copiar a lista como texto
  copy() {
    const t = shopping().filter(x => x.buy > 0).map(x => `- ${ing(x.k).name}: ${qtd(x)}`).join('\n');
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject())
      .then(() => toast('Lista copiada'), () => toast('Não consegui copiar neste navegador'));
    return false;  // false = não precisa redesenhar a tela
  }
});
