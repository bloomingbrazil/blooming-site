/* Pacote 3 · Palavras */
(function(){
const {shuf, esc, norm, fala} = G.util;
const S = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const simples = (ws, min = 3, max = 10) => { const v = new Set(); return shuf(ws.filter(w => new RegExp(`^[a-z]{${min},${max}}$`, "i").test(w.en))).filter(w => !v.has(w.en.toLowerCase()) && v.add(w.en.toLowerCase())); };
const compacta = ws => { const v = new Set(); return shuf(ws.map(w => ({...w, s: w.en.toLowerCase().replace(/[\s-]/g, "")})).filter(w => /^[a-z]{3,10}$/.test(w.s))).filter(w => !v.has(w.s) && v.add(w.s)); };
const pista = w => (window.DICAS && DICAS[w.en.toLowerCase()]) || w.cat || "";
const dica = w => `<div class="carta" style="padding:14px">${w.img ? `<img src="${w.img}" alt="" style="max-height:90px">` : ""}<div class="trad" style="font-size:17px;font-weight:600">${esc(w.pt)}</div></div>`;
const ONDA = Array.from({length: 34}, (_, i) => `<i style="height:${Math.round(18 + Math.abs(Math.sin(i * 1.7) * 60 + Math.sin(i * .5) * 22))}%"></i>`).join("");
const LINHAS = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];
function teclado(el, aoTeclar, extra){
  el.innerHTML = LINHAS.map((l, k) => `<div class="ln">${k === 2 && extra ? `<button class="g" data-t="enter">${extra[0]}</button>` : ""}${[...l].map(ch => `<button data-t="${ch}">${ch}</button>`).join("")}${k === 2 && extra ? `<button class="g" data-t="del">${extra[1]}</button>` : ""}</div>`).join("");
  el.querySelectorAll("button").forEach(b => b.onclick = () => aoTeclar(b.dataset.t, b));
  const tec = e => { if (e.ctrlKey || e.metaKey) return; const k = e.key.toLowerCase(); if (/^[a-z]$/.test(k)) aoTeclar(k, el.querySelector(`[data-t="${k}"]`)); else if (k === "enter") aoTeclar("enter"); else if (k === "backspace") aoTeclar("del"); };
  addEventListener("keydown", tec); return () => removeEventListener("keydown", tec);
}

/* 1 · Hangman */
G.add({id:"hangman", pack:"palavras", nome:"Hangman", desc:"Adivinhe a palavra letra por letra", cor:"#5b3fb8",
  ic:S('<path d="M4 21h10M7 21V3h9v3"/><circle cx="16" cy="8.5" r="2.5"/><path d="M16 11v5M14 13h4M16 16l-2 3M16 16l2 3"/>'),
  pode: d => simples(d.todas || d.words, 3, 12).filter(w => window.DICAS && DICAS[w.en.toLowerCase()]).length >= 2,
  joga(c){
    const ws = simples(c.todas.filter(w => window.DICAS && DICAS[w.en.toLowerCase()]), 3, 12).slice(0, 6), total = ws.length; let n = 0, tira = null;
    c.aoParar(() => tira && tira());
    const partes = ['<circle cx="70" cy="38" r="12"/>','<path d="M70 50v38"/>','<path d="M70 60l-16 14"/>','<path d="M70 60l16 14"/>','<path d="M70 88l-14 22"/>','<path d="M70 88l14 22"/>'];
    function prox(){
      const w = ws[n], alvo = w.en.toLowerCase(), achadas = new Set(); let erros = 0, acabou = false;
      c.el.innerHTML = `<div class="nt"><h2>Hangman</h2></div><div class="forca"><div class="fcard"><svg viewBox="0 0 120 130" fill="none" stroke="#7C3AED" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 124h60M30 124V8h40v18" stroke="#C4B5FD"/><g id="boneco"></g></svg></div><div class="fcat"><small>CATEGORY</small><b>${esc(pista(w))}</b><span id="ch">${alvo.length} letras · 6 chances restantes</span></div></div>
        <div class="pecas" id="sl">${[...alvo].map((_, i) => `<i style="${G.corSt(i)}"></i>`).join("")}</div><div class="fb" id="fb"></div><div class="teclado t2" id="tc"></div>`;
      const sl = [...c.el.querySelectorAll("#sl i")], bon = c.el.querySelector("#boneco"), fb = c.el.querySelector("#fb");
      tira && tira();
      tira = teclado(c.el.querySelector("#tc"), (t, b) => {
        if (acabou || !/^[a-z]$/.test(t) || achadas.has(t) || (b && b.classList.contains("usada"))) return;
        b && b.classList.add("usada", alvo.includes(t) ? "v" : "x");
        if (alvo.includes(t)) { achadas.add(t); [...alvo].forEach((ch, i) => { if (ch === t) { sl[i].textContent = ch; sl[i].classList.add("on"); } });
          if ([...alvo].every(ch => achadas.has(ch))) { acabou = true; c.acerto(); fala(w.en); fb.className = "fb ok"; fb.textContent = "Isso aí!"; fim(); } }
        else { erros++; bon.insertAdjacentHTML("beforeend", partes[erros - 1]); c.el.querySelector("#ch").textContent = alvo.length + " letras · " + (6 - erros) + " chances restantes"; if (erros >= partes.length) { acabou = true; c.erro(); fb.className = "fb err"; fb.textContent = "Era: " + w.en; sl.forEach((s, i) => { s.textContent = alvo[i]; s.classList.add("on"); }); fim(); } }
      });
      const fim = () => { n++; c.prog(n / total); setTimeout(() => n < total ? prox() : c.fim(total), 1500); };
    }
    prox();
  }
});

/* 2 · Wordsearch: toque na primeira e na última letra */
G.add({id:"wordsearch", pack:"palavras", nome:"Wordsearch", desc:"Ache as palavras no caça-palavras", cor:"#2AA3B8",
  ic:S('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 7l10 10"/><path d="M7 12h3M14 7v3"/>'),
  pode: d => compacta(d.words).length >= 4,
  joga(c){
    const ws = compacta(c.words).slice(0, 8), N = Math.max(10, ...ws.map(w => w.s.length));
    const g = Array.from({length: N}, () => Array(N).fill("")), colocadas = [];
    const dirs = [[1,0],[0,1],[1,1]];
    for (const w of ws.sort((a, b) => b.s.length - a.s.length)) {
      const p = w.s;
      for (let tent = 0; tent < 200; tent++) {
        const [dx, dy] = dirs[Math.floor(Math.random() * dirs.length)];
        const x0 = Math.floor(Math.random() * (N - (dx ? p.length - 1 : 0))), y0 = Math.floor(Math.random() * (N - (dy ? p.length - 1 : 0)));
        if ([...p].every((ch, i) => !g[y0 + dy*i][x0 + dx*i] || g[y0 + dy*i][x0 + dx*i] === ch)) {
          [...p].forEach((ch, i) => g[y0 + dy*i][x0 + dx*i] = ch); colocadas.push({w, x0, y0, dx, dy, ok:false}); break; }
      }
    }
    const AZ = "abcdefghijklmnopqrstuvwxyz";
    g.forEach(l => l.forEach((ch, x) => { if (!ch) l[x] = AZ[Math.floor(Math.random() * 26)]; }));
    const total = colocadas.length; let achou = 0, ini = null;
    c.el.innerHTML = `<div class="nt"><h2>Wordsearch</h2><p>Arraste da primeira até a última letra (ou toque nas duas)</p></div>
      <div class="wsw"><div class="sopac"><div class="sopa" id="sp" style="grid-template-columns:repeat(${N},1fr)">${g.flatMap((l, y) => l.map((ch, x) => `<span data-x="${x}" data-y="${y}">${ch}</span>`)).join("")}</div></div>
      <div class="lista" id="ls">${colocadas.map((p, i) => `<span data-i="${i}" title="${esc(p.w.pt)}" style="${G.corSt(i)}">${esc(p.w.en)}</span>`).join("")}</div></div>`;
    const cel = (x, y) => c.el.querySelector(`#sp [data-x="${x}"][data-y="${y}"]`), sp = c.el.querySelector("#sp");
    const capsula = (p, k) => { const a = cel(p.x0, p.y0), b = cel(p.x0 + p.dx*(p.w.s.length-1), p.y0 + p.dy*(p.w.s.length-1)), sz = a.offsetWidth;
      const ax = a.offsetLeft + sz / 2, ay = a.offsetTop + sz / 2, bx = b.offsetLeft + sz / 2, by = b.offsetTop + sz / 2, len = Math.hypot(bx - ax, by - ay) + sz * .92, ang = Math.atan2(by - ay, bx - ax);
      const e = document.createElement("i"); e.className = "cap"; e.setAttribute("style", G.corSt(k) + `;left:${ax}px;top:${ay}px;width:${len}px;height:${sz * .9}px;transform:translate(-${sz * .46}px,-50%) rotate(${ang}rad);transform-origin:${sz * .46}px 50%`); sp.appendChild(e); };
    let arr = null;
    sp.addEventListener("pointerdown", e => { const s = e.target.closest("span"); if (s) arr = s; });
    sp.addEventListener("pointerup", e => { const el = document.elementFromPoint(e.clientX, e.clientY), s = el && el.closest("#sp span"); if (arr && s && s !== arr) { ini = null; c.el.querySelectorAll("#sp .sel").forEach(x => x.classList.remove("sel")); ini = [+arr.dataset.x, +arr.dataset.y]; arr = null; s.onclick(); s.dataset.skip = 1; } else arr = null; });
    c.el.querySelectorAll("#sp span").forEach(s => s.onclick = () => {
      if (s.dataset.skip) { delete s.dataset.skip; return; }
      const x = +s.dataset.x, y = +s.dataset.y;
      if (!ini) { ini = [x, y]; s.classList.add("sel"); return; }
      const [ax, ay] = ini; cel(ax, ay).classList.remove("sel"); ini = null; s.dataset.skip = s.dataset.skip || "";
      const p = colocadas.find(p => !p.ok && ((p.x0 === ax && p.y0 === ay && p.x0 + p.dx*(p.w.s.length-1) === x && p.y0 + p.dy*(p.w.s.length-1) === y) || (p.x0 === x && p.y0 === y && p.x0 + p.dx*(p.w.s.length-1) === ax && p.y0 + p.dy*(p.w.s.length-1) === ay)));
      if (p) { p.ok = true; capsula(p, colocadas.indexOf(p)); for (let i = 0; i < p.w.s.length; i++) cel(p.x0 + p.dx*i, p.y0 + p.dy*i).classList.add("ach");
        c.el.querySelector(`#ls [data-i="${colocadas.indexOf(p)}"]`).classList.add("ach"); c.acerto(); fala(p.w.en); achou++; c.prog(achou / total);
        if (achou === total) setTimeout(() => c.fim(total), 700); }
      else if (!(ax === x && ay === y)) c.erro();
    });
  }
});

/* 3 · Crossword */
function montaCruzada(palavras){
  const ps = palavras.map(w => ({w, p: w.s})).sort((a, b) => b.p.length - a.p.length);
  const grade = new Map(), coloc = [], k = (x, y) => x + "," + y;
  const cabe = (p, x, y, dx, dy) => {
    if (grade.has(k(x - dx, y - dy)) || grade.has(k(x + dx * p.length, y + dy * p.length))) return false;
    let cruza = 0;
    for (let i = 0; i < p.length; i++) { const cx = x + dx*i, cy = y + dy*i, ch = grade.get(k(cx, cy));
      if (ch) { if (ch !== p[i]) return false; cruza++; }
      else if (grade.has(k(cx + dy, cy + dx)) || grade.has(k(cx - dy, cy - dx))) return false; }
    return coloc.length === 0 || cruza > 0;
  };
  const poe = (o, x, y, dx, dy) => { [...o.p].forEach((ch, i) => grade.set(k(x + dx*i, y + dy*i), ch)); coloc.push({...o, x, y, dx, dy}); };
  poe(ps[0], 0, 0, 1, 0);
  for (const o of ps.slice(1)) {
    let feito = false;
    for (const c0 of shuf(coloc)) { for (let i = 0; i < c0.p.length && !feito; i++) for (let j = 0; j < o.p.length && !feito; j++) {
      if (c0.p[i] !== o.p[j]) continue; const dx = c0.dx ? 0 : 1, dy = c0.dx ? 1 : 0;
      const x = c0.x + c0.dx*i - dx*j, y = c0.y + c0.dy*i - dy*j; if (cabe(o.p, x, y, dx, dy)) { poe(o, x, y, dx, dy); feito = true; } } if (feito) break; }
  }
  const xs = [...grade.keys()].map(s => +s.split(",")[0]), ys = [...grade.keys()].map(s => +s.split(",")[1]);
  const mx = Math.min(...xs), my = Math.min(...ys);
  coloc.forEach(o => { o.x -= mx; o.y -= my; });
  return {coloc, W: Math.max(...xs) - mx + 1, H: Math.max(...ys) - my + 1};
}
G.add({id:"crossword", pack:"palavras", nome:"Crossword", desc:"Palavras cruzadas com dicas", cor:"#D6457A",
  ic:S('<rect x="3" y="9" width="5" height="5"/><rect x="8" y="9" width="5" height="5"/><rect x="13" y="9" width="5" height="5"/><rect x="8" y="4" width="5" height="5"/><rect x="8" y="14" width="5" height="5"/>'),
  pode: d => compacta(d.words).length >= 4,
  joga(c){
    let melhor = null;
    for (let t = 0; t < 12; t++) { const r = montaCruzada(compacta(c.words).slice(0, 8)); if (!melhor || r.coloc.length > melhor.coloc.length || (r.coloc.length === melhor.coloc.length && r.W * r.H < melhor.W * melhor.H)) melhor = r; }
    const {coloc, W, H} = melhor, total = coloc.length;
    coloc.sort((a, b) => a.y - b.y || a.x - b.x).forEach((o, i) => o.num = i + 1);
    const cell = {}; coloc.forEach(o => [...o.p].forEach((ch, i) => { const key = (o.x + o.dx*i) + "," + (o.y + o.dy*i); cell[key] = cell[key] || {ch, nums: []}; if (i === 0) cell[key].nums.push(o.num); }));
    c.el.innerHTML = `<div class="nt"><h2>Crossword</h2></div>
      <div class="czw" style="--ar:${W / H}"><div class="cruz" style="grid-template-columns:repeat(${W},1fr);max-width:${Math.min(560, W * 46)}px">${Array.from({length: H}, (_, y) => Array.from({length: W}, (_, x) => { const ce = cell[x + "," + y];
        return ce ? `<div>${ce.nums.length ? `<small>${ce.nums.join("/")}</small>` : ""}<input maxlength="1" data-k="${x},${y}" autocomplete="off" autocapitalize="off" spellcheck="false"></div>` : "<div></div>"; }).join("")).join("")}</div>
      <div class="pistas p2">${coloc.map(o => `<p data-n="${o.num}" style="${G.corSt(o.num - 1)}"><b>${o.num}${o.dx ? "→" : "↓"}</b><span>${esc(o.w.pt)}</span><em>${o.p.length}</em></p>`).join("")}</div></div>
      <div class="acoes"><button class="btn-g" id="conf">Conferir</button></div>`;
    const inp = k => c.el.querySelector(`.cruz input[data-k="${k}"]`);
    let dir = [1, 0];
    c.el.querySelectorAll(".cruz input").forEach(i => {
      i.onfocus = () => { const [x, y] = i.dataset.k.split(",").map(Number); if (!inp((x+1)+","+y) && !inp((x-1)+","+y)) dir = [0, 1]; else if (!inp(x+","+(y+1)) && !inp(x+","+(y-1))) dir = [1, 0]; };
      i.oninput = () => { i.value = i.value.slice(-1).toLowerCase(); i.classList.remove("err"); if (i.value) { const [x, y] = i.dataset.k.split(",").map(Number); const nx = inp((x+dir[0])+","+(y+dir[1])); nx && nx.focus(); } };
      i.onkeydown = e => { if (e.key === "Backspace" && !i.value) { const [x, y] = i.dataset.k.split(",").map(Number); const pv = inp((x-dir[0])+","+(y-dir[1])); pv && pv.focus(); } };
    });
    const certas = new Set();
    c.el.querySelector("#conf").onclick = () => {
      let novas = 0;
      coloc.forEach(o => { const ks = [...o.p].map((_, i) => (o.x + o.dx*i) + "," + (o.y + o.dy*i)); const ok = ks.every((k, i) => inp(k).value === o.p[i]);
        if (ok && !certas.has(o.num)) { certas.add(o.num); novas++; ks.forEach(k => { inp(k).classList.add("ok"); inp(k).setAttribute("style", G.corSt(o.num - 1)); inp(k).readOnly = true; }); const pl = c.el.querySelector(`.p2 [data-n="${o.num}"]`); pl && pl.classList.add("feita"); c.acerto(); } });
      c.el.querySelectorAll(".cruz input:not(.ok)").forEach(i => { if (i.value && i.value !== cell[i.dataset.k].ch) i.classList.add("err"); });
      if (!novas) c.erro();
      c.prog(certas.size / total);
      if (certas.size === total) setTimeout(() => c.fim(total), 700);
      else if (!c.el.querySelector("#des")) c.el.querySelector(".acoes").insertAdjacentHTML("beforeend", `<button class="btn-g sec" id="des">Terminar</button>`), c.el.querySelector("#des").onclick = () => c.fim(total);
    };
  }
});

/* 4 · Spell the word: ouça e soletre */
G.add({id:"spell", pack:"palavras", nome:"Spell the word", desc:"Ouça e soletre a palavra", cor:"#22B573",
  ic:S('<path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 9.5a4 4 0 0 1 0 5"/><path d="M16 19h5M18.5 16.5v5"/>'),
  pode: d => simples(d.words, 3, 10).length >= 3,
  joga(c){
    const ws = simples(c.words, 3, 10).slice(0, 8), total = ws.length; let n = 0;
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition; let modo = "escrever";
    function prox(){ if (modo === "falar") return proxFala();
      const w = ws[n], alvo = w.en.toLowerCase(), extra = shuf("abcdefghijklmnopqrstuvwxyz".split("").filter(ch => !alvo.includes(ch))).slice(0, 3);
      const ls = shuf([...alvo, ...extra]);
      c.el.innerHTML = `${topoSpell()}
        <div class="player" id="ouvir"><span class="play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span><div class="onda">${ONDA}</div><small class="l">Toque para ouvir de novo</small><small class="r">Dica: ${esc(w.pt)}</small></div>
        <div class="pecas" id="sl">${[...alvo].map((_, i) => `<i style="${G.corSt(i)}"></i>`).join("")}</div>
        <div class="letras l2" id="le">${ls.map((l, k) => `<button class="tile cor" style="${G.corSt(k + 3)}">${l}</button>`).join("")}</div><div class="fb" id="fb"></div>`; liga();
      setTimeout(() => fala(w.en), 300);
      const sl = [...c.el.querySelectorAll("#sl i")], fb = c.el.querySelector("#fb"); let pos = 0, erros = 0;
      c.el.querySelectorAll("#le .tile").forEach(b => b.onclick = () => {
        if (b.classList.contains("fora") || pos >= alvo.length) return;
        if (b.textContent === alvo[pos]) { b.classList.add("fora"); sl[pos].textContent = b.textContent; sl[pos].classList.add("on"); pos++;
          if (pos === alvo.length) { erros ? c.erro() : c.acerto(); fb.className = "fb " + (erros ? "err" : "ok"); fb.textContent = erros ? "Quase! " + w.en : "Perfeito!"; fala(w.en); n++; c.prog(n / total); setTimeout(() => n < total ? prox() : c.fim(total), 1300); } }
        else { erros++; b.classList.add("err"); setTimeout(() => b.classList.remove("err"), 400); }
      });
    }
    /* modo falado: o aluno soletra em voz alta (N-E-V-E-R) */
    const NOMES = {a:"a ay eh hey", b:"b be bee", c:"c see sea si", d:"d dee", e:"e ee", f:"f ef eff", g:"g gee jee", h:"h aitch age", i:"i eye aye", j:"j jay", k:"k kay okay", l:"l el elle", m:"m em", n:"n en and in", o:"o oh owe", p:"p pee pea", q:"q queue cue", r:"r are our ar", s:"s es ess yes", t:"t tea tee", u:"u you yu", v:"v vee we", w:"w", x:"x ex", y:"y why", z:"z zee zed"};
    const LETRA = {}; Object.entries(NOMES).forEach(([l, ns]) => ns.split(" ").forEach(nm => LETRA[nm] = l));
    const letras = t => { t = t.toLowerCase().replace(/double\s*(u|you)/g, " w ").replace(/[^a-z\s]/g, " "); return t.split(/\s+/).filter(Boolean).map(x => LETRA[x] || (x.length === 1 ? x : "?")).join(""); };
    const lev = (a, b) => { const d = Array.from({length: a.length + 1}, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1)); return d[a.length][b.length]; };
    function proxFala(){
      const w = ws[n], alvo = w.en.toLowerCase(); let tent = 0, rec = null;
      c.el.innerHTML = `${topoSpell()}
        <p class="ouv2"><button id="ouvir">Ouvir de novo</button> · ${esc(w.pt)}</p>
        <div class="pecas" id="sl">${[...alvo].map((_, i) => `<i style="${G.corSt(i)}"></i>`).join("")}</div>
        <button class="mic2" id="mic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button><p class="miclab" id="mlab">Toque e soletre</p><p class="jdica" id="ouv" style="text-align:center">Fale letra por letra, ex.: N, E, V, E, R</p><div class="fb" id="fb"></div>`; liga();
      setTimeout(() => fala(w.en), 300);
      const sl = [...c.el.querySelectorAll("#sl i")], fb = c.el.querySelector("#fb"), ouv = c.el.querySelector("#ouv"), mic = c.el.querySelector("#mic");
      c.aoParar(() => { try { rec && rec.abort(); } catch (e) {} });
      const confere = alts => {
        const cands = alts.map(letras); const melhor = cands.sort((x, y) => lev(x, alvo) - lev(y, alvo))[0] || "";
        ouv.textContent = "Ouvi: " + (melhor.split("").join(" - ").toUpperCase() || "nada");
        [...alvo].forEach((ch, i) => { sl[i].textContent = melhor[i] || ""; sl[i].classList.toggle("on", !!melhor[i] && melhor[i] === ch); sl[i].classList.toggle("errada", !!melhor[i] && melhor[i] !== ch); });
        if (melhor === alvo) { tent ? c.erro() : c.acerto(); fb.className = "fb " + (tent ? "err" : "ok"); fb.textContent = tent ? "Conseguiu! " + alvo.toUpperCase().split("").join("-") : "Perfeito!"; fala(w.en); avanca(); }
        else { tent++; fb.className = "fb err"; fb.textContent = tent >= 3 ? "Era: " + alvo.toUpperCase().split("").join("-") : "Quase! Tente de novo."; if (tent >= 3) { sl.forEach((x, i) => { x.textContent = alvo[i]; x.classList.remove("errada"); x.classList.add("on"); }); avanca(); } }
      };
      const avanca = () => { mic.disabled = true; n++; c.prog(n / total); setTimeout(() => n < total ? prox() : c.fim(total), 1600); };
      mic.onclick = () => {
        try { rec && rec.abort(); } catch (e) {}
        rec = new SR(); rec.lang = "en-US"; rec.maxAlternatives = 5; rec.interimResults = false;
        const ml = c.el.querySelector("#mlab"); mic.classList.add("on"); ml.textContent = "Ouvindo... diga letra por letra"; let veio = false;
        rec.onresult = e => { veio = true; confere([...e.results[0]].map(r => r.transcript)); };
        rec.onerror = () => { ouv.textContent = "Não consegui ouvir. Confira se o microfone está liberado."; };
        rec.onend = () => { mic.classList.remove("on"); ml.textContent = "Toque e soletre de novo"; if (!veio && !mic.disabled) ouv.textContent = ouv.textContent.startsWith("Não") ? ouv.textContent : "Não ouvi nada, toque e fale de novo."; };
        rec.start();
      };
    }
    const topoSpell = () => `<div class="nt"><h2>Spell the word</h2></div><div class="tog"><button data-m="escrever" class="${modo === "escrever" ? "on" : ""}">Escrever</button><button data-m="falar" class="${modo === "falar" ? "on" : ""}" ${SR ? "" : "disabled title='Use o Chrome para falar'"}>Falar</button></div>`;
    const liga = () => { c.el.querySelectorAll(".tog button").forEach(b => b.onclick = () => { if (b.disabled || b.dataset.m === modo) return; modo = b.dataset.m; prox(); }); const o = c.el.querySelector("#ouvir"); o && (o.onclick = () => fala(ws[n].en)); };
    prox();
  }
});

