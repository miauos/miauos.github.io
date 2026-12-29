// DOWNLOAD: link do instalador. Vazio = os botoes mostram "Download em breve".
const DOWNLOAD_URL = "https://github.com/miauos/miauos.github.io/releases/latest/download/MiauOS-MAX.exe";

const $ = id => document.getElementById(id), still = matchMedia("(prefers-reduced-motion:reduce)").matches;
document.querySelectorAll("[data-dl]").forEach(a => { if (DOWNLOAD_URL) { a.href = DOWNLOAD_URL; a.textContent = "Baixar para Windows 11"; } });

const ic = {
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>', search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  grid: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>', music: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>', trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  sliders: '<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/>', clip: '<path d="M8 4h8v4H8z"/><path d="M8 6H5v15h14V6h-3M8 13h8M8 17h5"/>', bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>', game: '<path d="M7 8h10a5 5 0 0 1 5 5c0 5-4 5-5 2H7c-1 3-5 3-5-2a5 5 0 0 1 5-5zM7 11v3M5.500 12.500h3M16 12.500h.01"/>', hide: '<path d="M3 3l18 18M10 6a9 9 0 0 1 11 6 12 12 0 0 1-3 4M6 8a12 12 0 0 0-3 4c2 5 8 8 13 5"/>', pill: '<rect x="2" y="8" width="20" height="8" rx="4"/><path d="M17 12h.01"/>'
}, svg = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${ic[n]}</svg>`;

// ---------- textos em lista ----------
const genie = `<svg class="genie" viewBox="0 0 320 150" aria-hidden="true" style="width:100%;height:150px"><defs><linearGradient id="gg" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#8a4be0"/><stop offset="1" stop-color="#f08fb6"/></linearGradient></defs><path stroke="none" d="M60 8 H260 C260 70 178 90 178 146 H142 C142 90 60 70 60 8Z"/></svg>`;
const mc = `<div class="mc">${["#8a4be0", "#f08fb6", "#5fb4ee", "#ffb27a", "#4a1f9c", "#b99bf0"].map(c => `<i style="--c:${c}"></i>`).join("")}</div>`;
$("bento").innerHTML = [
  ["w", genie, "Animações de janela", "Minimizar escorre para o ícone no Dock com o efeito Genie. Abrir, fechar e restaurar também são animados, nos apps que você já usa."],
  ["w", mc, "Mission Control e Stage Manager", "Todas as janelas ao vivo em uma tela só, ou grupos na lateral para focar em um trabalho de cada vez."],
  ["", svg("folder"), "Explorador novo", "Arquivos separados por Hoje, Ontem e Esta semana, em vidro e com barra lateral."],
  ["", svg("search"), "Spotlight", "Ache apps e arquivos, faça contas e rode ações do sistema."],
  ["", svg("hide"), "Esconder do Dock", "Botão direito no app e ele some. Alt+S mostra os escondidos."],
  ["", svg("pill"), "Dynamic Island", "Música e avisos em uma ilha no topo da tela."],
  ["", svg("sliders"), "Central de Controle", "Volume, redes, foco e perfis em um painel de duas colunas."],
  ["", svg("clip"), "Área de transferência", "Histórico criptografado, que fica só no seu PC."],
  ["", svg("bolt"), "Otimizador", "Processos, inicialização e limpeza, com explicação antes de cada ação."],
  ["", svg("game"), "Gaming Mode", "Desliga os efeitos quando reconhece um jogo em tela cheia."],
  ["", `<img src="img/g1.webp" alt="" width="84" height="84" loading="lazy" style="justify-self:start">`, "Modo Gatos", "Oito gatos voando pela tela, cada um no seu canto. Clique em um: ele mia, gira e foge."]
].map(([w, p, t, d]) => `<article class="glass ${w}"><div class="p">${p}</div><h3>${t}</h3><p>${d}</p></article>`).join("");

