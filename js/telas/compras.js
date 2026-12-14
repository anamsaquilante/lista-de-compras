/* =====================================================================
   TELA COMPRAS
   ===================================================================== */

/* um cartão da lista (o desenho está no <template> do compras.html) */
function cartaoCompra(x) {
  const c = !!(listaDoc().bought || {})[x.k];  // já está no carrinho?
  const el = molde('moldeItem');
  el.id = 'b-' + x.k;
  el.classList.toggle('done', c);
  el.setAttribute('aria-pressed', c);
  marcarId(el, x.k);
  preencher(el, {
    icone: c ? '✓' : iconOf(x.k),
    nome: ing(x.k).name,
    quantidade: qtd(x),
    temEmCasa: c ? '' : x.acabou ? 'acabou na despensa' : x.have ? 'você tem ' + fmt(x.have, ing(x.k).unit) : ''
  });
  return el;
}

/* itens a comprar que estão no carrinho */
function noCarrinho() {
  const b = listaDoc().bought || {};
  return shopping().filter(x => x.buy > 0 && b[x.k]);
}

TELA = {
  desenhar() {
    const all = shopping();
    const buy = all.filter(x => x.buy > 0), have = all.filter(x => x.buy <= 0);
    const p = listaDoc(), b = p.bought || {}, skipped = Object.keys(p.skip || {}).length;

    $('pForm').hidden = !adding;
    $('vazia').hidden = !!all.length || adding;

    // falta pegar (ordenado pelo setor do mercado)
    const open = buy.filter(x => !b[x.k]).sort((x, y) => ing(x.k).sec - ing(y.k).sec);
    $('listaFaltam').replaceChildren(...open.map(cartaoCompra));

    // já no carrinho
    const inCart = buy.filter(x => b[x.k]);
    $('linhaCarrinho').hidden = !inCart.length;
    $('listaCarrinho').replaceChildren(...inCart.map(cartaoCompra));
    $('btnGuardar').disabled = $('btnExcluir').disabled = !inCart.length;

    $('jaTem').hidden = !have.length;
    $('jaTemTotal').textContent = have.length;
    $('listaJaTem').replaceChildren(...have.map(x => {
      const linha = document.createElement('div');
      linha.className = 'mut';
      linha.textContent = `${ing(x.k).name}: usa ${fmt(x.need, ing(x.k).unit)} de ${fmt(x.have, ing(x.k).unit)}`;
      return linha;
    }));

    $('excluidos').hidden = !skipped;
    $('excluidosTotal').textContent = skipped;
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
  // tocar num item: entra ou sai do carrinho
  cart(id) {
    const p = clone(listaDoc());
    p.bought = p.bought || {};
    if (p.bought[id]) delete p.bought[id]; else p.bought[id] = true;
    save('plan', 'lista', p);
  },
  // marcar tudo
  all() {
    const p = clone(listaDoc());
    p.bought = {};
    shopping().filter(x => x.buy > 0).forEach(x => p.bought[x.k] = true);
    save('plan', 'lista', p);
  },
  // desmarcar tudo
  none() {
    const p = clone(listaDoc());
    p.bought = {};
    save('plan', 'lista', p);
  },
  // copiar a lista como texto
  copy() {
    const t = shopping().filter(x => x.buy > 0).map(x => `- ${ing(x.k).name}: ${qtd(x)}`).join('\n');
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject())
      .then(() => toast('Lista copiada'), () => toast('Não consegui copiar neste navegador'));
    return false;  // false = não precisa redesenhar a tela
  },
  // guardar o carrinho na despensa
  stock() {
    const p = clone(listaDoc()), l = noCarrinho();
    l.forEach(x => save('pantry', x.k, { ...S.pantry[x.k], qty: (S.pantry[x.k]?.qty || 0) + x.buy * (x.pack || 1) }));
    l.forEach(x => { if (p.extra) delete p.extra[x.k]; if (p.skip) delete p.skip[x.k]; });
    p.bought = {};
    save('plan', 'lista', p);
    toast(l.length + ' itens guardados na despensa');
  },
  // excluir da lista o que está no carrinho
  drop() {
    const old = clone(listaDoc()), p = clone(old);
    p.extra = p.extra || {};
    p.skip = p.skip || {};
    for (const x of noCarrinho()) {
      delete p.extra[x.k];
      p.skip[x.k] = true;
    }
    p.bought = {};
    save('plan', 'lista', p);
    toast('Excluídos da lista', () => save('plan', 'lista', old));
  },
  // trazer de volta os excluídos
  restore() {
    const p = clone(listaDoc());
    p.skip = {};
    save('plan', 'lista', p);
  }
});
