/* Blooming Games · motor
   Cada jogo se registra com G.add({...}) e recebe um contexto com as palavras, frases e itens de
   gramática da unit escolhida (dados do Trails). Todos os jogos funcionam em qualquer nível e unit. */
(function(){
const IMG = n => !n ? null : n.includes("/") ? "assets/trails/img/" + n.split("/")[1] + ".png?v=2" : "assets/banco/canva-" + n + ".png";
const NIVEIS = ["A1","A2","B1","B2","C1"].filter(L => window.TRAILS && TRAILS[L]);
const PACKS = [
  ["classicos", "Clássicos", "Match, sort, unjumble e mais"],
  ["arcade", "Arcade", "Rápidos e cheios de ação"],
  ["palavras", "Palavras", "Soletrar, caçar e adivinhar"],
  ["memoria", "Memória e cartas", "Lembrar, virar e falar"],
  ["aula", "Na aula e ao vivo", "Telão, times e disputa no celular"]
];
const CHAVE = "bl_games_v1";
let PREF = {L:"A1", u:0, mix:false};
try { Object.assign(PREF, JSON.parse(localStorage.getItem(CHAVE)) || {}); } catch(e) {}
const salvaPref = () => { try { localStorage.setItem(CHAVE, JSON.stringify(PREF)); } catch(e) {} };

const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, "'").replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ").trim();
function fala(t){ try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = .92; speechSynthesis.speak(u); } catch(e) {} }

/* sons curtinhos */
let AC = null;
function bip(tipo){
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime;
    const notas = tipo === "ok" ? [660, 990] : tipo === "fim" ? [523, 659, 784, 1046] : [220, 160];
    o.type = tipo === "err" ? "square" : "sine";
    notas.forEach((f, i) => o.frequency.setValueAtTime(f, t + i * .09));
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.12, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .09 * notas.length + .12);
    o.connect(g).connect(AC.destination); o.start(t); o.stop(t + .09 * notas.length + .15);
  } catch(e) {}
}

/* dados da seleção */
function dados(L, ui, mix){
  const us = TRAILS[L].units, sel = mix ? us.slice(0, ui + 1) : [us[ui]];
  const words = [], frases = [], gram = [], units = [];
  sel.forEach((u, k) => {
    const ws = u.vocab.map(v => ({en:v[0], pt:v[1], img:IMG(v[2]), u:u.id, ut:u.t}));
    const ig = u.iguais || [];
    ws.forEach(w => { w.grupo = (ig.find(g => g.includes(w.en)) || [w.en]).join("|"); });
    words.push(...ws);
    u.frases.forEach(f => frases.push({en:f[0], pt:f[1], alts:f[2] || [], u:u.id}));
    u.gram.forEach(g => gram.push({...g, u:u.id}));
    units.push({id:u.id, t:u.t, words:ws});
  });
  // sem palavras repetidas (mesmo en)
  const vistos = new Set(), w2 = words.filter(w => !vistos.has(norm(w.en)) && vistos.add(norm(w.en)));
  return {words:w2, frases, gram, units, L, ui, mix};
}

/* ---------- registro ---------- */
const G = window.G = {jogos:[], add(j){ this.jogos.push(j); }, util:{shuf, esc, norm, fala, bip, IMG}, me:() => ME, adm:() => ADM, dados:() => dados(PREF.L, PREF.u, PREF.mix)};
let ADM = false;
let ME = null, XP = 0, REC = {};

async function carregaXP(){
  try {
    const { data } = await B.sb.from("game_scores").select("game,score,total,xp").eq("profile_id", ME.id);
    XP = 0; REC = {};
    (data || []).forEach(r => { XP += r.xp || 0; const p = r.total ? Math.round(100 * r.score / r.total) : 0; REC[r.game] = Math.max(REC[r.game] || 0, p); });
  } catch(e) {}
}

