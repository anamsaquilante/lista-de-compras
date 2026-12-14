/* =====================================================================
   O "MOTOR" DO APP: abas, desenho da tela, cliques e carregamento
   Este arquivo é carregado por último.
   ===================================================================== */

/* ---------- Desenhar ---------- */
function render() {
	// topo: só o Plano é por mês; nas outras telas mostra o nome da tela
	const [y, m] = month.split("-");
	const porMes = tab === "plano";
	$("prev").hidden = $("next").hidden = !porMes;
	$("monthName").textContent = porMes ? new Date(Number(y), m - 1, 1).toLocaleDateString("pt-BR", { month: "long", year: "numeric" }) : { compras: "Lista de compras", despensa: "Despensa", receitas: "Receitas" }[tab] || "";
	// sugestões de ingredientes
	$("ingNames").replaceChildren(...Object.values({ ...baseIng, ...S.ing }).map((i) => new Option("", i.name)));
	// botões do filtro: marca o escolhido
	document.querySelectorAll('[data-a="filtro"]').forEach((b) => b.setAttribute("aria-pressed", b.dataset.id === filtro));
	// a tela aberta
	$("view").hidden = !ready;
	if (ready) TELA.desenhar();
}

/* redesenha quando chegam dados, sem apagar o que você está digitando */
function refresh() {
	const a = document.activeElement;
	if (editing) return;
	if (a && (a.dataset.q || a.dataset.repor)) return;
	render();
}

/* ---------- Botões usados por várias telas ---------- */
Object.assign(ACOES, {
	plus() {
		adding = !adding;
		$("scroll").scrollTop = 0;
	}, // abre/fecha o formulário do +
	undo() {
		if (undo) undo();
		$("toast").style.display = "none";
	},
});

/* ---------- Cliques ----------
   Todo botão com data-a="nome" chama ACOES.nome(data-id, botão) */
document.addEventListener("click", (e) => {
	const botao = e.target.closest("[data-a]");
	if (!botao) return;
	const { a, id } = botao.dataset;
	if (!ready || !ACOES[a]) return;
	if (ACOES[a](id, botao) === false) return;
	render();
});

/* setas do mês */
function mudarMes(d) {
	month = shift(month, d);
	adding = false;
	try {
		sessionStorage.setItem("feira-mes", month);
	} catch (e) {}
	render();
}
$("prev").onclick = () => mudarMes(-1);
$("next").onclick = () => mudarMes(1);

/* ---------- Campos alterados ---------- */
document.addEventListener("change", (e) => {
	const t = e.target;
	if (t.dataset.q) {
		// quantidade na despensa
		const qty = Math.max(0, Number(t.value) || 0);
		save("pantry", t.dataset.q, { ...S.pantry[t.dataset.q], qty });
		if (qty > 0) limparSkip(t.dataset.q);
	} else if (t.dataset.repor) {
		// quanto comprar quando o item acabar
		const repor = Math.max(0, Number(t.value) || 0);
		const novo = { ...S.pantry[t.dataset.repor] };
		if (repor) novo.repor = repor;
		else delete novo.repor;
		save("pantry", t.dataset.repor, novo);
	} else if (t.matches(".ing .n") || t.id === "pName") {
		// digitou um ingrediente: preenche a unidade
		const g = S.ing[key(t.value)] || baseIng[key(t.value)];
		if (!g) return;
		if (t.id === "pName") $("pUnit").value = g.unit;
		else {
			const row = t.parentElement;
			row.querySelector(".u").value = g.unit;
		}
	}
});

