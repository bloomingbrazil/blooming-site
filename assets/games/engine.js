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
let PREF = {L:"A1", u:0, mix:"banco"};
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
  const us = TRAILS[L].units, sel = mix === "banco" ? us : mix ? us.slice(0, ui + 1) : [us[ui]];
  const words = [], frases = [], gram = [], units = [];
  sel.forEach((u, k) => {
    const ws = u.vocab.map(v => ({en:v[0], pt:v[1], img:IMG(v[2]), u:u.id, ut:u.t, cat:u.sub}));
    const ig = u.iguais || [];
    ws.forEach(w => { w.grupo = (ig.find(g => g.includes(w.en)) || [w.en]).join("|"); });
    words.push(...ws);
    u.frases.forEach(f => frases.push({en:f[0], pt:f[1], alts:f[2] || [], u:u.id}));
    u.gram.forEach(g => gram.push({...g, u:u.id}));
    units.push({id:u.id, t:u.t, words:ws});
  });
  // sem palavras repetidas (mesmo en)
  if (mix === "banco" && window.BANCO && BANCO[L]) BANCO[L].trim().split("\n").forEach(l => { const [en, pt] = l.split("|"); words.push({en, pt, img:null, u:"banco", ut:"Banco", grupo:en}); });
  const vistos = new Set(), w2 = words.filter(w => !vistos.has(norm(w.en)) && vistos.add(norm(w.en)));
  agrupa(w2);
  return {words:w2, frases, gram, units, L, ui, mix};
}

/* palavras com o mesmo sentido em português ficam no mesmo grupo: nunca aparecem como distratoras
   umas das outras e todas são aceitas como resposta */
const sentidos = pt => String(pt).toLowerCase().replace(/\([^)]*\)/g, "").split(/[,;/]| ou /).map(x => norm(x)).filter(Boolean);
function agrupa(ws){
  const pai = {}, acha = x => pai[x] === x ? x : (pai[x] = acha(pai[x])), une = (a, b) => { pai[acha(a)] = acha(b); };
  ws.forEach(w => { pai[w.grupo] = pai[w.grupo] || w.grupo; });
  const porSentido = {};
  ws.forEach(w => sentidos(w.pt).forEach(t => { if (porSentido[t]) une(w.grupo, porSentido[t]); else porSentido[t] = w.grupo; }));
  ws.forEach(w => { w.grupo = acha(w.grupo); });
}
/* equivalentes extras aceitos quando o aluno DIGITA a resposta */
const EXTRA = {"bem":["well","fine","good","ok","okay","alright","all right"], "bom":["good","nice","great","fine"], "oi":["hi","hello","hey"], "ola":["hi","hello","hey"],
  "tchau":["bye","goodbye","see you"], "obrigado":["thanks","thank you"], "obrigada":["thanks","thank you"], "grande":["big","large","huge"], "pequeno":["small","little","tiny"],
  "bonito":["beautiful","pretty","handsome","nice","lovely"], "feliz":["happy","glad"], "triste":["sad","unhappy"], "rapido":["fast","quick"], "dificil":["difficult","hard"],
  "carro":["car"], "filme":["movie","film"], "loja":["shop","store"], "lixo":["trash","garbage","rubbish"], "ferias":["vacation","holiday","holidays"], "outono":["fall","autumn"],
  "calca":["pants","trousers"], "apartamento":["apartment","flat"], "celular":["phone","cell phone","mobile phone","cellphone"], "escada":["stairs","ladder"],
  "comecar":["start","begin"], "terminar":["finish","end"], "falar":["speak","talk","say"], "olhar":["look","look at","watch"], "ver":["see","watch","look"],
  "gostar":["like","enjoy"], "amigo":["friend","buddy","pal"], "crianca":["child","kid"], "criancas":["children","kids"], "doente":["sick","ill"], "cansado":["tired"],
  "lindo":["beautiful","gorgeous","lovely"], "esperto":["smart","clever","intelligent"], "inteligente":["smart","intelligent","clever"], "caro":["expensive"], "barato":["cheap"]};
function aceitasF(w, pool){
  const out = new Set([norm(w.en)]);
  (pool || []).forEach(x => { if (x.grupo === w.grupo) out.add(norm(x.en)); });
  sentidos(w.pt).forEach(t => (EXTRA[t] || []).forEach(e => out.add(norm(e))));
  return out;
}