/* ---------- hub ---------- */
const hub = document.getElementById("hub");
const ESTRELA = '<svg viewBox="0 0 24 24"><path fill="#F2B705" d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7-6.3-3.9-6.3 3.9 1.7-7L2 9.5l7.1-.6z"/></svg>';
function desenhaHub(){
  if (!NIVEIS.includes(PREF.L)) PREF.L = NIVEIS[0];
  const us = TRAILS[PREF.L].units; if (PREF.u >= us.length) PREF.u = 0;
  const d = dados(PREF.L, PREF.u, PREF.mix);
  hub.innerHTML = `
  <a class="gvolta" href="area.html">&#8249; My area</a>
  <div class="ghead"><h1>Games</h1><div class="gxp" title="Games XP">${ESTRELA}${XP} XP</div></div>
  <p class="gsub">Escolha o nível e a unit. Todos os jogos usam as palavras e frases dela.</p>
  <div class="gfiltro">
    <div class="lin"><label>Nível</label>${NIVEIS.map(n => `<button class="chip ${n===PREF.L?"on":""}" data-n="${n}">${n}</button>`).join("")}</div>
    <div class="lin"><label>Unit</label><select class="gsel" id="selu">${us.map((u,i) => `<option value="${i}" ${i===PREF.u?"selected":""}>Unit ${i+1} · ${esc(u.t)}</option>`).join("")}</select></div>
    <div class="lin"><label>Conteúdo</label><button class="chip ${!PREF.mix?"on":""}" data-mix="0">Só esta unit</button><button class="chip ${PREF.mix?"on":""}" data-mix="1">Esta + anteriores</button></div>
  </div>
  ${PACKS.map(([id, nome, sub]) => {
    const js = G.jogos.filter(j => j.pack === id);
    return `<div class="gpack"><h2>${nome}</h2><span>${sub}</span></div>
    <div class="ggrid">${js.map(j => {
      const ok = !j.pode || j.pode(d);
      return `<button class="gcard ${ok?"":"off"}" data-j="${j.id}" style="--c:${j.cor}" ${ok?"":"disabled"}>
        ${REC[j.id] != null ? `<span class="rec">${REC[j.id]}%</span>` : ""}
        <span class="gi">${j.ic}</span><b>${j.nome}</b><small>${j.desc}</small></button>`;
    }).join("") || `<p class="muted" style="grid-column:1/-1;margin:0">Chegando em breve.</p>`}</div>`;
  }).join("")}`;
  hub.querySelectorAll("[data-n]").forEach(b => b.onclick = () => { PREF.L = b.dataset.n; PREF.u = 0; salvaPref(); desenhaHub(); });
  hub.querySelector("#selu").onchange = e => { PREF.u = +e.target.value; salvaPref(); desenhaHub(); };
  hub.querySelectorAll("[data-mix]").forEach(b => b.onclick = () => { PREF.mix = b.dataset.mix === "1"; salvaPref(); desenhaHub(); });
  hub.querySelectorAll("[data-j]").forEach(b => b.onclick = () => joga(G.jogos.find(j => j.id === b.dataset.j)));
}

/* ---------- partida ---------- */
const tela = document.getElementById("jogo"), area = document.getElementById("jarea");
const bar = document.getElementById("jbar"), pts = document.querySelector("#jpts b"), tempo = document.getElementById("jtempo");
let P = null;
document.getElementById("jsair").onclick = () => sair();
function sair(){ if (P) { clearInterval(P.tm); P.parar && P.parar(); } P = null; tela.hidden = true; document.body.style.overflow = ""; try { speechSynthesis.cancel(); } catch(e) {} desenhaHub(); }

