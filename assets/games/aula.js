/* Pacote "Na aula": roleta, quiz show e tabuleiro de times (telão) */
(function(){
const {shuf, esc, norm, fala} = G.util;
const S = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const CORES = ["#7A45DA","#D6457A","#2AA3B8","#E58A1F","#22B573","#2F6FD6","#E5484D","#F2A900"];
const unicos = (ws, n) => { const g = new Set(), out = []; for (const w of shuf(ws)) { if (g.has(w.grupo)) continue; g.add(w.grupo); out.push(w); if (out.length >= n) break; } return out; };

/* perguntas de múltipla escolha usadas no quiz show, no tabuleiro e na disputa ao vivo */
G.perguntas = function(d, n = 10){
  const qs = [];
  shuf(d.gram).slice(0, Math.ceil(n / 2)).forEach(g => qs.push({t: g.s, lac: true, sub: g.pt || "", ops: g.o.slice(), a: g.a}));
  unicos(d.words, n - qs.length).forEach(w => {
    const ds = shuf(d.words.filter(x => x.grupo !== w.grupo)).filter((x, k, a) => a.findIndex(y => norm(y.en) === norm(x.en)) === k).slice(0, 3);
    const ops = shuf([w.en, ...ds.map(x => x.en)]); qs.push({t: w.pt, sub: "Como se diz em inglês?", img: w.img, ops, a: ops.indexOf(w.en), fala: w.en});
  });
  return shuf(qs).slice(0, n);
};

const lac = q => esc(q.t).replace("___", '<span class="und"></span>');
G.lacuna = lac;
/* 1 · Spin the wheel */
false && G.add({id:"wheel", pack:"aula", nome:"Spin the wheel", desc:"Roleta de palavras para a turma", cor:"#E58A1F", semXP:true,
  ic:S('<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4"/>'),
  pode: d => d.words.length >= 3,
  joga(c){
    c.tela(true); c.neon();
    let ws = unicos(c.words, 12), ang = 0, girando = false;
    function desenha(){
      const n = ws.length, R = 100, seg = 360 / n;
      const fatias = ws.map((w, i) => { const a0 = (i * seg - 90) * Math.PI / 180, a1 = ((i + 1) * seg - 90) * Math.PI / 180, am = (a0 + a1) / 2;
        const x0 = R + R * Math.cos(a0), y0 = R + R * Math.sin(a0), x1 = R + R * Math.cos(a1), y1 = R + R * Math.sin(a1);
        const tx = R + R * .62 * Math.cos(am), ty = R + R * .62 * Math.sin(am), d0 = ((am * 180 / Math.PI) % 360 + 360) % 360, rot = d0 > 90 && d0 < 270 ? d0 + 180 : d0;
        return `<path d="M${R},${R} L${x0},${y0} A${R},${R} 0 ${seg > 180 ? 1 : 0} 1 ${x1},${y1} Z" fill="${CORES[i % CORES.length]}" stroke="#fff" stroke-width="1.5"/>
          <text x="${tx}" y="${ty}" fill="#fff" font-family="Poppins" font-weight="700" font-size="${Math.max(6, Math.min(10, 70 / Math.max(6, w.en.length)))}" text-anchor="middle" dominant-baseline="middle" transform="rotate(${rot} ${tx} ${ty})">${esc(w.en)}</text>`; }).join("");
      c.el.innerHTML = `<h2 class="jtit" style="text-align:center">Gire a roleta!</h2>
        <div class="roda"><div class="ponta"></div><svg viewBox="0 0 200 200" id="sv" style="transform:rotate(${ang}deg)">${fatias}</svg><div class="centro" id="gira">GIRAR</div></div>
        <div class="sorteado" id="so"></div><div class="trad" id="tr" style="text-align:center;color:var(--mute);font-size:18px"></div>
        <div class="acoes"><button class="btn-g sec" id="tira" disabled>Tirar da roleta</button><button class="btn-g sec" id="sair">Sair</button></div>`;
      const sv = c.el.querySelector("#sv"), so = c.el.querySelector("#so"), tr = c.el.querySelector("#tr"), tira = c.el.querySelector("#tira");
      let ultimo = -1;
      c.el.querySelector("#gira").onclick = () => {
        if (girando || ws.length < 1) return; girando = true; so.textContent = ""; tr.textContent = ""; tira.disabled = true;
        ang += 360 * 5 + Math.random() * 360; sv.style.transform = `rotate(${ang}deg)`;
        setTimeout(() => { girando = false; const a = ((360 - (ang % 360)) % 360); ultimo = Math.floor(a / (360 / ws.length)) % ws.length;
          so.textContent = ws[ultimo].en; tr.textContent = ws[ultimo].pt; fala(ws[ultimo].en); tira.disabled = ws.length <= 1; G.util.bip("ok"); }, 4300);
      };
      tira.onclick = () => { if (ultimo < 0) return; ws.splice(ultimo, 1); ang = 0; desenha(); };
      c.el.querySelector("#sair").onclick = () => c.sair();
    }
    desenha();
  }
});

/* 2 · Quiz show (telão) */
G.add({id:"quizshow", pack:"aula", nome:"Quiz show", desc:"Quiz no telão com cronômetro", cor:"#2F6FD6", umaFase:true,
  ic:S('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/><path d="M10 8.5a2 2 0 1 1 2.5 1.9c-.3.1-.5.4-.5.7v.4M12 13.5v.01"/>'),
  pode: d => d.words.length >= 4,
  joga(c){
    c.tela(true); c.neon();
    const qs = G.perguntas(c, 10), total = qs.length; let n = 0, pts = 0;
    function prox(){
      const q = qs[n]; let t = 20, feito = false;
      c.el.innerHTML = `<div class="qtop"><span class="qn">QUESTION ${n + 1} / ${total}</span><div class="relogio" id="rl" style="--p:100"><b>20</b></div><span class="qn">${pts} PTS</span></div>
        <div class="qbig">${q.img ? `<img src="${q.img}" alt="">` : ""}${lac(q)}${q.sub ? `<div style="font-size:16px;font-weight:600;color:var(--mute);margin-top:6px">${esc(q.sub)}</div>` : ""}</div>
        <div class="qops">${q.ops.map((o, i) => `<button class="qop c${i}" data-i="${i}"><i>${"ABCD"[i]}</i>${esc(o)}</button>`).join("")}</div>`;
      const rl = c.el.querySelector("#rl");
      const tm = setInterval(() => { if (!c.vivo()) return clearInterval(tm); t--; rl.style.setProperty("--p", t * 5); rl.querySelector("b").textContent = Math.max(0, t); if (t <= 0) { clearInterval(tm); responde(-1); } }, 1000);
      c.aoParar(() => clearInterval(tm));
      const responde = i => { if (feito) return; feito = true; clearInterval(tm);
        c.el.querySelectorAll(".qop").forEach((b, k) => b.classList.add(k === q.a ? "certa" : "apaga"));
        if (i === q.a) { pts += 100 + t * 10; c.acerto(); c.pontos(pts); } else c.erro();
        q.fala && fala(q.fala); n++; c.prog(n / total); setTimeout(() => n < total ? prox() : c.fim(total, {xp: Math.round(pts / 100)}), 2200); };
      c.el.querySelectorAll(".qop").forEach(b => b.onclick = () => responde(+b.dataset.i));
    }
    prox();
  }
});

/* 3 · Team board (estilo Baamboozle) */
G.add({id:"teams", pack:"aula", nome:"Team board", desc:"Times disputam no tabuleiro", cor:"#D6457A", semXP:true,
  ic:S('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),
  pode: d => d.words.length >= 4,
  joga(c){
    c.tela(true); c.neon();
    c.el.innerHTML = `<h2 class="jtit" style="text-align:center">Quantos times?</h2><div class="acoes">${[2,3,4].map(n => `<button class="btn-g" data-n="${n}">${n} times</button>`).join("")}</div>`;
    c.el.querySelectorAll("[data-n]").forEach(b => b.onclick = () => comeca(+b.dataset.n));
    function comeca(nt){
      const times = Array.from({length: nt}, (_, i) => ({nome: "Time " + "ABCD"[i], cor: CORES[i * 2 % CORES.length], p: 0}));
      const qs = G.perguntas(c, 16).map(q => ({...q, val: [5, 10, 10, 15, 20, 25][Math.floor(Math.random() * 6)]}));
      let vez = 0;
      function tab(){
        const fim = qs.every(q => q.usado);
        c.el.innerHTML = `<div class="times">${times.map((t, i) => `<div class="time ${i === vez && !fim ? "vez" : ""}" style="--c:${["#22D3EE","#F472B6","#FBBF24","#34D399"][i]}">${t.nome}<b>${t.p}</b></div>`).join("")}</div>
          ${fim ? `<div class="sorteado">${esc(times.slice().sort((a, b) => b.p - a.p)[0].nome)} venceu!</div><div class="acoes"><button class="btn-g" id="sair">Sair</button></div>`
          : `<p class="jdica" style="text-align:center;margin:0">Vez do <b style="color:${["#22D3EE","#F472B6","#FBBF24","#34D399"][vez]}">${times[vez].nome}</b>: escolha um número</p>
          <div class="tabul">${qs.map((q, i) => `<button class="${q.usado ? "usado" : ""}" data-i="${i}" ${q.usado && q.quem != null ? `style="--c:${["#22D3EE","#F472B6","#FBBF24","#34D399"][q.quem]}" data-pts="+${q.val}"` : ""}>${i + 1}</button>`).join("")}</div>`}`;
        const sa = c.el.querySelector("#sair"); if (sa) sa.onclick = () => c.sair();
        c.el.querySelectorAll(".tabul button").forEach(b => b.onclick = () => { const q = qs[b.dataset.i]; if (!q.usado) abre(q); });
      }
      function abre(q){
        q.usado = true;
        c.el.innerHTML = `<div class="qbig">${q.img ? `<img src="${q.img}" alt="">` : ""}${lac(q)}<div style="font-size:16px;font-weight:600;color:var(--mute);margin-top:6px">${esc(q.sub || "")} · vale ${q.val}</div></div>
          <div class="qops">${q.ops.map((o, i) => `<button class="qop c${i}" data-i="${i}"><i>${"ABCD"[i]}</i>${esc(o)}</button>`).join("")}</div>`;
        c.el.querySelectorAll(".qop").forEach(b => b.onclick = () => {
          const ok = +b.dataset.i === q.a;
          c.el.querySelectorAll(".qop").forEach((x, k) => x.classList.add(k === q.a ? "certa" : "apaga"));
          if (ok) { times[vez].p += q.val; q.quem = vez; G.util.bip("ok"); } else G.util.bip("err");
          q.fala && fala(q.fala);
          setTimeout(() => { vez = (vez + 1) % times.length; tab(); }, 1800);
        });
      }
      tab();
    }
  }
});
})();