/* ---------- registro ---------- */
const G = window.G = {aceitas: aceitasF, jogos:[], add(j){ this.jogos.push(j); }, util:{shuf, esc, norm, fala, bip, IMG}, me:() => ME, adm:() => ADM, dados:() => dados(PREF.L, PREF.u, PREF.mix)};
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
const PAL = [["#8B5CF6","#5B21B6"],["#EC5AA4","#BE2F7C"],["#0EA5E9","#1D4ED8"],["#F59E0B","#C2410C"],["#10B981","#047857"],["#F43F5E","#9F1239"],["#06B6D4","#0E7490"],["#A855F7","#7E22CE"],["#FB923C","#C2410C"],["#22C55E","#15803D"],["#6366F1","#3730A3"],["#E879F9","#A21CAF"]];
const PACKCOR = {classicos:["#8B5CF6","#5B21B6"], arcade:["#EC5AA4","#BE2F7C"], palavras:["#0EA5E9","#1D4ED8"], memoria:["#F59E0B","#C2410C"], aula:["#10B981","#047857"]};
const PACKNOME = {classicos:"Clássicos", arcade:"Arcade", palavras:"Palavras", memoria:"Memória", aula:"Em aula"};
const PACKICO = {classicos:'<path d="M4 7h7M4 12h7M4 17h7M15 7l5 5-5 5"/>', arcade:'<rect x="3" y="7" width="18" height="10" rx="4"/><path d="M7 12h3M8.5 10.5v3"/><circle cx="16" cy="12" r="1"/>', palavras:'<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/>', memoria:'<rect x="3" y="4" width="8" height="11" rx="2"/><rect x="13" y="9" width="8" height="11" rx="2"/>', aula:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>'};
const svgI = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const hoje = () => { const d = new Date(); return d.getFullYear() * 1000 + Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5); };
function jogoDoDia(d){
  const ok = G.jogos.filter(j => j.pack !== "aula" && (!j.pode || j.pode(d)));
  if (!ok.length) return null;
  return ok[(hoje() * 7919) % ok.length];
}
G.doDia = null;
/* "Ainda não sei" no Flip tiles: manda a palavra para a revisão da página Vocabulary (mesmo formato do vocab_state) */
G.revisar = async (w, L) => {
  if (!ME || !w || !w.u || w.u === "banco") return;
  const id = L + "|" + w.u + "|" + w.en, CH = "bl_vocab_proto_v1_" + ME.id;
  let loc = null, srv = null; try { loc = JSON.parse(localStorage.getItem(CH)); } catch(e) {}
  try { const { data } = await B.sb.from("vocab_state").select("data").eq("profile_id", ME.id).maybeSingle(); srv = data && data.data; } catch(e) {}
  const DB = Object.assign({cartas:{}, dia:{}, offset:0, modo:"mix", nivel:L}, [srv, loc].filter(Boolean).sort((x, y) => (y.ts || 0) - (x.ts || 0))[0] || {});
  const c = DB.cartas[id] || {s:"new", step:0, ivl:0, ease:2.5, reps:0, lapses:0, ok:0, err:0};
  if (c.s === "rev") { c.lapses++; c.ease = Math.max(1.3, c.ease - .2); c.ivl = Math.max(1, Math.round(c.ivl * .5)); c.s = "relearn"; } else c.s = c.s === "relearn" ? "relearn" : "learn";
  c.step = 0; c.err++; c.reps++; c.due = Date.now(); c.last = Date.now(); c.jogo = 1; DB.cartas[id] = c; DB.ts = Date.now();
  try { localStorage.setItem(CH, JSON.stringify(DB)); } catch(e) {}
  try { await B.sb.from("vocab_state").upsert({profile_id: ME.id, data: DB, updated_at: new Date().toISOString()}); } catch(e) {}
};
G.cor = i => PAL[((i % PAL.length) + PAL.length) % PAL.length];
G.corSt = i => { const [a, b] = G.cor(i); return `--c:${a};--d:${b}`; };
const CONT = "bl_games_cont";
const leCont = () => { try { return JSON.parse(localStorage.getItem(CONT)) || []; } catch(e) { return []; } };
function salvaCont(id, fase, nf){ try { const l = leCont().filter(x => x.id !== id); l.unshift({id, fase, nf}); localStorage.setItem(CONT, JSON.stringify(l.slice(0, 3))); } catch(e) {} }
function tiraCont(id){ try { localStorage.setItem(CONT, JSON.stringify(leCont().filter(x => x.id !== id))); } catch(e) {} }
const FECH = "bl_games_fech";
let fechadas = {}; try { fechadas = JSON.parse(localStorage.getItem(FECH)) || {}; } catch(e) {}

