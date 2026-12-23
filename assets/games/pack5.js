/* Sinônimos e antônimos */
(function(){
const {shuf, esc, norm, fala} = G.util;
const S = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
function lista(L){
  const NIV = ["A1","A2","B1","B2","C1"], k = NIV.indexOf(L), out = [];
  NIV.slice(0, k + 1).reverse().forEach((n, i) => { if (!window.SINON || !SINON[n]) return; SINON[n].trim().split("\n").forEach(l => { const [w, pt, s, a] = l.split("|"); out.push({w, pt, s: s ? s.split(",") : [], a: a ? a.split(",") : [], nivel: n, atual: i === 0}); }); });
  return out;
}
function jogo(tipo){
  return function(c){
    const todos = c.memo("sin", () => { const ls = lista(c.L); return [...shuf(ls.filter(x => x.atual)), ...shuf(ls.filter(x => !x.atual))]; });
    const validos = todos.filter(x => (tipo === "s" ? x.s : x.a).length >= 1);
    const n0 = (c.fase * 3) % Math.max(1, validos.length);
    const itens = [0, 1, 2].map(i => validos[(n0 + i) % validos.length]).filter((x, i, a) => a.indexOf(x) === i);
    let n = 0, totalFase = itens.reduce((s, x) => s + (tipo === "s" ? x.s : x.a).length, 0), feitos = 0;
    function prox(){
      const it = itens[n], certos = tipo === "s" ? it.s : it.a, opostos = tipo === "s" ? it.a : it.s;
      const outros = shuf(todos.filter(x => x !== it).flatMap(x => [...x.s, ...x.a])).filter(p => !certos.includes(p) && !opostos.includes(p) && p !== it.w);
      const ops = shuf([...certos, ...opostos.slice(0, 2), ...outros.filter((p, i, a) => a.indexOf(p) === i).slice(0, Math.max(3, 9 - certos.length - Math.min(2, opostos.length)))]);
      const N = ops.length;
      c.el.innerHTML = `<div class="nt"><h2>${tipo === "s" ? "Synonyms" : "Antonyms"}</h2><p>Toque em todos os ${tipo === "s" ? "sinônimos" : "antônimos"} da palavra · são ${certos.length}</p></div>
        <div class="const ${tipo === "s" ? "" : "ant"}" id="cs"><svg class="lig" viewBox="0 0 100 100" preserveAspectRatio="none" id="lg">${ops.map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / N; return `<line x1="50" y1="50" x2="${50 + 40 * Math.cos(a)}" y2="${50 + 38 * Math.sin(a)}" class="fio" data-i="${i}"/>`; }).join("")}</svg>
        <div class="sol3"><b>${esc(it.w)}</b><span>${esc(it.pt)} · <em id="ct">0/${certos.length}</em></span></div>
        <div class="gridm">${ops.map((o, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / N; return `<button class="tile cor estrela" data-i="${i}" style="${G.corSt(i)};left:${50 + 40 * Math.cos(a)}%;top:${50 + 38 * Math.sin(a)}%">${esc(o)}</button>`; }).join("")}</div></div><div class="fb" id="fb"></div>`;
      fala(it.w);
      let achou = 0; const fb = c.el.querySelector("#fb");
      c.el.querySelectorAll(".gridm .tile").forEach(b => b.onclick = () => {
        if (b.classList.contains("ok") || achou >= certos.length) return;
        if (certos.includes(b.textContent)) { b.classList.add("ok"); c.el.querySelector(`.fio[data-i="${b.dataset.i}"]`).classList.add("on"); c.el.querySelector("#ct").textContent = (achou + 1) + "/" + certos.length; c.acerto(); fala(b.textContent); achou++; feitos++; c.prog(feitos / totalFase);
          if (achou === certos.length) { fb.className = "fb ok"; fb.textContent = "Achou todos!"; n++; setTimeout(() => n < itens.length ? prox() : c.fim(totalFase), 1100); } }
        else { c.erro(); b.classList.add("err"); setTimeout(() => b.classList.remove("err"), 400);
          if (opostos.includes(b.textContent)) { fb.className = "fb err"; fb.textContent = "Essa é o " + (tipo === "s" ? "oposto!" : "sinônimo, não o oposto!"); } }
      });
    }
    prox();
  };
}
G.add({id:"sinonimos", pack:"palavras", nome:"Synonyms", desc:"Ache todos os sinônimos", cor:"#2AA3B8",
  ic:S('<circle cx="8" cy="12" r="5"/><circle cx="16" cy="12" r="5"/><path d="M10.5 12h3"/>'), pode: () => !!window.SINON, joga: jogo("s")});
G.add({id:"antonimos", pack:"palavras", nome:"Antonyms", desc:"Ache todos os opostos", cor:"#E5484D",
  ic:S('<circle cx="7" cy="12" r="4"/><circle cx="17" cy="12" r="4" fill="currentColor"/><path d="M11 12h2"/>'), pode: () => !!window.SINON, joga: jogo("a")});
})();
