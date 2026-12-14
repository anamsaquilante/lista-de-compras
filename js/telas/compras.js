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
  // abre/fecha a caixa de cópia de segurança
  backup() {
    $('backupBox').hidden = !$('backupBox').hidden;
    return false;
  },
  // baixa um arquivo .json com tudo (receitas, despensa, lista e ingredientes)
  exportar() {
    const dia = new Date().toISOString().slice(0, 10);
    const arquivo = { app: 'mercado', versao: 1, dados: { recipes: S.recipes, pantry: S.pantry, plan: S.plan, ing: S.ing } };
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(arquivo, null, 1)], { type: 'application/json' }));
    a.download = `mercado-${dia}.json`;
    document.body.append(a);
    a.click();
    a.remove();
    toast('Arquivo de backup gerado');
    return false;
  },
  // escolhe um arquivo de backup (o que acontece depois está logo abaixo)
  importar() {
    $('arquivoBackup').click();
    return false;
  },
  // copiar a lista como texto
  copy() {
    const t = shopping().filter(x => x.buy > 0).map(x => `- ${ing(x.k).name}: ${qtd(x)}`).join('\n');
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject())
      .then(() => toast('Lista copiada'), () => toast('Não consegui copiar neste navegador'));
    return false;  // false = não precisa redesenhar a tela
  }
});

/* Importar: troca TODOS os dados deste aparelho pelos do arquivo escolhido */
$('arquivoBackup').addEventListener('change', async (e) => {
  const arquivo = e.target.files[0];
  e.target.value = '';
  if (!arquivo) return;
  try {
    const lido = JSON.parse(await arquivo.text());
    const dados = lido.dados || lido;
    const cols = ['recipes', 'pantry', 'plan', 'ing'];
    if (!cols.every(c => dados[c] && typeof dados[c] === 'object')) throw new Error('formato');
    if (!confirm('Trocar todos os dados deste aparelho pelos do arquivo? Isso não pode ser desfeito.')) return;
    for (const c of cols) {
      for (const id of Object.keys(S[c])) if (!(id in dados[c])) save(c, id, null);
      for (const id of Object.keys(dados[c])) save(c, id, dados[c][id]);
    }
    $('backupBox').hidden = true;
    toast('Dados importados');
    render();
  } catch (err) {
    toast('Esse arquivo não é um backup do Mercado');
  }
});
