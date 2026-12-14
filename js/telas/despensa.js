/* =====================================================================
   TELA DESPENSA: o que você já tem em casa
   ===================================================================== */

/* categoria escolhida no filtro: '' = todas, ou o número do setor (0, 1, 2...). Fica guardada ao trocar de tela. */
let cat = "";
try {
	cat = sessionStorage.getItem("feira-cat") || "";
} catch (e) {}

TELA = {
	desenhar() {
		// por categoria (setores do mercado, em SECTIONS no js/dados.js) e, dentro dela, por nome
		// item que zerou sai da despensa (ele está na lista de compras até você marcar "Comprei")
		const l = Object.entries(S.pantry)
			.filter(([, v]) => v.qty > 0)
			.sort((a, b) => ing(a[0]).sec - ing(b[0]).sec || ing(a[0]).name.localeCompare(ing(b[0]).name, "pt"));
		$("pForm").hidden = !adding;
		$("vazia").hidden = !!l.length;
		$("total").textContent = l.length;

		// botões de categoria (só as que têm item), no mesmo visual do filtro de refeição
		if (cat !== "" && !l.some(([k]) => ing(k).sec === Number(cat))) cat = "";
		const menu = $("filtroCat");
		const botoes = [["", "Todas"], ...SECTIONS.map((n, i) => [String(i), n]).filter(([i]) => l.some(([k]) => ing(k).sec === Number(i)))];
		menu.replaceChildren(
			...botoes.map(([id, nome]) => {
				const b = document.createElement("button");
				b.dataset.a = "cat";
				b.dataset.id = id;
				b.textContent = nome;
				b.setAttribute("aria-pressed", id === cat);
				return b;
			}),
		);
		menu.hidden = !l.length;
		const visiveis = cat === "" ? l : l.filter(([k]) => ing(k).sec === Number(cat));
		$("semCat").hidden = !l.length || !!visiveis.length;

		const cartoes = [];
		visiveis.forEach(([k, v]) => {
			const el = molde("moldeItem");
			marcarId(el, k);
			preencher(el, { nome: ing(k).name, unidade: ing(k).unit });
			campo(el, "icone").innerHTML = iconOf(k); /* ícone em pixel art */
			const qtd = campo(el, "quantidade");
			// itens contados em unidade nunca aparecem quebrados: sobrou meio ovo, mostra 1 (o resto fica guardado por baixo)
			qtd.value = ing(k).unit === "un" ? Math.ceil(v.qty - 1e-6) : Math.round(v.qty * 10) / 10;
			qtd.id = "q-" + k;
			qtd.dataset.q = k;
			qtd.setAttribute("aria-label", "Quantidade de " + ing(k).name);
			el.querySelector('[data-a="delP"]').setAttribute("aria-label", "Remover " + ing(k).name);
			cartoes.push(el);
		});
		$("listaDespensa").replaceChildren(...cartoes);
	},

	/* o que o formulário do + faz nesta tela */
	adicionar(k, qtd) {
		save("pantry", k, { ...S.pantry[k], qty: qtd });
		if (qtd > 0) limparSkip(k);
	},
};

/* ---------- Botões desta tela ---------- */
Object.assign(ACOES, {
	// botões de categoria
	cat(id) {
		cat = id;
		try {
			sessionStorage.setItem("feira-cat", cat);
		} catch (e) {}
	},
	// remover item da despensa
	delP(id) {
		const old = S.pantry[id];
		save("pantry", id, null);
		toast("Removido", () => save("pantry", id, old));
	},
});