/* ---------- Formulários enviados ---------- */
document.addEventListener("submit", (e) => {
	e.preventDefault();
	if (!ready) return;
	if (e.target.id === "rForm") salvarReceita();
	if (e.target.id === "pForm") {
		// formulário do +
		const n = $("pName").value.trim(),
			k = key(n);
		if (!n) return;
		const known = S.ing[k] || baseIng[k];
		if (!known) save("ing", k, { name: n, unit: $("pUnit").value, sec: 4 });
		else if (known.unit !== $("pUnit").value) {
			toast(`${known.name} é medido em ${known.unit}. Informe a quantidade nessa unidade.`);
			return;
		}
		TELA.adicionar(k, Math.max(0, Number($("pQty").value) || 0));
		adding = false;
		e.target.reset();
		render();
	}
});

/* ---------- Início ---------- */
render();

/* Coloca no app os dados da planilha (LISTA_PLANILHA e RECEITAS_PLANILHA, em js/dados.js).
   Roda uma vez só: depois fica marcado no plano do mês e não repete. */
function importarPlanilha() {
	const hoje = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0");
	const p = clone(S.plan[hoje] || { items: {}, bought: {} });
	if (p.importou) return;
	p.extra = p.extra || {};
	// itens da lista: cria o ingrediente (com a unidade da planilha) e põe na lista do mês
	for (const [nome, unit, sec, qtd] of LISTA_PLANILHA) {
		const k = key(nome);
		save("ing", k, { name: nome, unit, sec });
		if (!COBERTOS_PELAS_RECEITAS.map(key).includes(k)) p.extra[k] = (p.extra[k] || 0) + qtd;
	}
	// troca as receitas de exemplo pelas da planilha
	Object.entries(S.recipes).filter(([, r]) => r.example && !r.made).forEach(([id]) => save("recipes", id, null));
	RECEITAS_PLANILHA.forEach(([meal, name, leva], i) => {
		save("recipes", "planilha-" + (i + 1), { name, meal, yield: 1, steps: leva ? "Leva: " + leva : "", made: 0, items: [] });
	});
	p.importou = true;
	save("plan", hoje, p);
}

/* Coloca os MINGAUS (js/dados.js) no café da manhã. Roda uma vez só. */
function importarMingaus() {
	const hoje = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0");
	const p = clone(S.plan[hoje] || { items: {}, bought: {} });
	if (p.importouMingaus) return;
	// ingredientes que ainda não existem
	for (const [nome, unit, sec] of INGREDIENTES_MINGAUS) {
		const k = key(nome);
		if (!S.ing[k] && !baseIng[k]) save("ing", k, { name: nome, unit, sec });
	}
	MINGAUS.forEach((m, i) => {
		const steps = (m.agosto ? m.agosto + "\n" : "") + m.passos.map((t, n) => `${n + 1}. ${t}`).join("\n");
		save("recipes", "mingau-" + (i + 1), { name: m.nome, meal: "cafe", yield: 1, steps, made: 0, items: m.itens.map(([nome, q]) => ({ k: key(nome), q })) });
	});
	p.importouMingaus = true;
	save("plan", hoje, p);
}

/* Preenche ingredientes e modo de preparo das receitas da planilha (DETALHES, em js/dados.js).
   Roda uma vez só e não mexe em receita que você já preencheu. */
function detalharReceitas() {
	const hoje = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0");
	const p = clone(S.plan[hoje] || { items: {}, bought: {} });
	if (p.receitasDetalhadas) return;
	for (const [nome, unit, sec] of INGREDIENTES_DETALHES) {
		const k = key(nome);
		if (!S.ing[k] && !baseIng[k]) save("ing", k, { name: nome, unit, sec });
	}
	for (const [id, d] of Object.entries(DETALHES)) {
		const r = S.recipes[id];
		if (!r || (r.items && r.items.length)) continue;
		const steps = (d.agosto ? d.agosto + "\n" : "") + d.passos.map((t, n) => `${n + 1}. ${t}`).join("\n");
		save("recipes", id, { ...clone(r), steps, items: d.itens.map(([nome, q]) => ({ k: key(nome), q })) });
	}
	p.receitasDetalhadas = true;
	save("plan", hoje, p);
}

