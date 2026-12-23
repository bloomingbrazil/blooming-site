/* Pacote 4 · Memória e cartas */
(function(){
const {shuf, esc, norm, fala} = G.util;
const S = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
/* prefere palavras com imagem (de todo o nível), completando com as outras se faltar */
const comImg = (c, n) => { const a = unicos(c.todas.filter(w => w.img), n); return a.length >= n ? a : [...a, ...unicos(c.words.filter(w => !a.includes(w)), n - a.length)]; };
const unicos = (ws, n) => { const g = new Set(), p = new Set(), out = []; for (const w of shuf(ws)) { if (g.has(w.grupo) || p.has(norm(w.pt))) continue; g.add(w.grupo); p.add(norm(w.pt)); out.push(w); if (out.length >= n) break; } return out; };

/* 1 · Matching pairs: jogo da memória */
G.add({id:"pairs", pack:"memoria", nome:"Matching pairs", desc:"Jogo da memória: ache os pares", cor:"#7A45DA",
  ic:S('<rect x="3" y="4" width="8" height="11" rx="2"/><rect x="13" y="9" width="8" height="11" rx="2"/>'),
  pode: d => d.words.length >= 4,
  joga(c){
    const ws = comImg(c, 6), total = ws.length;
    const cartas = shuf(ws.flatMap((w, i) => [{i, lado:"en", w}, {i, lado:"pt", w}]));
    c.el.innerHTML = `<div class="nt"><h2>Matching pairs</h2><p>Ache a palavra e a imagem que combinam</p></div><div class="mem m2">${cartas.map((k, n) => `<div class="mc" data-n="${n}"><div class="f"><img src="assets/games/eleph-branco.png" alt=""></div><div class="t">${k.lado === "en" ? `<small class="lab">ENGLISH</small><b>${esc(k.w.en)}</b>` : (k.w.img ? `<img src="${k.w.img}" alt=""><b class="mcp">${esc(k.w.pt)}</b>` : `<b class="mcp">${esc(k.w.pt)}</b>`)}</div></div>`).join("")}</div>`;
    let ab = [], feitos = 0, trava = false;
    c.el.querySelectorAll(".mc").forEach(el => el.onclick = () => {
      if (trava || el.classList.contains("v")) return;
      const k = cartas[el.dataset.n]; el.classList.add("v"); if (k.lado === "en") fala(k.w.en); ab.push([el, k]);
      if (ab.length === 2) { const [[e1, k1], [e2, k2]] = ab; ab = [];
        if (k1.i === k2.i) { e1.classList.add("ok"); e2.classList.add("ok"); c.acerto(); feitos++; c.prog(feitos / total); if (feitos === total) setTimeout(() => c.fim(total), 700); }
        else { trava = true; c.erro(); setTimeout(() => { e1.classList.remove("v"); e2.classList.remove("v"); trava = false; }, 900); } }
    });
  }
});

/* 2 · Flip tiles: estude virando as cartas */
G.add({id:"flip", pack:"memoria", nome:"Flip tiles", desc:"Vire as cartas e diga se sabia", cor:"#2AA3B8",
  ic:S('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 9a3 3 0 0 1 6 0M15 15a3 3 0 0 1-6 0"/><path d="M15 6v3h-3M9 18v-3h3"/>'),
  pode: d => d.words.length >= 3,
  joga(c){
    const ws = unicos(c.words, 10), total = ws.length; let n = 0;
    function prox(){
      const w = ws[n];
      c.el.innerHTML = `<div class="nt"><h2>Flip tiles</h2><p>Toque na carta para virar · ${n + 1} de ${total}</p></div>
        <div class="pilha"><i></i><i></i><div class="flip f2" id="fl"><div class="in"><div class="fr"><button class="ouv" id="ou" aria-label="Ouvir"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg></button><b>${esc(w.en)}</b><small>toque para virar</small></div><div class="vs">${w.img ? `<img src="${w.img}" alt="">` : ""}<b>${esc(w.pt)}</b><small>${esc(w.en)}</small></div></div></div></div>
        <div class="acoes" id="ac" style="visibility:hidden"><button class="btn-g sec nao2" id="nao">Ainda não sei</button><button class="btn-g sim2" id="sim">Eu sabia!</button></div><p class="jdica" style="text-align:center;margin:0">"Ainda não sei" manda a palavra para a sua revisão no Vocabulary.</p>`;
      c.el.querySelector("#ou").onclick = e => { e.stopPropagation(); fala(w.en); };
      const fl = c.el.querySelector("#fl"), ac = c.el.querySelector("#ac"); fala(w.en);
      fl.onclick = () => { fl.classList.toggle("v"); ac.style.visibility = "visible"; };
      const vai = ok => { ok ? c.acerto() : (c.erro(), G.revisar(w, c.L)); n++; c.prog(n / total); n < total ? prox() : c.fim(total); };
      c.el.querySelector("#sim").onclick = () => vai(true); c.el.querySelector("#nao").onclick = () => vai(false);
    }
    prox();
  }
});

/* 3 · Open the box: abra uma caixa e responda */
G.add({id:"box", pack:"memoria", nome:"Open the box", desc:"Abra as caixas e responda", cor:"#E58A1F",
  ic:S('<path d="M3 8l9-4 9 4v9l-9 4-9-4z"/><path d="M3 8l9 4 9-4M12 12v9"/>'),
  pode: d => d.words.length >= 4 || d.gram.length >= 4,
  joga(c){
    const qs = [];
    shuf(c.gram).slice(0, 6).forEach(g => qs.push({t: esc(g.s).replace("___", '<span class="gap">&nbsp;</span>'), sub: esc(g.pt || ""), ops: g.o.map((o, i) => ({o, ok: i === g.a}))}));
    unicos(c.words, 12 - qs.length).forEach(w => { const ds = shuf(c.words.filter(x => x.grupo !== w.grupo)).slice(0, 3); qs.push({t: `Como se diz <b>${esc(w.pt)}</b> em inglês?`, img: w.img, ops: shuf([{o: w.en, ok: true}, ...ds.map(d => ({o: d.en, ok: false}))]), fala: w.en}); });
    const lista = shuf(qs), total = lista.length; let feitas = 0;
    function grade(){
      c.el.innerHTML = `<div class="nt"><h2>Open the box</h2><p>Escolha uma caixa</p></div><div class="caixas c2">${lista.map((q, i) => `<button class="caixa ${q.feita ? "aberta " + (q.acertou ? "okb" : "errb") : ""}" data-i="${i}" style="${G.corSt(i)}">${q.feita ? (q.acertou ? "✓" : "✗") : i + 1}</button>`).join("")}</div>`;
      c.el.querySelectorAll(".caixa").forEach(b => b.onclick = () => { const q = lista[b.dataset.i]; if (!q.feita) abre(q); });
    }
    function abre(q){
      const idx = lista.indexOf(q);
      c.el.innerHTML = `<div class="nt"><h2>Open the box</h2></div><div class="obw"><div class="caixas c2 mini">${lista.map((x, i) => `<span class="caixa ${i === idx ? "aqui" : x.feita ? "aberta " + (x.acertou ? "okb" : "errb") : ""}" style="${G.corSt(i)}">${i === idx ? "?" : x.feita ? (x.acertou ? "✓" : "✗") : i + 1}</span>`).join("")}</div>
        <div class="obq"><div class="carta"><small class="cx">CAIXA ${idx + 1}</small>${q.img ? `<img src="${q.img}" alt="">` : ""}<div style="font-size:19px;font-weight:600">${q.t}</div>${q.sub ? `<div class="trad">${q.sub}</div>` : ""}</div>
        <div class="gridm ob">${shuf(q.ops).map((o, k) => `<button class="tile cor" style="${G.corSt(k)}" data-ok="${o.ok ? 1 : 0}">${esc(o.o)}</button>`).join("")}</div></div></div>`;
      c.el.querySelectorAll(".gridm .tile").forEach(b => b.onclick = () => {
        if (q.feita) return; q.feita = true; q.acertou = b.dataset.ok === "1";
        c.el.querySelectorAll(".gridm .tile").forEach(x => { if (x.dataset.ok === "1") x.classList.add("ok"); });
        if (q.acertou) { c.acerto(); q.fala && fala(q.fala); } else { b.classList.add("err"); c.erro(); }
        feitas++; c.prog(feitas / total); setTimeout(() => feitas < total ? grade() : c.fim(total), 1100);
      });
    }
    grade();
  }
});

/* 4 · Watch and memorize */
G.add({id:"watch", pack:"memoria", nome:"Watch and memorize", desc:"Memorize e diga o que viu", cor:"#D6457A",
  ic:S('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  pode: d => d.words.length >= 8,
  joga(c){
    let rodada = 0; const RODADAS = 2, POR = 5; let total = RODADAS * POR, feitas = 0;
    function jogo(){
      const todos = comImg(c, POR * 2), vistos = todos.slice(0, POR), novos = todos.slice(POR);
      let s = 8;
      c.el.innerHTML = `<div class="nt"><h2>Watch and memorize</h2></div><div class="tgt"><span class="ring" id="rg"><i id="cr">${s}s</i></span><div><small>MEMORIZE</small><b>Elas somem em ${s} segundos</b></div></div>
        <div class="wcards">${vistos.map((w, i) => `<div class="wc" style="${G.corSt(i)}">${w.img ? `<img src="${w.img}" alt="">` : ""}<b>${esc(w.en)}</b></div>`).join("")}</div>`;
      const cr = c.el.querySelector("#cr"), rg = c.el.querySelector("#rg"), tb = c.el.querySelector(".tgt b");
      const tm = setInterval(() => { s--; if (!c.vivo()) return clearInterval(tm); cr.textContent = s + "s"; rg.style.setProperty("--w", (s / 8 * 100) + "%"); tb.textContent = `Elas somem em ${s} segundos`; if (s <= 0) { clearInterval(tm); escolhe(); } }, 1000);
      c.aoParar(() => clearInterval(tm));
      function escolhe(){
        const mix = shuf([...vistos.map(w => ({w, v: true})), ...novos.map(w => ({w, v: false}))]); let achou = 0;
        c.el.innerHTML = `<div class="nt"><h2>Quais palavras apareceram?</h2><p>Toque nas ${POR} que você viu</p></div>
          <div class="gridm fm">${mix.map((x, i) => `<button class="tile cor" style="${G.corSt(i)}" data-i="${i}">${esc(x.w.en)}</button>`).join("")}</div>`;
        c.el.querySelectorAll(".gridm .tile").forEach(b => b.onclick = () => {
          if (b.classList.contains("ok") || b.classList.contains("err")) return; const x = mix[b.dataset.i];
          if (x.v) { b.classList.add("ok"); c.acerto(); fala(x.w.en); achou++; feitas++; c.prog(feitas / total); }
          else { b.classList.add("err"); c.erro(); }
          if (achou === POR) { rodada++; setTimeout(() => rodada < RODADAS ? jogo() : c.fim(total), 800); }
        });
      }
    }
    jogo();
  }
});

/* 5 · Speaking cards: tire uma carta e fale */
G.add({id:"speaking", pack:"memoria", nome:"Speaking cards", desc:"Tire uma carta e fale em voz alta", cor:"#2F6FD6",
  ic:S('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
  pode: d => d.frases.length >= 3,
  joga(c){
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const cartas = shuf([...c.frases.map(f => ({en: f.en, pt: f.pt, alts: f.alts})), ...unicos(c.words, 4).map(w => ({en: w.en, pt: w.pt, img: w.img, alts: []}))]).slice(0, 8);
    const total = cartas.length; let n = 0, rec = null;
    c.aoParar(() => { try { rec && rec.abort(); } catch(e) {} });
    const dist = (a, b) => { const m = a.length, n2 = b.length, d = Array.from({length: m + 1}, (_, i) => [i, ...Array(n2).fill(0)]); for (let j = 1; j <= n2; j++) d[0][j] = j;
      for (let i = 1; i <= m; i++) for (let j = 1; j <= n2; j++) d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1)); return d[m][n2]; };
    function prox(){
      const k = cartas[n]; let feito = false;
      c.el.innerHTML = `<div class="nt"><h2>Speaking cards</h2></div>
        <div class="chat"><div class="msg t"><img src="assets/trails/vi.jpg" alt=""><div><small>TEACHER VI</small><p>Read it out loud for me:</p><div class="bal">${k.img ? `<img src="${k.img}" alt="">` : ""}<b>${esc(k.en)}</b><span>${esc(k.pt)}</span></div></div></div><div class="msg a" id="resp" hidden><div class="bal2" id="rb"></div></div></div>
        <button class="mic" id="mic">${S('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>')}</button>
        <div class="fb" id="fb">${SR ? "Toque no microfone e fale" : "Fale em voz alta e depois toque em Falei!"}</div>
        <div class="acoes"><button class="btn-g sec" id="ouvir">Ouvir</button>${SR ? `<button class="btn-g sec" id="pular">Pular</button>` : `<button class="btn-g" id="falei">Falei!</button>`}</div>`;
      const fb = c.el.querySelector("#fb"), mic = c.el.querySelector("#mic");
      c.el.querySelector("#ouvir").onclick = () => fala(k.en);
      const vai = ok => { if (feito) return; feito = true; ok ? c.acerto() : c.erro(); n++; c.prog(n / total); setTimeout(() => n < total ? prox() : c.fim(total), 1100); };
      if (!SR) { c.el.querySelector("#falei").onclick = () => vai(true); mic.onclick = () => fala(k.en); return; }
      c.el.querySelector("#pular").onclick = () => vai(false);
      mic.onclick = () => {
        try { rec && rec.abort(); } catch(e) {}
        rec = new SR(); rec.lang = "en-US"; rec.interimResults = false; rec.maxAlternatives = 3;
        mic.classList.add("on"); fb.className = "fb"; fb.textContent = "Ouvindo...";
        rec.onresult = e => { mic.classList.remove("on"); const alvos = [k.en, ...k.alts].map(norm);
          const ouviu = [...e.results[0]].map(r => norm(r.transcript));
          const ok = ouviu.some(o => alvos.some(a => dist(o, a) <= Math.max(2, Math.round(a.length * .2))));
          const ref = norm(k.en).split(" "), dit = (ouviu[0] || "").split(" ");
          const rb = c.el.querySelector("#rb"); c.el.querySelector("#resp").hidden = false;
          rb.innerHTML = dit.map(p => ref.includes(p) ? esc(p) : `<mark>${esc(p)}</mark>`).join(" ") + `<div class="estr">${[0,1,2].map(i => `<i class="${i < (ok ? 3 : dit.filter(p => ref.includes(p)).length / Math.max(1, ref.length) > .5 ? 2 : 1) ? "on" : ""}">★</i>`).join("")}</div>`;
          if (ok) { fb.className = "fb ok"; fb.textContent = "Muito bem!"; vai(true); }
          else { fb.className = "fb err"; fb.textContent = "Entendi: \"" + ouviu[0] + "\". Tente de novo!"; } };
        rec.onerror = ev => { mic.classList.remove("on"); fb.className = "fb err"; fb.textContent = ev.error === "not-allowed" ? "Libere o microfone para falar" : "Não ouvi. Tente de novo!"; };
        rec.onend = () => mic.classList.remove("on");
        try { rec.start(); } catch(e) {}
      };
    }
    prox();
  }
});
})();