/* 5 · Wordle de vocabulário */
G.add({id:"wordle", pack:"palavras", nome:"Wordle", desc:"Descubra a palavra em 6 tentativas", cor:"#F2A900",
  ic:S('<rect x="2" y="9" width="5" height="6" rx="1"/><rect x="9.5" y="9" width="5" height="6" rx="1"/><rect x="17" y="9" width="5" height="6" rx="1"/>'),
  pode: d => simples(d.todas || d.words, 4, 6).filter(w => window.DICAS && DICAS[w.en.toLowerCase()]).length >= 1,
  joga(c){
    const ws = simples(c.todas.filter(w => window.DICAS && DICAS[w.en.toLowerCase()]), 4, 6).slice(0, 3), total = ws.length; let n = 0, tira = null;
    c.aoParar(() => tira && tira());
    function prox(){
      const w = ws[n], alvo = w.en.toLowerCase(), L = alvo.length; let lin = 0, atual = "", acabou = false;
      c.el.innerHTML = `<div class="nt"><h2>Wordle</h2></div><div class="wdw">
        <div class="wgrid w2" id="wg" style="grid-template-columns:repeat(${L},auto)">${Array.from({length: 6 * L}, () => "<span></span>").join("")}</div>
        <div class="wdlado"><div class="wdhint"><span>?</span><div><small>HINT</small><b>${esc(pista(w))}</b><em id="tt">${L} letras · tentativa 1 de 6</em></div></div><div class="fb" id="fb"></div><div class="teclado t2 tw" id="tc"></div></div></div>`;
      const cels = [...c.el.querySelectorAll("#wg span")], fb = c.el.querySelector("#fb"), tc = c.el.querySelector("#tc");
      const desenha = () => { for (let i = 0; i < L; i++) cels[lin * L + i].textContent = atual[i] || ""; };
      tira && tira();
      tira = teclado(tc, t => {
        if (acabou) return;
        if (/^[a-z]$/.test(t)) { if (atual.length < L) { atual += t; desenha(); } return; }
        if (t === "del") { atual = atual.slice(0, -1); desenha(); return; }
        if (t !== "enter" || atual.length < L) return;
        const res = Array(L).fill("c"), resto = [...alvo];
        [...atual].forEach((ch, i) => { if (ch === alvo[i]) { res[i] = "v"; resto[i] = null; } });
        [...atual].forEach((ch, i) => { if (res[i] !== "v") { const k = resto.indexOf(ch); if (k >= 0) { res[i] = "a"; resto[k] = null; } } });
        res.forEach((r, i) => { cels[lin * L + i].classList.add(r); const b = tc.querySelector(`[data-t="${atual[i]}"]`); if (b && !b.classList.contains("v")) { b.classList.remove("a", "c"); b.classList.add(r); } });
        if (atual === alvo) { acabou = true; c.acerto(); fala(w.en); fb.className = "fb ok"; fb.textContent = "Acertou em " + (lin + 1) + "!"; fim(); return; }
        lin++; atual = ""; const tt = c.el.querySelector("#tt"); if (tt && lin < 6) tt.textContent = L + " letras · tentativa " + (lin + 1) + " de 6";
        if (lin >= 6) { acabou = true; c.erro(); fb.className = "fb err"; fb.textContent = "Era: " + w.en; fim(); }
      }, ["OK", "⌫"]);
      const fim = () => { n++; c.prog(n / total); setTimeout(() => n < total ? prox() : c.fim(total), 1700); };
    }
    prox();
  }
});
})();
