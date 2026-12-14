/* =====================================================================
   MODO OFFLINE (service worker)
   Guarda uma cópia dos arquivos do app no celular. Assim ele abre mesmo sem
   internet. Quando há internet, atualiza a cópia por baixo dos panos: as
   mudanças que você fizer no código aparecem na SEGUNDA vez que abrir o app.
   Para forçar a atualização de tudo, troque o número da VERSAO abaixo.
   ===================================================================== */
const VERSAO = "mercado-v1";
const ARQUIVOS = [
	"./", "compras.html", "despensa.html", "plano.html", "receitas.html", "index.html",
	"css/style.css",
	"js/dados.js", "js/icones.js", "js/base.js", "js/app.js",
	"js/telas/compras.js", "js/telas/despensa.js", "js/telas/plano.js", "js/telas/receitas.js",
	"manifest.webmanifest", "icones/icone-192.png", "icones/icone-512.png", "icones/apple-touch-icon.png",
];

// instalar: guarda todos os arquivos
self.addEventListener("install", (e) => {
	e.waitUntil(caches.open(VERSAO).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

// ativar: apaga cópias de versões antigas
self.addEventListener("activate", (e) => {
	e.waitUntil(
		caches.keys().then((nomes) => Promise.all(nomes.filter((n) => n !== VERSAO).map((n) => caches.delete(n)))).then(() => self.clients.claim()),
	);
});

// abrir arquivos: responde com a cópia guardada e atualiza em seguida (inclui a fonte do Google)
self.addEventListener("fetch", (e) => {
	if (e.request.method !== "GET") return;
	e.respondWith(
		caches.open(VERSAO).then(async (cache) => {
			const guardado = await cache.match(e.request, { ignoreSearch: true });
			const rede = fetch(e.request)
				.then((r) => {
					if (r && (r.ok || r.type === "opaque")) cache.put(e.request, r.clone());
					return r;
				})
				.catch(() => guardado);
			return guardado || rede;
		}),
	);
});