function joga(j){
  const d = dados(PREF.L, PREF.u, PREF.mix);
  P = {j, d, ok:0, err:0, t0:Date.now(), tm:null, parar:null, acabou:false};
  tela.hidden = false; document.body.style.overflow = "hidden";
  bar.style.width = "0"; pts.textContent = "0"; tempo.textContent = "0:00";
  P.tm = setInterval(() => { const s = Math.floor((Date.now() - P.t0) / 1000); tempo.textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }, 500);
  const ctx = {
    el: area, ...d, util: G.util,
    acerto(n = 1){ P.ok += n; pts.textContent = P.ok; bip("ok"); },
    erro(){ P.err++; bip("err"); },
    prog(x){ bar.style.width = Math.max(0, Math.min(1, x)) * 100 + "%"; },
    aoParar(fn){ P.parar = fn; },
    fim(total, opts){ terminar(total, opts); },
    vivo: () => P && P.j === j && !P.acabou,
    sair: () => sair(),
    tela: (on) => tela.classList.toggle("telao", !!on),
    pontos: (n) => { pts.textContent = n; }
  };
  tela.classList.remove("telao");
  document.querySelector(".jtop").style.display = j.semTopo ? "none" : "";
  area.innerHTML = "";
  j.joga(ctx);
}

async function terminar(total, opts = {}){
  if (!P || P.acabou) return;
  if (P.j.semXP && opts.xp == null) { P.acabou = true; clearInterval(P.tm); P.parar && P.parar(); return; }
  P.acabou = true; clearInterval(P.tm); P.parar && P.parar();
  bar.style.width = "100%";
  const tot = Math.max(total || 0, P.ok), pct = tot ? Math.round(100 * P.ok / tot) : 0;
  const xp = opts.xp != null ? opts.xp : P.ok * 2 + (pct === 100 ? 5 : 0);
  const est = pct >= 90 ? 3 : pct >= 60 ? 2 : pct > 0 ? 1 : 0;
  const s = Math.floor((Date.now() - P.t0) / 1000);
  bip("fim");
  area.innerHTML = `<div class="fim">
    <div class="estrelas">${[1,2,3].map(k => `<svg viewBox="0 0 24 24" class="${k<=est?"on":""}"><path fill="${k<=est?"#F2B705":"#E3DDEE"}" d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7-6.3-3.9-6.3 3.9 1.7-7L2 9.5l7.1-.6z"/></svg>`).join("")}</div>
    <h2>${pct === 100 ? "Perfeito!" : pct >= 60 ? "Mandou bem!" : "Bora de novo?"}</h2>
    <div class="nums"><div><b style="color:var(--ok)">${P.ok}</b>acertos</div><div><b style="color:var(--err)">${P.err}</b>erros</div><div><b>${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}</b>tempo</div><div><b style="color:var(--g2)">+${xp}</b>XP</div></div>
    <div class="acoes"><button class="btn-g" id="denovo">Jogar de novo</button><button class="btn-g sec" id="outro">Outro jogo</button></div></div>`;
  const j = P.j, d = P.d;
  document.getElementById("denovo").onclick = () => joga(j);
  document.getElementById("outro").onclick = () => sair();
  XP += xp; REC[j.id] = Math.max(REC[j.id] || 0, pct);
  try { await B.sb.from("game_scores").insert({profile_id: ME.id, game: j.id, level: d.L, unit: d.mix ? "1-" + (d.ui + 1) : String(d.ui + 1), score: P.ok, total: tot, xp}); } catch(e) {}
}

/* ---------- início ---------- */
addEventListener("DOMContentLoaded", async () => {
  B.header({});
  const s = await B.requireLogin(); if (!s) return;
  ME = await B.profile();
  const a = B.access(ME);
  ADM = a.kind === "admin";
  if (!a.full) { hub.innerHTML = `<a class="gvolta" href="area.html">&#8249; My area</a><div class="card"><h2>Games are for Blooming students.</h2></div>`; return; }
  if (ME.level && NIVEIS.includes(String(ME.level).toUpperCase().slice(0,2)) && !localStorage.getItem(CHAVE)) PREF.L = String(ME.level).toUpperCase().slice(0,2);
  await carregaXP();
  desenhaHub();
});
})();