const k = s => s.split("+").map(x => `<kbd>${x}</kbd>`).join(" ");
$("keys").innerHTML = [["Spotlight", "Alt+Espaço"], ["Mostrar apps escondidos", "Alt+S"], ["Trocar de janela com miniaturas", "Alt+Tab"], ["Explorador", "Win+E"], ["Mission Control", "Ctrl+Alt+J"], ["Launchpad", "Tecla Windows"]].map(([t, s]) => `<div><dt>${t}</dt><dd>${k(s)}</dd></div>`).join("");
$("trust").innerHTML = [["Sair devolve tudo", "A barra de tarefas e o espaço da tela voltam como estavam."], ["Se ele cair, a barra volta", "Um processo guardião restaura a barra de tarefas sozinho."], ["Nada de mexer na proteção", "Defender, Firewall e Windows Update ficam como estão."], ["Sem injetar código", "Ele não altera outros programas e não instala drivers."], ["Desafixar não desinstala", "Desinstalar é outra opção, e sempre pede confirmação."], ["Desinstala pelo Windows", "Aparece em Configurações, na lista de aplicativos."]].map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join("");
const F = [["Hoje", [["Trilha final.mp3", "09:12", "#f08fb6"], ["Capa do vídeo.png", "08:40", "#5fb4ee"]]], ["Ontem", [["Projeto do jogo.zip", "21:05", "#ffb27a"], ["Roteiro.docx", "18:22", "#8a4be0"]]], ["No início desta semana", [["Fotos da viagem", "seg", "#5fc7ff"], ["Orçamento.xlsx", "seg", "#6cc79a"]]]];
$("files").innerHTML = F.map(([g, l]) => `<h4>${g}</h4>` + l.map(([n, h, c]) => `<div><i style="background:${c}"></i><span>${n}</span><small>${h}</small></div>`).join("")).join("");

// ---------- mesa de demonstracao ----------
const win = $("win"), spot = $("spot"), cats = $("cats"), dock = $("dock");
const openWin = () => win.classList.toggle("min"), openSpot = () => { spot.hidden = !spot.hidden; if (!spot.hidden) $("q").focus({ preventScroll: true }); };
const apps = [["Explorador", "#5ac8fa,#1f6fe0", svg("folder"), openWin], ["Spotlight", "#8e8e98,#4d4d57", svg("search"), openSpot], ["Dynamic Island", "#ff9ec4,#d8407f", svg("music"), () => $("island").click()], ["Modo Gatos", "#efe6ff,#b99bf0", '<img src="img/icon.webp" alt="">', () => { cats.classList.toggle("on"); fly(); }], ["Restaurar", "#b48cf2,#6b2fc4", svg("grid"), () => { win.classList.remove("min", "max"); spot.hidden = true; }]];
apps.forEach(([n, c, i, f]) => { const b = document.createElement("button"); b.setAttribute("aria-label", n); b.style.background = `linear-gradient(${c})`; b.innerHTML = i; b.onclick = f; dock.append(b); });
const icons = [...dock.children]; let mouse = null, raf = 0; const size = icons.map(() => 1);
// o vidro do Dock cresce no mesmo quadro que os icones
const step = () => {
  const base = innerWidth < 600 ? 38 : 48, mid = icons.map(b => b.offsetLeft + b.offsetWidth / 2), left = mouse === null ? 0 : dock.getBoundingClientRect().left; let busy = false;
  icons.forEach((b, i) => { const d = mouse === null ? 1e3 : Math.abs(mouse - left - mid[i]), to = 1 + .55 * Math.max(0, Math.cos(Math.min(d / 130, 1) * Math.PI / 2)); if (Math.abs(to - size[i]) < .004) { if (size[i] === to) return; size[i] = to; } else { size[i] += (to - size[i]) * .25; busy = true; } b.style.width = b.style.height = base * size[i] + "px"; });
  raf = busy ? requestAnimationFrame(step) : 0;
}, kick = () => { if (!raf && !still) raf = requestAnimationFrame(step); };
dock.onpointermove = e => { if (e.pointerType === "mouse") { mouse = e.clientX; kick(); } }; dock.onpointerleave = () => { mouse = null; kick(); }; addEventListener("resize", kick);
win.onclick = e => { const w = e.target.dataset.w; if (w) win.classList.toggle(w); };
$("island").onclick = e => { const b = e.currentTarget; b.setAttribute("aria-expanded", b.getAttribute("aria-expanded") !== "true"); };
$("q").oninput = e => { const v = e.target.value.trim(), m = v.match(/^(-?[\d.,]+)\s*([-+*x/])\s*(-?[\d.,]+)$/), r = $("res"); r.textContent = ""; let l = []; if (m) { const a = +m[1].replace(",", "."), b = +m[3].replace(",", "."); l = [`${v} = ${+({ "+": a + b, "-": a - b, "*": a * b, x: a * b, "/": a / b }[m[2]]).toFixed(6)}`.replace(".", ",")]; } else if (v) l = apps.map(a => a[0]).filter(n => n.toLowerCase().includes(v.toLowerCase())); l.forEach(t => { const d = document.createElement("div"); d.textContent = t; r.append(d); }); };
$("desk").addEventListener("keydown", e => { if (e.key === "Escape") spot.hidden = true; });
const clock = () => $("clock").textContent = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }); clock(); setInterval(clock, 2e4);

