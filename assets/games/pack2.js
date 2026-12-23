/* Pacote 2 · Arcade */
(function(){
const {shuf, esc, norm, fala} = G.util;
const S = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const CORES = ["#7A45DA","#D6457A","#2AA3B8","#E58A1F","#22B573","#2F6FD6","#E5484D"];
const CORACAO = c => `<svg viewBox="0 0 24 24"><path fill="${c}" d="M12 21s-7.5-4.6-9.6-9.2C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.6 1.2 5.3 3.1 1.7-1.9 3.2-3.1 5.3-3.1 3.7 0 5.8 3.8 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg>`;

/* alvos sem palavras equivalentes repetidas */
function alvos(ws, n){ const g = new Set(), p = new Set(), out = []; for (const w of shuf(ws)) { if (g.has(w.grupo) || p.has(norm(w.pt))) continue; g.add(w.grupo); p.add(norm(w.pt)); out.push(w); if (out.length >= n) break; } return out; }
/* card do alvo com anel (vidas ou progresso) */
function alvoUI(rot){ return `<div class="tgt"><span class="ring" id="rg"><i id="rgn"></i></span><div><small>${rot}</small><b id="pr"></b></div></div>`; }
function anel(c, txt, frac){ const rg = c.el.querySelector("#rg"), n = c.el.querySelector("#rgn"); if (!rg) return; rg.style.setProperty("--w", Math.round(frac * 100) + "%"); n.innerHTML = txt; }
const CORA = n => `<svg viewBox="0 0 24 24" width="13" height="13" style="vertical-align:-1px"><path fill="currentColor" d="M12 21s-7.5-4.6-9.6-9.2C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.6 1.2 5.3 3.1 1.7-1.9 3.2-3.1 5.3-3.1 3.7 0 5.8 3.8 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg>${n}`;
function prompt(w){ return esc(w.pt); }
/* laço de animação que para sozinho quando o jogo acaba */
function laco(c, fn){ let ult = performance.now(), vivo = true; c.aoParar(() => vivo = false); const f = t => { if (!vivo || !c.vivo()) return; const dt = Math.min(50, t - ult) / 1000; ult = t; fn(dt, t); requestAnimationFrame(f); }; requestAnimationFrame(f); return () => vivo = false; }
/* base para jogos de "toque no certo": controla o alvo atual e o fim */
function base(c, n, tempoMax){
  const ts = alvos(c.words, Math.min(n, c.words.length)), total = ts.length;
  const st = {ts, total, i:0, alvo:ts[0], t:0, fim:false};
  st.certo = w => w.grupo === st.alvo.grupo;
  st.distrator = () => { const ds = c.words.filter(w => w.grupo !== st.alvo.grupo); return ds[Math.floor(Math.random() * ds.length)] || st.alvo; };
  st.sorteia = (p = .42) => Math.random() < p ? st.alvo : st.distrator();
  st.acertou = (onNovo) => { c.acerto(); fala(st.alvo.en); st.i++; c.prog(st.i / total); st.anel && st.anel(); if (st.i >= total) { st.fim = true; setTimeout(() => c.fim(total), 500); } else { st.alvo = ts[st.i]; onNovo && onNovo(); } };
  st.tick = dt => { st.t += dt; if (tempoMax && st.t > tempoMax && !st.fim) { st.fim = true; c.fim(total); } };
  return st;
}

/* 1 · Press the Button (fliperama) */
G.add({id:"whack", pack:"arcade", nome:"Press the Button", desc:"Aperte o botão com a palavra certa", cor:"#E5484D",
  ic:S('<ellipse cx="12" cy="15" rx="8" ry="3.5"/><path d="M4 15v2c0 1.9 3.6 3.5 8 3.5s8-1.6 8-3.5v-2"/><ellipse cx="12" cy="11" rx="5" ry="2.2"/><path d="M7 11v2.5M17 11v2.5"/>'),
  pode: d => d.words.length >= 4,
  joga(c){
    const st = base(c, 10, 90);
    c.el.innerHTML = `${alvoUI("APERTE A TRADUÇÃO DE")}<div class="pads" id="ar">${[...Array(12).keys()].map(k => `<div class="bt" style="${G.corSt(k)}"><button class="cap"><span></span></button></div>`).join("")}</div>`;
    const pr = c.el.querySelector("#pr");
    st.anel = () => anel(c, st.i + "/" + st.total, st.i / st.total); st.anel();
    const mostra = () => pr.innerHTML = prompt(st.alvo); mostra();
    const bts = [...c.el.querySelectorAll(".bt")].map(el => ({el, cap: el.querySelector(".cap"), lb: el.querySelector("span"), w: null, ate: 0}));
    bts.forEach(t => t.cap.onpointerdown = e => {
      e.preventDefault(); t.el.classList.add("aperta"); setTimeout(() => t.el.classList.remove("aperta"), 140);
      if (!t.w || st.fim) return; const w = t.w; t.w = null;
      if (st.certo(w)) { t.el.classList.add("ok"); st.acertou(mostra); } else { t.el.classList.add("err"); c.erro(); }
      setTimeout(() => { t.el.classList.remove("on", "ok", "err"); t.lb.textContent = ""; }, 320);
    });
    let prox = 0;
    laco(c, (dt, now) => {
      st.tick(dt);
      bts.forEach(t => { if (t.w && now > t.ate) { t.w = null; t.el.classList.remove("on"); t.lb.textContent = ""; } });
      if (now > prox) {
        const livres = bts.filter(t => !t.w && !t.el.classList.contains("on"));
        const temCerta = bts.some(t => t.w && st.certo(t.w));
        if (livres.length) {
          const t = livres[Math.floor(Math.random() * livres.length)], w = temCerta ? st.distrator() : st.sorteia(.5);
          t.w = w; t.lb.textContent = w.en; t.el.classList.add("on"); t.ate = now + Math.max(1300, 2300 - st.t * 8);
        }
        prox = now + Math.max(500, 900 - st.t * 4);
      }
    });
  }
});

/* objetos que voam pela arena (balões, frutas) */
function voadores(c, st, ar, cria, mover, intervalo){
  const objs = []; let prox = 0;
  laco(c, (dt, now) => {
    st.tick(dt);
    const W = ar.clientWidth, H = ar.clientHeight;
    if (now > prox) { const temCerta = objs.some(o => !o.morto && st.certo(o.w)); const w = temCerta ? st.distrator() : st.sorteia(.55); const o = cria(w, W, H); o.w = w; ar.appendChild(o.el); objs.push(o);
      o.el.onpointerdown = () => { if (o.morto || st.fim) return; o.morto = true; const bom = st.certo(o.w);
        if (o.el.dataset.fruta) { o.el.classList.add("cortada", bom ? "boa" : "ma"); if (bom) o.el.insertAdjacentHTML("beforeend", '<b class="mais">+1</b>'); setTimeout(() => o.el.remove(), 650); }
        else { o.el.classList.add("pop"); setTimeout(() => o.el.remove(), 300); }
        if (bom) st.acertou(); else c.erro(); };
      prox = now + intervalo(st.t); }
    for (let k = objs.length - 1; k >= 0; k--) { const o = objs[k]; if (o.morto) { objs.splice(k, 1); continue; }
      if (!mover(o, dt, W, H)) { o.el.remove(); objs.splice(k, 1); } else o.el.style.transform = `translate(${o.x}px,${o.y}px)`; }
  });
}

/* 2 · Balloon pop */
G.add({id:"balloon", pack:"arcade", nome:"Balloon pop", desc:"Estoure os balões certos", cor:"#E5484D",
  ic:S('<path d="M12 3a6 6 0 0 1 6 6c0 4-3.5 7-6 7s-6-3-6-7a6 6 0 0 1 6-6z"/><path d="M12 16l-1 2h2zM12 18c0 2-2 2-2 4"/>'),
  pode: d => d.words.length >= 4,
  joga(c){
    const st = base(c, 10, 120);
    c.el.innerHTML = `${alvoUI("ESTOURE A TRADUÇÃO DE")}<div class="arena noite2" id="ar">${ceuEstrelas(40)}<div class="lua"></div>${CIDADE}</div>`;
    const ar = c.el.querySelector("#ar"), pr = c.el.querySelector("#pr");
    st.anel = () => anel(c, st.i + "/" + st.total, st.i / st.total); st.anel();
    const mostra = () => pr.innerHTML = prompt(st.alvo); mostra();
    const acertou0 = st.acertou; st.acertou = () => acertou0(mostra);
    let kb = 0;
    voadores(c, st, ar, (w, W, H) => { const el = document.createElement("div"); el.className = "voa";
      el.innerHTML = `<div class="balao3" style="${G.corSt(kb++)}"><span>${esc(w.en)}</span></div>`;
      return {el, x: Math.random() * Math.max(10, W - 110), y: H + 10, v: 55 + Math.random() * 30 + st.t * .6}; },
      (o, dt) => { o.y -= o.v * dt; o.x += Math.sin((o.y + o.v) / 40) * .4; return o.y > -160; },
      t => Math.max(700, 1300 - t * 6));
  }
});

function ceuEstrelas(n, maxY = 70){ let h = ""; for (let k = 0; k < n; k++) h += `<i class="est" style="left:${(Math.random()*100).toFixed(1)}%;top:${(Math.random()*maxY).toFixed(1)}%;opacity:${(.35+Math.random()*.6).toFixed(2)}"></i>`; return h; }
const CIDADE = (() => { let h = '<svg class="cidade" viewBox="0 0 1000 160" preserveAspectRatio="none">', x = 0; while (x < 1000) { const w = 40 + Math.random() * 50, a = 50 + Math.random() * 100; h += `<rect x="${x}" y="${160 - a}" width="${w}" height="${a}" fill="#120A2E"/>`; for (let yy = 160 - a + 10; yy < 150; yy += 16) for (let xx = x + 8; xx < x + w - 8; xx += 14) if (Math.random() < .35) h += `<rect x="${xx}" y="${yy}" width="6" height="7" rx="1" fill="#FFD66B"/>`; x += w + 4; } return h + "</svg>"; })();
/* frutas desenhadas em SVG (sem imagem externa) */
const FRUTAS = [
  `<path d="M50 30c-14-8-34-2-34 22 0 22 16 40 34 40s34-18 34-40c0-24-20-30-34-22z" fill="#E5484D"/><path d="M26 44c2-8 8-12 14-12" stroke="#fff" stroke-opacity=".5" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M50 30c0-8 2-14 6-18" stroke="#6b3e1e" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M56 18c8-6 18-4 22 2-8 6-16 6-22-2z" fill="#22B573"/>`,
  `<circle cx="50" cy="56" r="36" fill="#F28C28"/><circle cx="50" cy="56" r="36" fill="url(#pontos)" opacity=".25"/><path d="M30 40c4-6 10-10 16-11" stroke="#fff" stroke-opacity=".5" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M50 20c4-6 12-8 18-5-4 6-12 8-18 5z" fill="#22B573"/>`,
  `<ellipse cx="50" cy="56" rx="38" ry="30" fill="#F7D33C" transform="rotate(-20 50 56)"/><path d="M14 64l-6 4M86 48l6-4" stroke="#E0B21E" stroke-width="7" stroke-linecap="round"/><path d="M32 44c5-6 12-9 18-9" stroke="#fff" stroke-opacity=".55" stroke-width="6" stroke-linecap="round" fill="none"/>`,
  `<circle cx="50" cy="54" r="38" fill="#2E9E4F"/><path d="M50 16v76M30 21c-8 20-8 46 0 66M70 21c8 20 8 46 0 66M18 34c-6 14-6 26 0 40M82 34c6 14 6 26 0 40" stroke="#1E7A3A" stroke-width="5" fill="none"/><path d="M28 36c4-6 10-10 16-11" stroke="#fff" stroke-opacity=".4" stroke-width="6" stroke-linecap="round" fill="none"/>`,
  `<path d="M50 92C30 82 14 60 18 42c3-14 18-18 32-12 14-6 29-2 32 12 4 18-12 40-32 50z" fill="#E8344E"/><g fill="#FFE07A">${[[34,46],[50,44],[66,46],[40,60],[58,60],[50,74],[30,58],[70,58]].map(([x,y]) => `<ellipse cx="${x}" cy="${y}" rx="2.2" ry="3.2"/>`).join("")}</g><path d="M30 30c6 6 14 6 20 2 6 4 14 4 20-2-6-6-14-8-20-4-6-4-14-2-20 4z" fill="#22B573"/>`,
  `<path d="M50 24c-8 0-12 8-12 16 0 6-16 14-16 30 0 14 12 24 28 24s28-10 28-24c0-16-16-24-16-30 0-8-4-16-12-16z" fill="#9BCB3C"/><path d="M36 54c2-8 6-12 10-13" stroke="#fff" stroke-opacity=".5" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M50 24c0-6 2-10 4-12" stroke="#6b3e1e" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M54 16c6-4 14-2 16 2-6 4-12 4-16-2z" fill="#22B573"/>`,
  `<g fill="#8E44AD">${[[38,36],[54,36],[70,36],[46,50],[62,50],[38,62],[54,62],[46,76],[62,74],[54,88]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="10"/>`).join("")}</g><g fill="#fff" fill-opacity=".35">${[[35,33],[51,33],[43,47],[51,59]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join("")}</g><path d="M54 26c0-8 4-14 10-18" stroke="#6b3e1e" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M60 14c8-4 16 0 18 6-8 4-14 2-18-6z" fill="#22B573"/>`
];
const frutaSVG = k => `<svg viewBox="0 0 100 100" width="100%" height="100%"><defs><pattern id="pontos" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1" fill="#fff"/></pattern></defs>${FRUTAS[k % FRUTAS.length]}</svg>`;

/* 3 · Flying fruit */
G.add({id:"fruit", pack:"arcade", nome:"Flying fruit", desc:"Pegue as frutas certas no ar", cor:"#22B573",
  ic:S('<circle cx="12" cy="14" r="7"/><path d="M12 7c0-2 1-4 3-4M12 7c-2-2-5-2-6 0"/>'),
  pode: d => d.words.length >= 4,
  joga(c){
    const st = base(c, 10, 120);
    c.el.innerHTML = `${alvoUI("PEGUE A TRADUÇÃO DE")}<div class="arena dojo" id="ar"><svg class="rastro"><polyline id="rs" points=""/></svg></div>`;
    const ar = c.el.querySelector("#ar"), pr = c.el.querySelector("#pr"), rs = c.el.querySelector("#rs");
    st.anel = () => anel(c, st.i + "/" + st.total, st.i / st.total); st.anel();
    const mostra = () => pr.innerHTML = prompt(st.alvo); mostra();
    const acertou0 = st.acertou; st.acertou = () => acertou0(mostra);
    /* rastro de corte e corte deslizando o dedo */
    let trilha = [], corta = false;
    const pinta = () => rs.setAttribute("points", trilha.map(p => p.join(",")).join(" "));
    ar.addEventListener("pointerdown", e => { corta = true; const r = ar.getBoundingClientRect(); trilha = [[e.clientX - r.left, e.clientY - r.top]]; pinta(); });
    ar.addEventListener("pointermove", e => { if (!corta) return; const r = ar.getBoundingClientRect(); trilha.push([e.clientX - r.left, e.clientY - r.top]); if (trilha.length > 12) trilha.shift(); pinta();
      const alvo = document.elementFromPoint(e.clientX, e.clientY), v = alvo && alvo.closest(".voa"); if (v && v.onpointerdown) v.onpointerdown(); });
    const solta = () => { corta = false; setTimeout(() => { if (!corta) { trilha = []; pinta(); } }, 120); };
    ar.addEventListener("pointerup", solta); ar.addEventListener("pointerleave", solta);
    ar.style.touchAction = "none";
    voadores(c, st, ar, (w, W, H) => { const el = document.createElement("div"); el.className = "voa"; const esq = Math.random() < .5;
      const fk = Math.floor(Math.random() * FRUTAS.length);
      el.innerHTML = `<div class="fruta3"><div class="fm"><i class="h1">${frutaSVG(fk)}</i><i class="h2">${frutaSVG(fk)}</i></div><span>${esc(w.en)}</span></div>`; el.dataset.fruta = 1;
      return {el, x: esq ? -110 : W + 10, y: H * (.15 + Math.random() * .5), vx: (esq ? 1 : -1) * (90 + Math.random() * 40 + st.t), vy: -60 - Math.random() * 40, esq}; },
      (o, dt, W, H) => { o.x += o.vx * dt; o.vy += 45 * dt; o.y += o.vy * dt; return o.esq ? o.x < W + 20 : o.x > -130; },
      t => Math.max(650, 1200 - t * 6));
  }
});

/* 4 · Airplane */
const NUVEM = `<svg viewBox="0 0 200 110" width="100%" height="100%"><path d="M40 92c-20 0-32-12-32-26s12-26 28-26c4-18 20-30 40-30 18 0 32 10 38 24 6-4 12-6 20-6 20 0 34 14 34 32 0 18-14 32-34 32z" fill="#fff"/><path d="M40 92c-20 0-32-12-32-26 0 22 22 30 40 30h100c18 0 30-8 34-20-4 10-16 16-34 16z" fill="#DCEBFA"/></svg>`;
const NUVEMN = `<svg viewBox="0 0 200 110" width="100%" height="100%"><path d="M40 96c-20 0-32-12-32-26s12-26 28-26c4-18 20-30 40-30 18 0 32 10 38 24 6-4 12-6 20-6 20 0 34 14 34 32 0 18-14 32-34 32z" fill="#1E1046" stroke="var(--n)" stroke-width="4"/></svg>`;
const AVIAO_OLD = `<svg viewBox="0 0 120 70" width="100%" height="100%">
  <path d="M20 30 L8 8 L22 8 L40 28Z" fill="#7A45DA"/>
  <path d="M14 35 Q14 24 34 24 L88 22 Q112 24 116 35 Q112 46 88 48 L34 46 Q14 46 14 35Z" fill="#fff" stroke="#5B2DB8" stroke-width="2.5"/>
  <path d="M88 22 Q112 24 116 35 L96 35 Q92 26 88 22Z" fill="#E5484D"/>
  <path d="M50 38 L34 64 L50 64 L72 40Z" fill="#7A45DA"/><path d="M50 32 L40 14 L52 14 L66 32Z" fill="#9B6BE6"/>
  <g fill="#7EC8FF" stroke="#5B2DB8" stroke-width="1.5">${[46,58,70,82].map(x => `<circle cx="${x}" cy="33" r="4"/>`).join("")}</g>
  <path d="M14 30 Q20 35 14 40" stroke="#E5484D" stroke-width="4" fill="none" stroke-linecap="round"/>
</svg>`;
const AVIAO = `<svg viewBox="0 0 120 70" width="100%" height="100%" fill="none" stroke="#22D3EE" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M14 35 Q14 25 34 25 L88 23 Q112 25 116 35 Q112 45 88 47 L34 45 Q14 45 14 35Z" fill="rgba(34,211,238,.12)"/><path d="M20 30 L10 10 L22 10 L40 27"/><path d="M50 44 L36 62 L50 62 L72 44"/><path d="M52 26 L42 12 L54 12 L66 25"/><g fill="#22D3EE" stroke="none">${[56,66,76].map(x => `<circle cx="${x}" cy="34" r="3"/>`).join("")}</g></svg>`;
G.add({id:"airplane", pack:"arcade", nome:"Airplane", desc:"Voe pelas nuvens certas", cor:"#2F6FD6",
  ic:S('<path d="M2 16l20-8-6 12-3-5-5 3z"/><path d="M13 15l3-7"/>'),
  pode: d => d.words.length >= 4,
  joga(c){
    const st = base(c, 10, 150), LN = 4;
    let vidas = 3;
    c.el.innerHTML = `${alvoUI("VOE ATÉ A TRADUÇÃO DE")}<div class="vidas" id="vi" hidden></div>
      <div class="arena synth" id="ar">${ceuEstrelas(30, 55)}
        <div class="sol2"></div><div class="fundo f1" id="f1"></div><div class="fundo f2" id="f2"></div>
        <svg class="mont" viewBox="0 0 1200 200" preserveAspectRatio="none"><path d="M0 200 L0 120 L120 60 L230 130 L360 40 L480 120 L560 80 L700 150 L820 50 L950 130 L1060 70 L1200 120 L1200 200Z" fill="#2A0E5C" stroke="#EC5AA4" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>
        <div class="chao" id="mo"></div>
        <div class="aviao2 neon" id="av">${AVIAO}</div>
      </div>
      <p class="jdica" style="text-align:center;margin:0">Arraste o avião, toque em cima/embaixo ou use as setas.</p>`;
    const ar = c.el.querySelector("#ar"), pr = c.el.querySelector("#pr"), av = c.el.querySelector("#av"), vi = c.el.querySelector("#vi");
    const f1 = c.el.querySelector("#f1"), f2 = c.el.querySelector("#f2"), mo = c.el.querySelector("#mo");

    const mostra = () => pr.innerHTML = prompt(st.alvo); mostra();
    const vid = () => anel(c, CORA(vidas), vidas / 3); vid();
    const area = () => ({W: ar.clientWidth, H: ar.clientHeight});
    const yLane = l => { const {H} = area(), top = H * .05, alt = H * .68; return top + (alt / LN) * (l + .5); };
    let y = 0, yAlvo = 0, lane = 1;
    const vaiLane = l => { lane = Math.max(0, Math.min(LN - 1, l)); yAlvo = yLane(lane); };
    setTimeout(() => { vaiLane(1); y = yAlvo; }, 20);
    let arrastando = false;
    ar.onpointerdown = e => { const r = ar.getBoundingClientRect(), py = e.clientY - r.top; arrastando = true; ar.setPointerCapture(e.pointerId);
      const near = [...Array(LN).keys()].reduce((m, l) => Math.abs(yLane(l) - py) < Math.abs(yLane(m) - py) ? l : m, 0);
      vaiLane(Math.abs(yLane(near) - py) < 20 ? near : near); };
    ar.onpointermove = e => { if (!arrastando) return; const r = ar.getBoundingClientRect(), py = e.clientY - r.top;
      vaiLane([...Array(LN).keys()].reduce((m, l) => Math.abs(yLane(l) - py) < Math.abs(yLane(m) - py) ? l : m, 0)); };
    ar.onpointerup = ar.onpointercancel = () => arrastando = false;
    const tecla = e => { if (e.key === "ArrowUp") { vaiLane(lane - 1); e.preventDefault(); } if (e.key === "ArrowDown") { vaiLane(lane + 1); e.preventDefault(); } };
    addEventListener("keydown", tecla); c.aoParar(() => removeEventListener("keydown", tecla));
    const nuvens = []; let prox = 0, x1 = 0, x2 = 0, x3 = 0;
    laco(c, (dt, now) => {
      st.tick(dt);
      const {W, H} = area(), vel = 85 + Math.min(40, st.t * .8);
      x1 = (x1 - vel * .15 * dt) % W; x2 = (x2 - vel * .35 * dt) % W; x3 = (x3 - vel * .6 * dt) % W;
      f1.style.transform = `translateX(${x1}px)`; f2.style.transform = `translateX(${x2}px)`; mo.style.backgroundPositionX = x3 + "px"; mo.style.setProperty("--y", ((-x3 * .5) % 40) + "px");
      const dy = yAlvo - y; y += dy * Math.min(1, dt * 10);
      const aw = av.clientWidth, ah = av.clientHeight, ax = W * .05;
      av.style.transform = `translate(${ax}px,${y - ah / 2}px) rotate(${Math.max(-14, Math.min(14, dy * .25))}deg)`;
      if (now > prox) {
        /* uma coluna por vez, com 2 nuvens em faixas não vizinhas e muito espaço até a próxima coluna */
        if (!nuvens.some(n => n.x > W * .5)) {
          const l1 = Math.floor(Math.random() * LN), opc = [...Array(LN).keys()].filter(l => Math.abs(l - l1) >= 2), l2 = opc[Math.floor(Math.random() * opc.length)];
          const temCerta = nuvens.some(n => st.certo(n.w)), poeCerta = !temCerta && Math.random() < .75, qual = Math.random() < .5 ? 0 : 1;
          [l1, l2].forEach((l, k) => { if (l == null) return; const w = poeCerta && k === qual ? st.alvo : st.distrator();
            const el = document.createElement("div"); el.className = "voa nuvem3"; el.style.setProperty("--n", ["#22D3EE","#F472B6","#A78BFA"][Math.floor(Math.random() * 3)]); el.innerHTML = `${NUVEMN}<span>${esc(w.en)}</span>`; ar.appendChild(el);
            nuvens.push({el, w, l, x: W + 20}); });
        }
        prox = now + Math.max(750, 1300 - st.t * 5);
      }
      for (let k = nuvens.length - 1; k >= 0; k--) {
        const n = nuvens[k]; n.x -= vel * dt; const nw = n.el.clientWidth, nh = n.el.clientHeight, ny = yLane(n.l);
        n.el.style.transform = `translate(${n.x}px,${ny - nh / 2}px)`;
        const bate = n.x < ax + aw * .85 && n.x + nw * .85 > ax + aw * .2 && Math.abs(ny - y) < Math.max(28, nh * .45);
        if (bate) {
          nuvens.splice(k, 1);
          if (st.certo(n.w)) { n.el.classList.add("pop"); setTimeout(() => n.el.remove(), 300); av.classList.add("brilha"); setTimeout(() => av.classList.remove("brilha"), 500); st.acertou(mostra); }
          else { n.el.classList.add("pop", "ruim"); setTimeout(() => n.el.remove(), 300); c.erro(); vidas--; vid(); av.classList.add("bateu"); setTimeout(() => av.classList.remove("bateu"), 400);
            if (vidas <= 0 && !st.fim) { st.fim = true; c.fim(st.total); } }
          continue;
        }
        if (n.x < -nw - 20) { n.el.remove(); nuvens.splice(k, 1); }
      }
    });
  }
});

/* 5 · Gravity (estilo Quizlet): digite antes de cair */
G.add({id:"gravity", pack:"arcade", nome:"Gravity", desc:"Digite a palavra antes que caia", cor:"#3b2a7a",
  ic:S('<circle cx="12" cy="7" r="4"/><path d="M12 11v4M8 19h8M10 15h4"/><path d="M4 4l2 2M20 4l-2 2"/>'),
  pode: d => d.words.length >= 3,
  joga(c){
    const ts = alvos(c.words, Math.min(10, c.words.length)), total = ts.length; let i = 0, y = 0, vel = 0, pausa = false;
    c.el.innerHTML = `<div class="nt"><h2>Gravity</h2><p>Digite em inglês antes que a palavra caia</p></div>
      <div class="arena poco" id="ar"><div class="perigo"><b>LINHA DE PERIGO</b>Errou? A palavra empilha. Se a pilha subir até o topo, acabou!</div><div class="well" id="wl"><div class="cai2" id="cai"></div></div></div>
      <form class="digita" id="fm"><input id="in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Digite em inglês"><button class="btn-g">OK</button></form><div class="fb" id="fb"></div>`;
    const wl = c.el.querySelector("#wl"), cai = c.el.querySelector("#cai"), inp = c.el.querySelector("#in"), fb = c.el.querySelector("#fb");
    const pilha = []; let kc = 0;
    const topo = () => { if (!pilha.length) return wl.clientHeight; return Math.min(...pilha.map(b => b.offsetTop)); };
    const empilha = w => { const b = document.createElement("div"); b.className = "tijolo"; b.setAttribute("style", G.corSt(kc++)); b.textContent = w.en; wl.appendChild(b);
      const W = wl.clientWidth, bw = b.offsetWidth, bh = b.offsetHeight; let melhor = null;
      for (let x = 4; x + bw <= W - 4; x += 6) { const sob = pilha.filter(o => o.offsetLeft < x + bw && o.offsetLeft + o.offsetWidth > x); const base = sob.length ? Math.min(...sob.map(o => o.offsetTop)) : wl.clientHeight; if (!melhor || base > melhor.base) melhor = {x, base}; }
      b.style.left = melhor.x + "px"; b.style.top = (melhor.base - bh - 2) + "px"; pilha.push(b); return melhor.base - bh - 2; };
    const mostra = () => { const w = ts[i]; cai.innerHTML = esc(w.pt); cai.className = "cai2"; y = 0; inp.value = ""; inp.focus(); };
    const aceita = w => [...G.aceitas(w, c.todas)];
    const proximo = () => { i++; c.prog(i / total); if (i >= total) { pausa = true; setTimeout(() => c.fim(total), 600); } else { setTimeout(() => { pausa = false; mostra(); }, 900); } };
    c.el.querySelector("#fm").onsubmit = e => { e.preventDefault(); if (pausa) return; const w = ts[i];
      if (aceita(w).includes(norm(inp.value))) { pausa = true; c.acerto(); fala(w.en); fb.className = "fb ok"; fb.textContent = "Isso aí!"; cai.classList.add("ok"); proximo(); }
      else { c.erro(); fb.className = "fb err"; fb.textContent = "Tente de novo"; inp.select(); } };
    mostra();
    laco(c, dt => { if (pausa) return; const H = topo() - cai.offsetHeight - 4; vel = wl.clientHeight / Math.max(16, 26 - i); y += vel * dt; cai.style.top = Math.min(y, H) + "px";
      if (y >= H) { pausa = true; c.erro(); fb.className = "fb err"; fb.textContent = "Era: " + ts[i].en; cai.className = "cai2 some"; const t = empilha(ts[i]);
        if (t < cai.offsetHeight + 10) { fb.textContent = "A pilha chegou no topo!"; setTimeout(() => c.fim(total), 900); return; } proximo(); } });
  }
});

/* 6 · Maze chase */
const MAPA = ["###########","#A...#...B#","#.#.###.#.#","#.#.....#.#","#...#.#...#","###.....###","#...#.#...#","#.#.....#.#","#.#.###.#.#","#C...#...D#","###########"];
G.add({id:"maze", pack:"arcade", nome:"Maze chase", desc:"Corra até a resposta certa", cor:"#5b3fb8",
  ic:S('<path d="M3 3h18v18H3z"/><path d="M7 3v6h4M17 21v-6h-4M3 13h6M21 9h-4v4"/>'),
  pode: d => d.words.length >= 4,
  joga(c){
    const ts = alvos(c.words, Math.min(8, c.words.length)), total = ts.length; let i = 0, vidas = 3, ops = [], trava = false;
    const N = MAPA.length, cel = 100 / N, livre = (x, y) => MAPA[y] && MAPA[y][x] && MAPA[y][x] !== "#";
    const cantos = {}; MAPA.forEach((l, y) => [...l].forEach((ch, x) => { if ("ABCD".includes(ch)) cantos[ch] = [x, y]; }));
    c.el.innerHTML = `${alvoUI("CORRA ATÉ A TRADUÇÃO DE")}<div class="vidas" id="vi" hidden></div>
      <div class="mzw"><div class="labi" id="lb"></div>
      <div class="setas"><button class="cima" data-d="0,-1">${S('<path d="M12 19V5M5 12l7-7 7 7"/>')}</button><button class="esq" data-d="-1,0">${S('<path d="M19 12H5M12 5l-7 7 7 7"/>')}</button><button class="baixo" data-d="0,1">${S('<path d="M12 5v14M5 12l7 7 7-7"/>')}</button><button class="dir" data-d="1,0">${S('<path d="M5 12h14M12 5l7 7-7 7"/>')}</button></div></div>`;
    const lb = c.el.querySelector("#lb"), pr = c.el.querySelector("#pr"), vi = c.el.querySelector("#vi");
    const parede = (x, y) => MAPA[y] && MAPA[y][x] === "#";
    const zonaAlvo = (x, y) => Object.values(cantos).some(([ax, ay]) => { const l = ax - (ax > 5 ? 1 : 0), t = ay - (ay > 5 ? 1 : 0); return x >= l && x <= l + 1 && y >= t && y <= t + 1; });
    const muros = document.createElement("div"); muros.className = "muros"; lb.appendChild(muros);
    MAPA.forEach((l, y) => [...l].forEach((ch, x) => { if (ch !== "#") return;
      const up = parede(x, y-1), dn = parede(x, y+1), lf = parede(x-1, y), rt = parede(x+1, y), r = "38%";
      muros.insertAdjacentHTML("beforeend", `<div class="p" style="left:${x*cel}%;top:${y*cel}%;width:${cel}%;height:${cel}%;
        border-top-width:${up?0:2}px;border-bottom-width:${dn?0:2}px;border-left-width:${lf?0:2}px;border-right-width:${rt?0:2}px;
        border-radius:${!up&&!lf?r:0} ${!up&&!rt?r:0} ${!dn&&!rt?r:0} ${!dn&&!lf?r:0}"></div>`); }));
    const pts = {}; const poePontos = () => { lb.querySelectorAll(".pt").forEach(e => e.remove());
      MAPA.forEach((l, y) => [...l].forEach((ch, x) => { if (ch === "#" || zonaAlvo(x, y) || (x === 5 && y === 5)) return; const e = document.createElement("i"); e.className = "pt";
        e.style.left = (x + .5) * cel + "%"; e.style.top = (y + .5) * cel + "%"; lb.appendChild(e); pts[x + "," + y] = e; })); };
    const alvosEl = {}; "ABCD".split("").forEach((k, n) => { const [x, y] = cantos[k]; const el = document.createElement("div"); el.className = "alvo";
      el.style.cssText = `left:${(x - (x > 5 ? 1 : 0)) * cel + .6}%;top:${(y - (y > 5 ? 1 : 0)) * cel + .6}%;width:${cel*2 - 1.2}%;height:${cel*2 - 1.2}%;--c:${["#A78BFA","#F472B6","#22D3EE","#FBBF24"][n]}`; lb.appendChild(el); alvosEl[k] = el; });
    const eu = document.createElement("div"), fan = document.createElement("div"); eu.className = "eu"; fan.className = "fant";
    fan.innerHTML = '<svg viewBox="0 0 40 40"><path d="M4 38V18a16 16 0 0 1 32 0v20l-5.3-4-5.4 4-5.3-4-5.3 4-5.4-4z" fill="#FF5C8A"/><ellipse cx="14" cy="18" rx="5" ry="6" fill="#fff"/><ellipse cx="27" cy="18" rx="5" ry="6" fill="#fff"/><circle class="ol" cx="15" cy="19" r="2.6" fill="#1d1442"/><circle class="ol" cx="28" cy="19" r="2.6" fill="#1d1442"/></svg>';
    eu.innerHTML = '<i></i>';
    [eu, fan].forEach(e => { e.style.width = e.style.height = (cel * .8) + "%"; lb.appendChild(e); });
    let P = [5, 5], F = [5, 7];
    const poe = (el, [x, y]) => { el.style.left = (x + .1) * cel + "%"; el.style.top = (y + .1) * cel + "%"; if (el === eu && pts[x + "," + y]) { pts[x + "," + y].remove(); delete pts[x + "," + y]; } };
    const vid = () => anel(c, CORA(vidas), vidas / 3);
    function rodada(){
      const w = ts[i]; pr.innerHTML = prompt(w);
      const ds = shuf(c.words.filter(x => x.grupo !== w.grupo)).filter((x, k, a) => a.findIndex(y => norm(y.en) === norm(x.en)) === k).slice(0, 3);
      ops = shuf([w, ...ds]); "ABCD".split("").forEach((k, n) => alvosEl[k].textContent = ops[n] ? ops[n].en : "");
      poePontos(); P = [5, 5]; F = [5, 7]; poe(eu, P); poe(fan, F); trava = false; espera = 2.5;
    }
    function anda(dx, dy){
      if (trava || !c.vivo()) return; const nx = P[0] + dx, ny = P[1] + dy; eu.style.setProperty('--r', ({'1,0':0,'-1,0':180,'0,1':90,'0,-1':-90})[dx+','+dy] + 'deg'); if (!livre(nx, ny)) return; P = [nx, ny]; poe(eu, P);
      const ch = MAPA[ny][nx]; const perto = Object.entries(cantos).find(([k, [x, y]]) => Math.abs(x - nx) <= 1 && Math.abs(y - ny) <= 1 && ((x > 5) === (nx > 5)) && ((y > 5) === (ny > 5)) && Math.abs(x - nx) + Math.abs(y - ny) <= 1);
      if (perto) { trava = true; const o = ops["ABCD".indexOf(perto[0])], w = ts[i];
        if (o && o.grupo === w.grupo) { c.acerto(); fala(w.en); alvosEl[perto[0]].classList.add("ok"); }
        else { c.erro(); alvosEl[perto[0]].style.opacity = .35; }
        setTimeout(() => { alvosEl[perto[0]].classList.remove("ok"); alvosEl[perto[0]].style.opacity = 1; i++; c.prog(i / total); i < total ? rodada() : c.fim(total); }, 900); }
    }
    c.el.querySelectorAll(".setas button").forEach(b => b.onpointerdown = e => { e.preventDefault(); const [dx, dy] = b.dataset.d.split(",").map(Number); anda(dx, dy); });
    const tecla = e => { const m = {ArrowUp:[0,-1], ArrowDown:[0,1], ArrowLeft:[-1,0], ArrowRight:[1,0]}[e.key]; if (m) { e.preventDefault(); anda(...m); } };
    addEventListener("keydown", tecla); c.aoParar(() => removeEventListener("keydown", tecla));
    let sx = 0, sy = 0; lb.ontouchstart = e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; };
    lb.ontouchend = e => { const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return; Math.abs(dx) > Math.abs(dy) ? anda(Math.sign(dx), 0) : anda(0, Math.sign(dy)); };
    /* fantasma: anda um passo pelo caminho mais curto até o jogador */
    function passo(){ const fila = [[...F]], de = {[F]: null}; while (fila.length) { const a = fila.shift(); if (a[0] === P[0] && a[1] === P[1]) break;
        for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1]]) { const b = [a[0]+dx, a[1]+dy]; if (livre(...b) && !(b in de)) { de[b] = a; fila.push(b); } } }
      let cur = P; if (!(cur in de)) return; while (de[cur] && (de[cur][0] !== F[0] || de[cur][1] !== F[1])) cur = de[cur]; F = [...cur]; poe(fan, F); }
    let acc = 0, espera = 2.5; vid(); rodada();
    laco(c, dt => { if (trava) return; if (espera > 0) { espera -= dt; return; } acc += dt; if (acc > .75) { acc = 0; passo();
        if (F[0] === P[0] && F[1] === P[1]) { vidas--; vid(); c.erro(); trava = true;
          if (vidas <= 0) { c.fim(total); return; } setTimeout(() => { P = [5, 5]; F = [5, 7]; poe(eu, P); poe(fan, F); trava = false; espera = 2; }, 700); } } });
  }
});
})();