function desenhaHub(){
  if (!NIVEIS.includes(PREF.L)) PREF.L = NIVEIS[0];
  const us = TRAILS[PREF.L].units; if (PREF.u >= us.length) PREF.u = 0;
  const d = dados(PREF.L, PREF.u, PREF.mix);
  const dia = G.doDia = jogoDoDia(d);
  const fim = new Date(); fim.setHours(24, 0, 0, 0); const falta = Math.max(0, fim - Date.now()), fh = Math.floor(falta / 36e5), fm = Math.floor(falta % 36e5 / 6e4);
  const cont = leCont().map(c => ({...c, j: G.jogos.find(j => j.id === c.id)})).filter(c => c.j);
  let k = 0;
  hub.innerHTML = `
  <div class="h2top"><div><h1>Games</h1><p>Pratique jogando, no seu nível</p></div>
    <div class="h2xp"><span class="st">${ESTRELA}</span><div><small>XP DOS GAMES</small><b>${XP.toLocaleString("pt-BR")}</b></div><span class="lv">${PREF.L}</span></div></div>
  <div class="h2filtro">
    <div class="lin">${NIVEIS.map(n => `<button class="chip ${n===PREF.L?"on":""}" data-n="${n}">${n}</button>`).join("")}</div>
    <div class="lin"><button class="chip ${PREF.mix==="banco"?"on":""}" data-mix="banco">Banco do nível</button><button class="chip ${PREF.mix===true?"on":""}" data-mix="1">Unit + anteriores</button><button class="chip ${PREF.mix===false?"on":""}" data-mix="0">Só a unit</button>
    <select class="gsel" id="selu" ${PREF.mix==="banco"?"disabled":""}>${us.map((u,i) => `<option value="${i}" ${i===PREF.u?"selected":""}>Unit ${i+1} · ${esc(u.t)}</option>`).join("")}</select></div>
  </div>
  <div class="h2row">
    ${dia ? `<div class="h2dia" style="--c:${PAL[0][0]}"><small>JOGO DO DIA · XP EM DOBRO</small><h2>${dia.nome}</h2><p>${esc(dia.desc)}</p>
      <div class="lin"><button class="h2play" data-j="${dia.id}">&#9654; Jogar agora</button><span>Troca em ${fh}h ${fm}min</span></div>
      <div class="art">${svgI(dia.ic.replace(/^<svg[^>]*>|<\/svg>$/g, ""))}</div></div>` : ""}
    <div class="h2cont"><h3>Continuar jogando</h3>
      ${cont.length ? cont.map((c, i) => { const [a, b] = PAL[(i * 4) % PAL.length]; return `<button class="it" data-j="${c.id}" data-f="${c.fase}" style="--c:${a};--d:${b}"><span class="ic">${c.j.ic}</span><span class="tx"><b>${c.j.nome}</b><small>Fase ${c.fase + 1} de ${c.nf}</small></span><span class="ring" style="--w:${Math.round(100 * c.fase / c.nf)}%"><i>&#9654;</i></span></button>`; }).join("")
        : `<p class="vazio">Os jogos que você começar aparecem aqui, pra continuar de onde parou.</p>`}
    </div>
  </div>
  <h3 class="h2t">Escolha um tipo de jogo</h3>
  <div class="h2packs">${PACKS.map(([id]) => { const [a, b] = PACKCOR[id]; const n = G.jogos.filter(j => j.pack === id).length; return `<button class="pk" data-ir="${id}" style="--c:${a};--d:${b}"><b>${PACKNOME[id]}</b><span>${id === "aula" ? "Com a teacher" : n + " jogos"}</span>${svgI(PACKICO[id])}</button>`; }).join("")}</div>
  <h3 class="h2t">Todos os jogos</h3>
  ${PACKS.map(([id]) => {
    const js = G.jogos.filter(j => j.pack === id);
    return `<div class="h2sec ${fechadas[id] ? "fech" : ""}" id="sec-${id}"><button class="sh" data-sec="${id}"><b>${PACKNOME[id]}</b><i></i><span class="ch">&#8964;</span></button>
    <div class="h2grid">${js.map(j => {
      const ok = !j.pode || j.pode(d); const [a, b] = PAL[k++ % PAL.length];
      return `<button class="gc ${ok?"":"off"} ${dia && dia.id === j.id ? "dia" : ""}" data-j="${j.id}" style="--c:${a};--d:${b}" ${ok?"":"disabled"}>
        <b>${j.nome}</b><small>${esc(j.desc)}</small>${REC[j.id] != null ? `<em>${REC[j.id]}%</em>` : ""}<span class="gi">${j.ic}</span></button>`;
    }).join("")}</div></div>`;
  }).join("")}`;
  hub.querySelectorAll("[data-n]").forEach(b => b.onclick = () => { PREF.L = b.dataset.n; PREF.u = 0; salvaPref(); desenhaHub(); });
  hub.querySelector("#selu").onchange = e => { PREF.u = +e.target.value; salvaPref(); desenhaHub(); };
  hub.querySelectorAll("[data-mix]").forEach(b => b.onclick = () => { PREF.mix = b.dataset.mix === "banco" ? "banco" : b.dataset.mix === "1"; salvaPref(); desenhaHub(); });
  hub.querySelectorAll("[data-j]").forEach(b => b.onclick = () => joga(G.jogos.find(j => j.id === b.dataset.j), +(b.dataset.f || 0)));
  hub.querySelectorAll("[data-ir]").forEach(b => b.onclick = () => { const id = b.dataset.ir; if (fechadas[id]) { delete fechadas[id]; try { localStorage.setItem(FECH, JSON.stringify(fechadas)); } catch(e) {} document.getElementById("sec-" + id).classList.remove("fech"); } document.getElementById("sec-" + id).scrollIntoView({behavior: "smooth", block: "start"}); });
  hub.querySelectorAll("[data-sec]").forEach(b => b.onclick = () => { const id = b.dataset.sec, el = document.getElementById("sec-" + id); el.classList.toggle("fech"); if (el.classList.contains("fech")) fechadas[id] = 1; else delete fechadas[id]; try { localStorage.setItem(FECH, JSON.stringify(fechadas)); } catch(e) {} });
}

/* ---------- partida ---------- */
const tela = document.getElementById("jogo"), area = document.getElementById("jarea");
const bar = document.getElementById("jbar"), pts = document.querySelector("#jpts b"), tempo = document.getElementById("jtempo");
let P = null;
document.getElementById("jsair").onclick = () => sair();
function sair(){ if (P) { clearInterval(P.tm); paraTudo(P); P.acabou = true; } P = null; tela.hidden = true; document.body.style.overflow = ""; try { speechSynthesis.cancel(); } catch(e) {} desenhaHub(); }

const K = 14;            // palavras por fase
function joga(j, faseIni = 0){
  const d = dados(PREF.L, PREF.u, PREF.mix);
  const umaFase = j.semXP || j.umaFase;
  const nf = umaFase ? 1 : d.mix === "banco" ? 10 : d.mix ? 6 : 3;
  P = {j, d, ok:0, err:0, tot:0, t0:Date.now(), tm:null, paradas:[], acabou:false, fase: Math.min(faseIni || 0, Math.max(0, nf - 1)), nf, memo:{},
       pw: shuf(d.words), pf: shuf(d.frases), pg: shuf(d.gram)};
  tela.hidden = false; document.body.style.overflow = "hidden";
  bar.style.width = "0"; pts.textContent = "0"; tempo.textContent = "0:00";
  clearInterval(P.tm); P.tm = setInterval(() => { const s = Math.floor((Date.now() - P.t0) / 1000); tempo.textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }, 500);
  tela.classList.remove("telao", "neon");
  document.querySelector(".jtop").style.display = j.semTopo ? "none" : "";
  rodaFase();
}
/* fatia circular: cada fase usa palavras novas; quando acabam, volta embaralhado */
function fatia(lista, f, n){ if (lista.length <= n) return shuf(lista); const out = []; for (let i = 0; i < n; i++) out.push(lista[(f * n + i) % lista.length]); return out; }
function rodaFase(){
  const j = P.j, d = P.d, f = P.fase, minha = P;
  const words = j.semXP || j.umaFase ? d.words : fatia(P.pw, f, Math.max(K, j.porFase || 0));
  const ctx = {
    el: area, ...d, words, frases: j.semXP || j.umaFase ? d.frases : fatia(P.pf, f, 8), gram: j.semXP || j.umaFase ? d.gram : fatia(P.pg, f, 8),
    todas: d.words, fase: f, nf: P.nf, util: G.util,
    memo: (k, fn) => (minha.memo[k] = minha.memo[k] || fn()),
    acerto(n = 1){ minha.ok += n; pts.textContent = minha.ok; bip("ok"); },
    erro(){ minha.err++; bip("err"); },
    prog(x){ bar.style.width = ((f + Math.max(0, Math.min(1, x))) / minha.nf) * 100 + "%"; },
    aoParar(fn){ minha.paradas.push(fn); },
    fim(total, opts){ fimFase(minha, f, total, opts); },
    vivo: () => P === minha && !minha.acabou && minha.fase === f,
    sair: () => sair(),
    tela: (on) => tela.classList.toggle("telao", !!on),
    neon: () => tela.classList.add("neon"),
    pontos: (n) => { pts.textContent = n; }
  };
  area.innerHTML = "";
  j.joga(ctx);
  const fb = document.getElementById("jfase"); fb.hidden = P.nf <= 1; fb.textContent = "Fase " + (f + 1) + "/" + P.nf;
}
function paraTudo(p){ p.paradas.forEach(fn => { try { fn(); } catch(e) {} }); p.paradas = []; }
function fimFase(p, f, total, opts){
  if (P !== p || p.acabou || p.fase !== f) return;
  p.tot += Math.max(total || 0, 0);
  paraTudo(p);
  if (f + 1 >= p.nf || (opts && opts.xp != null)) return terminar(p.tot, opts || {});
  p.fase++;
  if (!p.j.semXP && !p.j.umaFase) salvaCont(p.j.id, p.fase, p.nf);
  bip("fim");
  area.innerHTML = `<div class="fim"><h2>Fase ${f + 1} concluída!</h2>
    <div class="nums"><div><b style="color:var(--ok)">${p.ok}</b>acertos</div><div><b style="color:var(--err)">${p.err}</b>erros</div></div>
    <p class="jdica" style="margin:0">Próxima: fase ${f + 2} de ${p.nf}, com palavras novas.</p>
    <div class="acoes"><button class="btn-g" id="cont">Continuar</button><button class="btn-g sec" id="parar">Parar e ver resultado</button></div></div>`;
  document.getElementById("cont").onclick = () => rodaFase();
  document.getElementById("parar").onclick = () => terminar(p.tot, {});
}

async function terminar(total, opts = {}){
  if (!P || P.acabou) return;
  if (P.j.semXP && opts.xp == null) { P.acabou = true; clearInterval(P.tm); paraTudo(P); return; }
  P.acabou = true; clearInterval(P.tm); paraTudo(P);
  bar.style.width = "100%";
  const tot = Math.max(total || 0, P.ok), pct = tot ? Math.round(100 * P.ok / tot) : 0;
  const dobro = G.doDia && G.doDia.id === P.j.id ? 2 : 1;
  const xp = (opts.xp != null ? opts.xp : P.ok * 2 + (pct === 100 ? 5 : 0)) * dobro;
  tiraCont(P.j.id);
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
  try { await B.sb.from("game_scores").insert({profile_id: ME.id, game: j.id, level: d.L, unit: d.mix === "banco" ? "banco" : d.mix ? "1-" + (d.ui + 1) : String(d.ui + 1), score: P.ok, total: tot, xp}); } catch(e) {}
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

/* encaixe automático: se um jogo não couber na altura da tela, ele encolhe até caber (rede de segurança para todos os jogos) */
(function(){
  let agendado = false;
  function encaixa(){
    agendado = false;
    const ar = document.getElementById("jarea"), corpo = ar && ar.parentElement; if (!ar || !corpo || document.getElementById("jogo").hidden) return;
    ar.style.zoom = 1;
    const cs = getComputedStyle(corpo), disp = corpo.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    const precisa = ar.scrollHeight;
    if (precisa > disp + 2) ar.style.zoom = Math.max(.55, Math.floor(disp / precisa * 100) / 100);
  }
  const pede = () => { if (!agendado) { agendado = true; requestAnimationFrame(encaixa); } };
  document.addEventListener("DOMContentLoaded", () => {
    const ar = document.getElementById("jarea"); if (!ar) return;
    new MutationObserver(ms => { if (ms.some(m => !(m.target.closest && m.target.closest(".arena,.labi,.fliper")))) pede(); }).observe(ar, {childList: true, subtree: true});
    addEventListener("resize", pede);
    if (window.visualViewport) visualViewport.addEventListener("resize", pede);
  });
  G.encaixa = pede;
})();
