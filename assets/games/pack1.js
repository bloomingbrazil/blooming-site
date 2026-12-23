/* Pacote 1 · Clássicos (estilo Wordwall) */
(function(){
const {shuf, esc, norm, fala} = G.util;
const S = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const unicos = (ws, n) => { const g = new Set(), p = new Set(), out = []; for (const w of shuf(ws)) { if (g.has(w.grupo) || p.has(norm(w.pt))) continue; g.add(w.grupo); p.add(norm(w.pt)); out.push(w); if (out.length >= n) break; } return out; };
const palavrasDe = f => f.en.replace(/[.,!?;:"]/g, "").split(/\s+/).filter(Boolean);

/* 1 · Match up: liga a palavra à tradução */
G.add({id:"matchup", pack:"classicos", nome:"Match up", desc:"Ligue cada palavra à tradução", cor:"#7A45DA",
  ic:S('<path d="M5 6h5M5 12h5M5 18h5"/><path d="M14 6h5M14 12h5M14 18h5"/><path d="M10 6l4 6M10 12l4 6M10 18l4-12"/>'),
  pode: d => d.words.length >= 4,
  joga(c){
    const todas = unicos(c.words, 12), rodadas = [];
    for (let i = 0; i < todas.length; i += 6) rodadas.push(todas.slice(i, i + 6));
    if (rodadas.length > 1 && rodadas[rodadas.length - 1].length < 3) rodadas[rodadas.length - 2].push(...rodadas.pop());
    let r = 0, feitas = 0;
    const total = todas.length;
    function rodada(){
      const ws = rodadas[r]; let sel = null, ok = 0;
      c.el.innerHTML = `<div class="nt"><h2>Match up</h2><p>Toque numa palavra e depois na tradução</p></div>
        <div class="cols mu"><div class="colu" id="esq">${ws.map((w,i) => `<button class="tile cor" data-i="${i}" style="${G.corSt(i + r * 3)}">${esc(w.en)}</button>`).join("")}</div>
        <div class="colu" id="dir">${shuf(ws.map((w,i) => [w,i])).map(([w,i]) => `<button class="tile bra" data-i="${i}">${esc(w.pt)}</button>`).join("")}</div></div>`;
      const esq = [...c.el.querySelectorAll("#esq .tile")], dir = [...c.el.querySelectorAll("#dir .tile")];
      esq.forEach(b => b.onclick = () => { if (b.classList.contains("ok")) return; esq.forEach(x => x.classList.remove("sel")); b.classList.add("sel"); sel = b; fala(ws[b.dataset.i].en); });
      dir.forEach(b => b.onclick = () => {
        if (!sel || b.classList.contains("ok")) return;
        if (b.dataset.i === sel.dataset.i) {
          b.setAttribute("style", sel.getAttribute("style")); b.classList.add("pinta");
          sel.classList.remove("sel"); sel.classList.add("ok"); b.classList.add("ok"); sel = null; ok++; feitas++;
          c.acerto(); c.prog(feitas / total);
          if (ok === ws.length) setTimeout(() => { r++; r < rodadas.length ? rodada() : c.fim(total); }, 600);
        } else { c.erro(); b.classList.add("err"); setTimeout(() => b.classList.remove("err"), 400); }
      });
    }
    rodada();
  }
});

/* 2 · Group sort: separa as palavras pelo tema da unit */
G.add({id:"groupsort", pack:"classicos", nome:"Group sort", desc:"Separe as palavras por tema", cor:"#D6457A",
  ic:S('<rect x="3" y="13" width="7" height="8" rx="2"/><rect x="14" y="13" width="7" height="8" rx="2"/><path d="M8 3h8M12 3v6M9 6l3 3 3-3"/>'),
  pode: d => TRAILS[d.L].units.length >= 2,
  joga(c){
    const us = TRAILS[c.L].units, ui = c.ui;
    let idx;
    if (c.mix === "banco" || c.fase > 0) idx = shuf([...Array(c.mix === "banco" ? us.length : Math.max(ui + 1, Math.min(us.length, 3))).keys()]).slice(0, 3);
    else { idx = c.mix && ui >= 1 ? shuf([...Array(ui + 1).keys()]).slice(0, Math.min(3, ui + 1)) : [ui, ui > 0 ? ui - 1 : ui + 1]; if (ui >= 2 && !c.mix) idx.push(ui - 2); }
    const cores = ["#7A45DA", "#D6457A", "#2AA3B8"];
    const IMGF = n => !n ? null : n.includes("/") ? "assets/trails/img/" + n.split("/")[1] + ".png?v=2" : "assets/banco/canva-" + n + ".png";
    const grupos = idx.map((k, gi) => ({t: us[k].t, cor: cores[gi], ws: unicos(us[k].vocab.map(v => ({en:v[0], pt:v[1], img: IMGF(v[2]), grupo:v[0]})), 4)}));
    const vistos = new Set();
    let cartas = shuf(grupos.flatMap((g, gi) => g.ws.map(w => ({...w, gi})))).filter(w => !vistos.has(norm(w.en)) && vistos.add(norm(w.en)));
    const total = cartas.length; let n = 0;
    const ICG = ['<path d="M3 11l9-7 9 7v9H3z"/><path d="M9 20v-6h6v6"/>','<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>','<path d="M12 21s-7-4.5-7-11a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 6.5-7 11-7 11z"/>'];
    c.el.innerHTML = `<div class="nt"><h2>Group sort</h2><p>Toque no tema certo para essa palavra</p></div>
      <div class="gsw"><div class="gscard" id="cart"></div>
      <div class="gsrows">${grupos.map((g, gi) => `<button class="gsr" data-g="${gi}" style="${G.corSt([0,1,2][gi])}"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICG[gi]}</svg></span><b>${esc(g.t)}</b><div class="dentro"></div></button>`).join("")}</div></div>`;
    const cart = c.el.querySelector("#cart"), bins = [...c.el.querySelectorAll(".gsr")];
    function mostra(){ const w = cartas[n]; cart.innerHTML = `${w.img ? `<img src="${w.img}" alt="">` : ""}<div class="pal">${esc(w.en)}</div><div class="trad">${esc(w.pt)}</div><div class="cont">${n} de ${total} palavras separadas</div>`; fala(w.en); }
    bins.forEach(b => b.onclick = () => {
      const w = cartas[n]; if (!w) return;
      if (+b.dataset.g === w.gi) {
        c.acerto(); b.querySelector(".dentro").insertAdjacentHTML("beforeend", `<span>${esc(w.en)}</span>`);
        n++; c.prog(n / total); n < total ? mostra() : setTimeout(() => c.fim(total), 500);
      } else { c.erro(); b.classList.add("err"); setTimeout(() => b.classList.remove("err"), 400); }
    });
    mostra();
  }
});

/* 3 · Unjumble: coloca as palavras da frase em ordem */
G.add({id:"unjumble", pack:"classicos", nome:"Unjumble", desc:"Coloque a frase na ordem certa", cor:"#2AA3B8",
  ic:S('<rect x="3" y="4" width="7" height="5" rx="1.5"/><rect x="13" y="4" width="8" height="5" rx="1.5"/><rect x="3" y="15" width="18" height="5" rx="1.5"/><path d="M12 10v3"/>'),
  pode: d => d.frases.length >= 3,
  joga(c){
    const fs = shuf(c.frases.filter(f => palavrasDe(f).length >= 3 && palavrasDe(f).length <= 12)).slice(0, 6);
    const total = fs.length; let n = 0;
    function prox(){
      const f = fs[n], ps = palavrasDe(f), cert = [f.en, ...f.alts].map(x => norm(x));
      let fic = shuf(ps.map((p, i) => ({p, i}))); if (fic.map(x => x.i).join() === ps.map((_, i) => i).join() && ps.length > 1) fic = fic.reverse();
      c.el.innerHTML = `<div class="nt"><h2>Unjumble</h2><p>Toque nas palavras na ordem certa</p></div>
        <div class="ptcard"><small>EM PORTUGUÊS</small>${esc(f.pt)}</div>
        <div class="linha uj" id="lin"></div><div class="banco uj" id="ban">${fic.map((x, k) => `<button class="tile cor" data-k="${k}" style="${G.corSt(k)}">${esc(x.p)}</button>`).join("")}</div><div class="fb" id="fb"></div>`;
      const lin = c.el.querySelector("#lin"), ban = c.el.querySelector("#ban"), fb = c.el.querySelector("#fb");
      const montada = [];
      ban.querySelectorAll(".tile").forEach(b => b.onclick = () => {
        if (b.classList.contains("fora")) return;
        b.classList.add("fora"); const t = document.createElement("button"); t.className = "tile cor"; t.setAttribute("style", b.getAttribute("style")); t.textContent = b.textContent; lin.appendChild(t); montada.push([t, b]);
        t.onclick = () => { if (lin.dataset.fim) return; const k = montada.findIndex(m => m[0] === t); montada.splice(k, 1); t.remove(); b.classList.remove("fora"); };
        if (montada.length === ps.length) {
          lin.dataset.fim = 1;
          const tent = norm(montada.map(m => m[0].textContent).join(" "));
          if (cert.includes(tent)) { c.acerto(); fb.className = "fb ok"; fb.textContent = "Isso aí!"; montada.forEach(m => m[0].classList.add("ok")); fala(f.en); }
          else { c.erro(); fb.className = "fb err"; fb.innerHTML = "Era: " + esc(f.en); montada.forEach(m => m[0].classList.add("err")); }
          n++; c.prog(n / total); setTimeout(() => n < total ? prox() : c.fim(total), 1500);
        }
      });
    }
    prox();
  }
});

/* 4 · Anagram: monta a palavra com as letras embaralhadas */
G.add({id:"anagram", pack:"classicos", nome:"Anagram", desc:"Desembaralhe as letras", cor:"#E58A1F",
  ic:S('<rect x="2" y="8" width="6" height="8" rx="1.5"/><rect x="9" y="8" width="6" height="8" rx="1.5"/><rect x="16" y="8" width="6" height="8" rx="1.5"/><path d="M5 5c3-3 11-3 14 0M19 19c-3 3-11 3-14 0"/>'),
  pode: d => d.words.filter(w => /^[a-z]{3,12}$/i.test(w.en)).length >= 3,
  joga(c){
    const ws = shuf(c.words.filter(w => /^[a-z]{3,12}$/i.test(w.en))).slice(0, 8), total = ws.length; let n = 0;
    function prox(){
      const w = ws[n], alvo = w.en.toLowerCase(); let ls = shuf(alvo.split("")); if (ls.join("") === alvo) ls = ls.reverse();
      const N = ls.length, R = 38;
      c.el.innerHTML = `<div class="nt"><h2>Anagram</h2><p>Toque nas letras da roda na ordem certa</p></div>
        <div class="anw"><div class="ancard">${w.img ? `<div class="im"><img src="${w.img}" alt=""></div>` : ""}<small>EM PORTUGUÊS</small><b>${esc(w.pt)}</b>
          <div class="ansl" id="sl">${alvo.split("").map(() => "<i></i>").join("")}</div><div class="meta"><span>${N} letras</span><span class="fb" id="fb"></span></div></div>
        <div class="roda" id="rd"><svg class="ln" viewBox="0 0 100 100"><defs><linearGradient id="anlg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#A78BFA"/><stop offset="1" stop-color="#F472B6"/></linearGradient></defs><path id="anp" d="" fill="none" stroke="url(#anlg)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          ${ls.map((l, k) => { const a = -Math.PI / 2 + k * 2 * Math.PI / N; return `<button class="ltr" data-k="${k}" style="left:${50 + R * Math.cos(a)}%;top:${50 + R * Math.sin(a)}%;${G.corSt(k)}">${l}</button>`; }).join("")}
          <div class="mid"><small>FORMANDO</small><b id="fm"></b></div><button class="shuf" id="sh" aria-label="Apagar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg></button></div></div>`;
      const slots = [...c.el.querySelectorAll("#sl i")], fb = c.el.querySelector("#fb"), fm = c.el.querySelector("#fm"), path = c.el.querySelector("#anp"), pos = [];
      const btns = [...c.el.querySelectorAll(".ltr")];
      const pt = b => { const k = +b.dataset.k, a = -Math.PI / 2 + k * 2 * Math.PI / N; return [50 + R * Math.cos(a), 50 + R * Math.sin(a)]; };
      const desenha = () => { let d = ""; pos.forEach((b, i) => { const [x, y] = pt(b); if (!i) d = `M${x},${y}`; else { const [x0, y0] = pt(pos[i - 1]), mx = (x0 + x) / 2, my = (y0 + y) / 2; d += ` Q${mx + (50 - mx) * .45},${my + (50 - my) * .45} ${x},${y}`; } }); path.setAttribute("d", d); fm.textContent = pos.map(b => b.textContent).join("").toUpperCase(); slots.forEach((s, i) => { s.textContent = pos[i] ? pos[i].textContent : ""; s.classList.toggle("on", !!pos[i]); }); };
      btns.forEach(b => b.onclick = () => {
        if (b.classList.contains("on") || pos.length >= N) return;
        b.classList.add("on"); pos.push(b); desenha();
        if (pos.length === N) {
          const tent = pos.map(x => x.textContent).join("");
          if (tent === alvo) { c.acerto(); fb.className = "fb ok"; fb.textContent = "Isso aí!"; fala(w.en); }
          else { c.erro(); fb.className = "fb err"; fb.textContent = "Era: " + w.en; slots.forEach((s, i) => s.textContent = alvo[i]); }
          n++; c.prog(n / total); setTimeout(() => n < total ? prox() : c.fim(total), 1400);
        }
      });
      c.el.querySelector("#sh").onclick = () => { if (pos.length === N) return; pos.splice(0).forEach(b => b.classList.remove("on")); desenha(); };
    }
    prox();
  }
});

/* 5 · Complete the sentence: arrasta as palavras para as lacunas */
G.add({id:"completar", pack:"classicos", nome:"Complete the sentence", desc:"Preencha as lacunas do texto", cor:"#22B573",
  ic:S('<path d="M3 7h6M13 7h8M3 12h4"/><rect x="9" y="10" width="8" height="4" rx="1"/><path d="M19 12h2M3 17h10M17 17h4"/>'),
  pode: d => d.frases.length >= 4,
  joga(c){
    const escolhe = f => { const ps = palavrasDe(f).filter(p => /^[a-z]{3,}$/i.test(p) && !["the","and","you","are","was","for","this","that"].includes(p.toLowerCase())); return ps.sort((a, b) => b.length - a.length)[0]; };
    const fs = shuf(c.frases).map(f => ({f, w: escolhe(f)})).filter(x => x.w).slice(0, 8);
    const rodadas = [fs.slice(0, 4), fs.slice(4, 8)].filter(r => r.length >= 2);
    const total = rodadas.reduce((s, r) => s + r.length, 0); let feitas = 0, r = 0;
    function rodada(){
      const itens = rodadas[r], usadas = new Set(itens.map(x => x.w.toLowerCase()));
      const extras = shuf(c.frases.flatMap(palavrasDe).filter(p => /^[a-z]{4,}$/i.test(p) && !usadas.has(p.toLowerCase()))).filter((p, i, a) => a.findIndex(q => q.toLowerCase() === p.toLowerCase()) === i).slice(0, 2);
      const banco = shuf([...itens.map(x => x.w), ...extras]);
      let sel = null, ok = 0;
      c.el.innerHTML = `<div class="nt"><h2>Complete the sentence</h2><p>Toque numa palavra e depois na lacuna</p></div>
        <div class="csl">${itens.map((x, i) => { const re = new RegExp("\\b" + x.w + "\\b"); return `<div class="cs" style="${G.corSt(i)}"><span class="n">${i + 1}</span><span>${esc(x.f.en).replace(re, `<span class="gap" data-i="${i}">&nbsp;</span>`)}</span></div>`; }).join("")}</div>
        <div class="banco"><div class="blab">BANCO DE PALAVRAS</div>${banco.map((p, k) => `<button class="tile cor" style="${G.corSt(k)}">${esc(p)}</button>`).join("")}</div>`;
      const tiles = [...c.el.querySelectorAll(".banco .tile")];
      tiles.forEach(t => t.onclick = () => { if (t.classList.contains("fora")) return; tiles.forEach(x => x.classList.remove("sel")); t.classList.add("sel"); sel = t; });
      c.el.querySelectorAll(".gap").forEach(g => g.onclick = () => {
        if (!sel || g.classList.contains("ok")) return;
        const x = itens[g.dataset.i];
        if (sel.textContent.toLowerCase() === x.w.toLowerCase()) {
          g.textContent = x.w; g.classList.add("ok"); sel.classList.add("fora"); sel.classList.remove("sel"); sel = null;
          ok++; feitas++; c.acerto(); c.prog(feitas / total); fala(x.f.en);
          if (ok === itens.length) setTimeout(() => { r++; r < rodadas.length ? rodada() : c.fim(total); }, 900);
        } else { c.erro(); g.classList.add("err"); setTimeout(() => g.classList.remove("err"), 400); }
      });
    }
    rodada();
  }
});

/* 6 · Find the match: ache a palavra certa no meio de várias */
G.add({id:"findmatch", pack:"classicos", nome:"Find the match", desc:"Ache a palavra que combina", cor:"#2F6FD6",
  ic:S('<circle cx="10.5" cy="10.5" r="6.5"/><path d="M20 20l-4.8-4.8"/><path d="M8 10.5l2 2 3.5-3.5"/>'),
  pode: d => d.words.length >= 4,
  joga(c){
    const ws = unicos(c.words, 12), total = ws.length; let restam = shuf(ws.map((w, i) => i)), feitas = 0;
    c.el.innerHTML = `<div class="nt"><h2>Find the match</h2><p>Ache a palavra em inglês o mais rápido que puder</p></div><div class="tgt"><span class="ring" id="rg"><i id="rgn"></i></span><div><small>EM PORTUGUÊS</small><b id="pr"></b></div></div>
      <div class="gridm fm">${ws.map((w, i) => `<button class="tile cor" data-i="${i}" style="${G.corSt(i)}">${esc(w.en)}</button>`).join("")}</div>`;
    const pr = c.el.querySelector("#pr");
    const rg = c.el.querySelector("#rg"), rgn = c.el.querySelector("#rgn"); let t0 = Date.now();
    const tk = setInterval(() => { if (!c.vivo()) return clearInterval(tk); const s = Math.max(0, 10 - (Date.now() - t0) / 1000); rgn.textContent = Math.ceil(s) + "s"; rg.style.setProperty("--w", (s * 10) + "%"); }, 200); c.aoParar(() => clearInterval(tk));
    const mostra = () => { const w = ws[restam[0]]; pr.textContent = w.pt; t0 = Date.now(); };
    c.el.querySelectorAll(".gridm .tile").forEach(b => b.onclick = () => {
      if (b.classList.contains("fora") || b.classList.contains("feito")) return;
      if (+b.dataset.i === restam[0]) {
        fala(b.textContent); c.acerto(); b.classList.add("ok", "feito");
        restam.shift(); feitas++; c.prog(feitas / total); restam.length ? mostra() : setTimeout(() => c.fim(total), 500);
      } else { c.erro(); b.classList.add("err"); setTimeout(() => b.classList.remove("err"), 400); }
    });
    mostra();
  }
});
})();