/* Tira da lista avulsa os itens que as receitas já calculam (COBERTOS_PELAS_RECEITAS, em js/dados.js).
   Roda uma vez só, para quem já tinha a lista da planilha salva. */
function limparExtras() {
	const hoje = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0");
	const p = clone(S.plan[hoje] || { items: {}, bought: {} });
	if (p.extrasLimpos) return;
	for (const nome of COBERTOS_PELAS_RECEITAS) if (p.extra) delete p.extra[key(nome)];
	p.extrasLimpos = true;
	save("plan", hoje, p);
}

/* Junta "Pão de forma (fatia)" no "Pão de forma" (que agora é comprado em pacote, ver PACOTE em js/dados.js)
   e tira o pacote avulso da lista. Roda uma vez só. */
function ajustarPacotes() {
	const hoje = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0");
	const p = clone(S.plan[hoje] || { items: {}, bought: {} });
	if (p.pacotesAjustados) return;
	const velho = "pao-de-forma-fatia", novo = "pao-de-forma";
	for (const [id, r] of Object.entries(S.recipes)) {
		if (r.items && r.items.some((i) => i.k === velho)) save("recipes", id, { ...clone(r), items: r.items.map((i) => (i.k === velho ? { ...i, k: novo } : i)) });
	}
	if (S.pantry[velho]) {
		save("pantry", novo, { ...S.pantry[novo], qty: (S.pantry[novo]?.qty || 0) + S.pantry[velho].qty });
		save("pantry", velho, null);
	}
	if (S.ing[velho]) save("ing", velho, null);
	if (p.extra) delete p.extra[novo];
	p.pacotesAjustados = true;
	save("plan", hoje, p);
}

/* A lista de compras deixou de ser mensal: leva carrinho, avulsos e excluídos do mês de hoje
   para o documento "lista". Roda uma vez só. */
function migrarLista() {
	const l = clone(S.plan.lista || {});
	if (l.migrada) return;
	const p = S.plan[mesHoje] || {};
	l.extra = { ...(p.extra || {}), ...(l.extra || {}) };
	l.bought = { ...(p.bought || {}), ...(l.bought || {}) };
	l.skip = { ...(p.skip || {}), ...(l.skip || {}) };
	l.migrada = true;
	save("plan", "lista", l);
}

/* fora do Claude: usa o armazenamento do navegador */
function local() {
	db = null;
	let saved = null;
	try {
		saved = JSON.parse(localStorage.getItem("feira"));
	} catch (e) {}
	Object.assign(S, saved || { recipes: clone(EXAMPLES) });
	importarPlanilha();
	importarMingaus();
	detalharReceitas();
	limparExtras();
	ajustarPacotes();
	migrarLista();
	ready = true;
	$("status").textContent = "";
	render();
}

/* dentro do Claude: carrega os dados salvos na conta */
(async () => {
	const use = (n) => (window.claude ? window.claude.use(n) : Promise.resolve(null));
	db = await use("db");
	if (!db) return local();
	const got = new Set();
	const timer = setTimeout(() => {
		if (!ready) $("status").textContent = "Ainda não consegui carregar seus dados. Verifique a conexão.";
	}, 10000);
	for (const col of Object.keys(S)) {
		db.collection(col).onSnapshot(
			(snap) => {
				S[col] = {};
				snap.docs.forEach((d) => (S[col][d.id] = clone(d.data())));
				if (!snap.metadata.fromCache) got.add(col);
				if (!ready && got.size === 4) {
					importarPlanilha();
					importarMingaus();
					detalharReceitas();
					limparExtras();
					ajustarPacotes();
					migrarLista();
					ready = true;
					clearTimeout(timer);
					$("status").textContent = "";
					render();
				} else if (ready) refresh();
			},
			() => {
				clearTimeout(timer);
				$("status").textContent = "Não foi possível carregar seus dados. Recarregue a página.";
			},
		);
	}
})();
