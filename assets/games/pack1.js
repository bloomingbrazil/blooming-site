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
      c.el.innerHTML = `<h2 class="jtit">Ligue cada palavra à tradução</h2><p class="jdica">Toque na palavra em inglês e depois na tradução.</p>
        <div class="cols"><div class="colu" id="esq">${ws.map((w,i) => `<button class="tile" data-i="${i}">${esc(w.en)}</button>`).join("")}</div>
        <div class="colu" id="dir">${shuf(ws.map((w,i) => [w,i])).map(([w,i]) => `<button class="tile" data-i="${i}">${esc(w.pt)}</button>`).join("")}</div></div>`;
      const esq = [...c.el.querySelectorAll("#esq .tile")], dir = [...c.el.querySelectorAll("#dir .tile")];
      esq.forEach(b => b.onclick = () => { if (b.classList.contains("ok")) return; esq.forEach(x => x.classList.remove("sel")); b.classList.add("sel"); sel = b; fala(ws[b.dataset.i].en); });
      dir.forEach(b => b.onclick = () => {
        if (!sel || b.classList.contains("ok")) return;
        if (b.dataset.i === sel.dataset.i) {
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
    const grupos = idx.map((k, gi) => ({t: us[k].t, cor: cores[gi], ws: unicos(us[k].vocab.map(v => ({en:v[0], pt:v[1], grupo:v[0]})), 4)}));
    const vistos = new Set();
    let cartas = shuf(grupos.flatMap((g, gi) => g.ws.map(w => ({...w, gi})))).filter(w => !vistos.has(norm(w.en)) && vistos.add(norm(w.en)));
    const total = cartas.length; let n = 0;
    c.el.innerHTML = `<h2 class="jtit">Em qual tema essa palavra entra?</h2>
      <div class="carta" id="cart"></div>
      <div class="bins">${grupos.map((g, gi) => `<button class="bin" data-g="${gi}" style="--c:${g.cor}"><b>${esc(g.t)}</b><div class="dentro"></div></button>`).join("")}</div>`;
    const cart = c.el.querySelector("#cart"), bins = [...c.el.querySelectorAll(".bin")];
    function mostra(){ const w = cartas[n]; cart.innerHTML = `<div class="pal">${esc(w.en)}</div><div class="trad">${esc(w.pt)}</div>`; fala(w.en); }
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
      c.el.innerHTML = `<h2 class="jtit">Coloque a frase em ordem</h2><p class="jdica">${esc(f.pt)}</p>
        <div class="linha" id="lin"></div><div class="banco" id="ban">${fic.map((x, k) => `<button class="tile" data-k="${k}">${esc(x.p)}</button>`).join("")}</div><div class="fb" id="fb"></div>`;
      const lin = c.el.querySelector("#lin"), ban = c.el.querySelector("#ban"), fb = c.el.querySelector("#fb");
      const montada = [];
      ban.querySelectorAll(".tile").forEach(b => b.onclick = () => {
        if (b.classList.contains("fora")) return;
        b.classList.add("fora"); const t = document.createElement("button"); t.className = "tile"; t.textContent = b.textContent; lin.appendChild(t); montada.push([t, b]);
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
      c.el.innerHTML = `<h2 class="jtit">Desembaralhe as letras</h2>
        <div class="carta">${w.img ? `<img src="${w.img}" alt="">` : ""}<div class="trad">${esc(w.pt)}</div></div>
        <div class="slots" id="sl">${alvo.split("").map(() => "<i></i>").join("")}</div>
        <div class="letras" id="le">${ls.map((l, k) => `<button class="tile" data-k="${k}">${l}</button>`).join("")}</div><div class="fb" id="fb"></div>`;
      const slots = [...c.el.querySelectorAll("#sl i")], fb = c.el.querySelector("#fb"), pos = [];
      c.el.querySelectorAll("#le .tile").forEach(b => b.onclick = () => {
        if (b.classList.contains("fora") || pos.length >= alvo.length) return;
        b.classList.add("fora"); slots[pos.length].textContent = b.textContent; pos.push(b);
        if (pos.length === alvo.length) {
          const tent = slots.map(s => s.textContent).join("");
          if (tent === alvo) { c.acerto(); fb.className = "fb ok"; fb.textContent = "Isso aí!"; fala(w.en); }
          else { c.erro(); fb.className = "fb err"; fb.textContent = "Era: " + w.en; }
          n++; c.prog(n / total); setTimeout(() => n < total ? prox() : c.fim(total), 1300);
        }
      });
      slots.forEach((s, i) => s.onclick = () => { if (pos.length === alvo.length) return; while (pos.length > i) { pos.pop().classList.remove("fora"); slots[pos.length].textContent = ""; } });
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
      c.el.innerHTML = `<h2 class="jtit">Complete as frases</h2><p class="jdica">Toque numa palavra e depois na lacuna.</p>
        <div class="texto">${itens.map((x, i) => { const re = new RegExp("\\b" + x.w + "\\b"); return esc(x.f.en).replace(re, `<span class="gap" data-i="${i}">&nbsp;</span>`); }).join("<br>")}</div>
        <div class="banco">${banco.map(p => `<button class="tile">${esc(p)}</button>`).join("")}</div>`;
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
    c.el.innerHTML = `<h2 class="jtit">Ache a palavra em inglês</h2><div class="prompt" id="pr"></div>
      <div class="gridm">${ws.map((w, i) => `<button class="tile" data-i="${i}">${esc(w.en)}</button>`).join("")}</div>`;
    const pr = c.el.querySelector("#pr");
    const mostra = () => { const w = ws[restam[0]]; pr.innerHTML = w.img && Math.random() < .5 ? `<img src="${w.img}" alt="" style="max-height:90px;filter:drop-shadow(0 4px 10px rgba(0,0,0,.25))"><div style="font-size:15px;font-weight:600;opacity:.9">${esc(w.pt)}</div>` : esc(w.pt); };
    c.el.querySelectorAll(".gridm .tile").forEach(b => b.onclick = () => {
      if (b.classList.contains("fora")) return;
      if (+b.dataset.i === restam[0]) {
        fala(b.textContent); c.acerto(); b.classList.add("ok"); setTimeout(() => b.classList.add("fora"), 250);
        restam.shift(); feitas++; c.prog(feitas / total); restam.length ? mostra() : setTimeout(() => c.fim(total), 500);
      } else { c.erro(); b.classList.add("err"); setTimeout(() => b.classList.remove("err"), 400); }
    });
    mostra();
  }
});
})();