// gatos: cada um segue seu caminho e se afasta dos vizinhos
const herd = Array.from({ length: 8 }, (_, i) => { const el = new Image(); el.alt = ""; cats.append(el); el.draggable = false; el.onclick = e => pet(i, e); return { el, x: (i % 4 + .5) / 4, y: i < 4 ? .25 : .68, a: i * 2.4, s: .035 + i % 3 * .012 }; }); let flying = 0, last = 0;
function place(dt) {
  const W = cats.clientWidth, H = cats.clientHeight; for (const c of herd) { let vx = Math.cos(c.a) * c.s, vy = Math.sin(c.a) * c.s; for (const o of herd) if (o !== c) { const dx = c.x - o.x, dy = (c.y - o.y) * H / W, d = Math.hypot(dx, dy) || .01; if (d < .22) { vx += dx / d * (.22 - d) * .7; vy += dy / d * (.22 - d) * .7; } } if (c.d > 0) { vx += Math.cos(c.a) * .42 * c.d; vy += Math.sin(c.a) * .42 * c.d; c.d -= dt / .9; } c.x += vx * dt; c.y += vy * dt * W / H; if (c.x < .06 || c.x > .94) c.a = Math.PI - c.a; if (c.y < .14 || c.y > .82) c.a = -c.a; c.x = Math.min(.94, Math.max(.06, c.x)); c.y = Math.min(.82, Math.max(.14, c.y)); c.el.style.transform = `translate(${c.x * W}px,${c.y * H}px) translate(-50%,-50%) rotate(${Math.sin(c.a + c.x * 9) * 9}deg)`; }
}
const loop = t => { place(Math.min(.05, (t - last) / 1e3)); last = t; flying = cats.classList.contains("on") && seen ? requestAnimationFrame(loop) : 0; }; let seen = true;
function pet(i, e) {
  const c = herd[i], r = c.el.getBoundingClientRect(); c.a = Math.atan2(r.top + r.height / 2 - e.clientY, r.left + r.width / 2 - e.clientX); c.d = 1;
  if (!still) c.el.animate([{ rotate: "0deg", scale: .72 }, { scale: 1.08, offset: .7 }, { rotate: "360deg", scale: 1 }], { duration: 650, easing: "ease-in-out" });
  const b = document.createElement("b"); b.textContent = ["miau!", "miau ♥", "prrr ♥", "nhau!"][Math.random() * 4 | 0]; b.style.left = c.x * 100 + "%"; b.style.top = c.y * 100 + "%"; cats.append(b); b.animate([{ opacity: 0, translate: "-50% -30px" }, { opacity: 1, offset: .15 }, { opacity: 1, offset: .7 }, { opacity: 0, translate: "-50% -84px" }], 1200).onfinish = () => b.remove();
}
function fly() { for (const [i, c] of herd.entries()) if (!c.el.src) c.el.src = `img/g${i + 1}.webp`; place(0); if (!flying && !still && cats.classList.contains("on")) { last = performance.now(); flying = requestAnimationFrame(loop); } }
const eye = new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen && cats.classList.contains("on")) fly(); }); eye.observe($("desk"));

