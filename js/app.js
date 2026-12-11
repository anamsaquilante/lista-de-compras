/* =====================================================================
   O "MOTOR" DO APP: abas, desenho da tela, cliques e carregamento
   Este arquivo é carregado por último.
   ===================================================================== */

/* ---------- Desenhar ---------- */
function render() {
	// mês
	const [y, m] = month.split("-");
	$("monthName").textContent = new Date(Number(y), m - 1, 1).toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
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
	if (a && a.dataset.q) return;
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
		save("pantry", t.dataset.q, { qty: Math.max(0, Number(t.value) || 0) });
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

/* fora do Claude: usa o armazenamento do navegador */
function local() {
	db = null;
	let saved = null;
	try {
		saved = JSON.parse(localStorage.getItem("feira"));
	} catch (e) {}
	Object.assign(S, saved || { recipes: clone(EXAMPLES) });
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