// ---------- crescer perto do cursor, com os vizinhos acompanhando ----------
document.querySelectorAll("nav .btn, .mark, .get .btn, .get img").forEach(e => { e.classList.add("mag"); e.onpointerenter = p => { if (p.pointerType === "mouse") e.style.scale = 1.1; }; e.onpointerleave = () => e.style.scale = ""; });
if (!still) document.querySelectorAll("[data-mag]").forEach(box => {
  const kids = [...box.children], max = +box.dataset.mag; let mid = [], reach = 1, x = 0, y = 0, tick = 0;
  // posicoes lidas uma vez por entrada (offset* ignora a escala), nada de layout enquanto o mouse anda
  const enter = () => { box.classList.add("near"); const r = box.getBoundingClientRect(), o = kids[0].offsetParent === box ? [0, 0] : [box.offsetLeft, box.offsetTop]; mid = kids.map(k => [k.offsetLeft - o[0], k.offsetTop - o[1], k.offsetWidth, k.offsetHeight]); reach = Math.max(90, Math.min(260, r.width / 3)); };
  const draw = () => { tick = 0; const r = box.getBoundingClientRect(), px = x - r.left, py = y - r.top; kids.forEach((k, i) => { const [l, t, w, h] = mid[i], dx = Math.max(l - px, 0, px - l - w), dy = Math.max(t - py, 0, py - t - h), f = Math.cos(Math.min(Math.hypot(dx, dy) / reach, 1) * Math.PI / 2); k.style.scale = (1 + max * f * f * (dx + dy ? .6 : 1)).toFixed(4); }); };
  box.addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; if (!mid.length) enter(); x = e.clientX; y = e.clientY; tick ||= requestAnimationFrame(draw); }, { passive: true });
  box.addEventListener("pointerleave", () => { cancelAnimationFrame(tick); tick = 0; mid = []; box.classList.remove("near"); kids.forEach(k => k.style.scale = ""); }); box.addEventListener("toggle", () => mid = [], true);
});
// animacoes fora da tela ficam pausadas
const pause = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("off", !e.isIntersecting))); [$("desk"), $("bento").firstElementChild].forEach(e => pause.observe(e));

// ---------- refracao real nas bordas (so navegadores Chromium; nos outros fica o desfoque) ----------
if (navigator.userAgentData?.brands.some(b => b.brand === "Chromium")) {
  const NS = "http://www.w3.org/2000/svg", defs = document.createElementNS(NS, "svg"); defs.setAttribute("style", "position:absolute;width:0;height:0"); document.body.append(defs);
  const lens = (el, n) => {
    const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight); if (!w || !h) return; const R = Math.min(parseFloat(getComputedStyle(el).borderRadius) || 0, h / 2, w / 2), edge = Math.min(22, h / 2.5), cv = document.createElement("canvas"), q = 2; cv.width = Math.ceil(w / q); cv.height = Math.ceil(h / q); const g = cv.getContext("2d"), im = g.createImageData(cv.width, cv.height);
    for (let y = 0; y < cv.height; y++) for (let x = 0; x < cv.width; x++) { const px = x * q - w / 2, py = y * q - h / 2, ax = Math.abs(px) - (w / 2 - R), ay = Math.abs(py) - (h / 2 - R); let nx = 0, ny = 0, d; if (ax > 0 && ay > 0) { const m = Math.hypot(ax, ay); d = R - m; nx = ax / m; ny = ay / m; } else if (ax > ay) { d = R - ax; nx = 1; } else { d = R - ay; ny = 1; } const f = Math.max(0, 1 - Math.max(0, d) / edge) ** 2, i = (y * cv.width + x) * 4; im.data[i] = 128 - Math.sign(px) * nx * f * 127; im.data[i + 1] = 128 - Math.sign(py) * ny * f * 127; im.data[i + 2] = 128; im.data[i + 3] = 255; }
    g.putImageData(im, 0, 0); document.getElementById("lens" + n)?.remove(); const f = document.createElementNS(NS, "filter"); f.id = "lens" + n; for (const [a, v] of Object.entries({ x: 0, y: 0, width: w, height: h, filterUnits: "userSpaceOnUse", primitiveUnits: "userSpaceOnUse", "color-interpolation-filters": "sRGB" })) f.setAttribute(a, v);
    f.innerHTML = `<feImage href="${cv.toDataURL()}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="46" xChannelSelector="R" yChannelSelector="G"/>`; defs.append(f); el.style.backdropFilter = `blur(7px) url(#lens${n}) saturate(1.6)`;
  };
  const ro = new ResizeObserver(es => es.forEach(e => lens(e.target, e.target.dataset.lens))); document.querySelectorAll("[data-lens]").forEach((el, i) => { el.dataset.lens = i + 1; ro.observe(el); });
}
