/* Disputa ao vivo (estilo Kahoot): a professora cria a sala, os alunos entram com o código pelo celular.
   Tudo acontece por Supabase Realtime (broadcast + presence), sem tabela. */
(function(){
const {shuf, esc, fala, bip} = G.util;
const S = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const DUR = 20;
const nome = p => String((p && (p.full_name || p.name || p.email)) || "Aluno").split(" ")[0];

G.add({id:"live", pack:"aula", nome:"Disputa ao vivo", desc:"Todo mundo responde no celular", cor:"#E5484D", semXP:true,
  ic:S('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'),
  pode: d => d.words.length >= 4,
  joga(c){
    const me = G.me();
    let canal = null;
    c.aoParar(() => { try { canal && B.sb.removeChannel(canal); } catch(e) {} });
    c.neon();
    c.el.innerHTML = `<h2 class="jtit" style="text-align:center">Disputa ao vivo</h2>
      <div class="entrar">
        ${G.adm() ? `<button class="btn-g" id="criar">Criar sala (professora)</button><p class="jdica" style="text-align:center;margin:4px 0">ou entre como jogador</p>` : ""}
        <input id="cod" inputmode="numeric" maxlength="4" placeholder="0000" autocomplete="off">
        <button class="btn-g ${G.adm() ? "sec" : ""}" id="entrar">Entrar com o código</button>
        <div class="fb" id="fb"></div></div>`;
    const cr = c.el.querySelector("#criar"); if (cr) cr.onclick = host;
    c.el.querySelector("#entrar").onclick = () => { const k = c.el.querySelector("#cod").value.trim(); if (/^\d{4}$/.test(k)) jogador(k); else c.el.querySelector("#fb").textContent = "Digite os 4 números da sala"; };

    /* ---------- professora ---------- */
    function host(){
      c.tela(true); c.neon();
      const codigo = String(Math.floor(1000 + Math.random() * 9000));
      const qs = G.perguntas(c, 10), placar = {};
      let fase = "espera", n = -1, resp = {}, t0 = 0, tm = null;
      canal = B.sb.channel("live-" + codigo, {config: {broadcast: {self: false}, presence: {key: "host"}}});
      const jogadores = () => Object.entries(canal.presenceState()).filter(([k]) => k !== "host").map(([k, v]) => ({id: k, nome: v[0] && v[0].nome || "Aluno"}));
      const envia = (event, payload) => canal.send({type: "broadcast", event, payload});
      canal.on("presence", {event: "sync"}, () => { jogadores().forEach(j => { placar[j.id] = placar[j.id] || {nome: j.nome, p: 0}; }); if (fase === "espera") espera(); else contaResp(); });
      canal.on("broadcast", {event: "a"}, ({payload: a}) => {
        if (fase !== "pergunta" || a.i !== n || resp[a.id]) return;
        const ms = Date.now() - t0, ok = a.op === qs[n].a;
        resp[a.id] = {op: a.op, ok, pts: ok ? Math.round(500 + 500 * Math.max(0, 1 - ms / (DUR * 1000))) : 0};
        placar[a.id] = placar[a.id] || {nome: a.nome, p: 0}; placar[a.id].p += resp[a.id].pts;
        contaResp(); if (Object.keys(resp).length >= jogadores().length) revela();
      });
      canal.subscribe(st => { if (st === "SUBSCRIBED") canal.track({nome: "host"}); });
      const ranking = () => Object.entries(placar).map(([id, v]) => ({id, ...v})).sort((a, b) => b.p - a.p);
      function espera(){
        const js = jogadores();
        c.el.innerHTML = `<p class="jdica" style="text-align:center;margin:0">Entrem em <b>bloomingbrazil.com.br/games.html</b> › Disputa ao vivo › código:</p>
          <div class="codigo c4">${[...codigo].map(d => `<span>${d}</span>`).join("")}</div>
          <div class="jogadores">${js.map(j => `<span>${esc(j.nome)}</span>`).join("") || `<p class="muted">Esperando os alunos entrarem...</p>`}</div>
          <div class="acoes"><button class="btn-g go" id="go" ${js.length ? "" : "disabled"}>Começar disputa (${js.length})</button></div>`;
        c.el.querySelector("#go").onclick = () => { if (jogadores().length) pergunta(); };
      }
      function contaResp(){ const el = c.el.querySelector("#cont"); if (el) el.textContent = Object.keys(resp).length + "/" + jogadores().length + " responderam"; }
      function pergunta(){
        n++; fase = "pergunta"; resp = {}; t0 = Date.now(); const q = qs[n]; let t = DUR;
        envia("q", {i: n, total: qs.length, ops: q.ops, dur: DUR});
        c.el.innerHTML = `<div class="hud"><div class="relogio" id="rl" style="--p:100;margin:0"><b>${DUR}</b></div><b id="cont">0/${jogadores().length} responderam</b><b>${n + 1}/${qs.length}</b></div>
          <div class="qbig">${q.img ? `<img src="${q.img}" alt="">` : ""}${G.lacuna ? G.lacuna(q) : esc(q.t)}${q.sub ? `<div style="font-size:16px;font-weight:600;color:var(--mute);margin-top:6px">${esc(q.sub)}</div>` : ""}</div>
          <div class="qops">${q.ops.map((o, i) => `<div class="qop c${i}"><i>${"ABCD"[i]}</i>${esc(o)}</div>`).join("")}</div>`;
        c.prog(n / qs.length);
        clearInterval(tm); tm = setInterval(() => { if (!c.vivo()) return clearInterval(tm); t--; const rl = c.el.querySelector("#rl"); if (rl) { rl.style.setProperty("--p", t * 100 / DUR); rl.querySelector("b").textContent = Math.max(0, t); } if (t <= 0) revela(); }, 1000);
        c.aoParar(() => clearInterval(tm));
      }
      function revela(){
        if (fase !== "pergunta") return; fase = "revela"; clearInterval(tm);
        const q = qs[n], rk = ranking(), cont = q.ops.map((_, i) => Object.values(resp).filter(r => r.op === i).length);
        envia("r", {i: n, a: q.a, certo: q.ops[q.a], placar: rk.map((r, k) => ({id: r.id, p: r.p, pos: k + 1}))});
        q.fala && fala(q.fala); bip("ok");
        c.el.querySelectorAll(".qop").forEach((b, k) => { b.classList.add(k === q.a ? "certa" : "apaga"); b.insertAdjacentHTML("beforeend", `<span style="margin-left:auto">${cont[k]}</span>`); });
        c.el.insertAdjacentHTML("beforeend", `<div class="rank">${rk.slice(0, 5).map((r, k) => `<div><i>${k + 1}</i>${esc(r.nome)}<b>${r.p}</b></div>`).join("")}</div>
          <div class="acoes"><button class="btn-g" id="nx">${n + 1 < qs.length ? "Próxima pergunta" : "Ver o pódio"}</button></div>`);
        c.el.querySelector("#nx").onclick = () => n + 1 < qs.length ? pergunta() : fim();
      }
      function fim(){
        fase = "fim"; const rk = ranking(); c.prog(1);
        envia("fim", {placar: rk.map((r, k) => ({id: r.id, p: r.p, pos: k + 1})), total: qs.length});
        bip("fim");
        const pod = [rk[1], rk[0], rk[2]];
        c.el.innerHTML = `<div class="sorteado">${rk[0] ? esc(rk[0].nome) + " venceu!" : "Fim!"}</div>
          <div class="podio">${pod.map((r, k) => r ? `<div class="pd p${[2,1,3][k]}"><b>${esc(r.nome)}</b><span>${r.p} pts</span><i>${[2,1,3][k]}º</i></div>` : "<div></div>").join("")}</div><div class="rank">${rk.map((r, k) => `<div><i>${k + 1}</i>${esc(r.nome)}<b>${r.p}</b></div>`).join("")}</div>
          <div class="acoes"><button class="btn-g" id="sair">Sair</button></div>`;
        c.el.querySelector("#sair").onclick = () => c.sair();
      }
      espera();
    }

    /* ---------- aluno ---------- */
    function jogador(codigo){
      const meuNome = nome(me); let atual = -1, meus = 0, t0 = 0, acertos = 0, total = 10;
      canal = B.sb.channel("live-" + codigo, {config: {broadcast: {self: false}, presence: {key: me.id}}});
      const tela = h => c.el.innerHTML = h;
      tela(`<div class="sorteado" style="font-size:24px">Conectando...</div>`);
      canal.on("presence", {event: "sync"}, () => {
        const temHost = Object.keys(canal.presenceState()).includes("host");
        if (atual < 0) tela(temHost ? `<div class="codigo" style="font-size:40px">${codigo}</div><div class="sorteado" style="font-size:24px">Você entrou, ${esc(meuNome)}!</div><p class="jdica" style="text-align:center">Espere a professora começar.</p>`
          : `<div class="sorteado" style="font-size:22px">Sala ${codigo} não encontrada</div><p class="jdica" style="text-align:center">Confira o código com a professora.</p>`);
      });
      canal.on("broadcast", {event: "q"}, ({payload: q}) => {
        atual = q.i; total = q.total; t0 = Date.now(); c.prog(q.i / q.total);
        tela(`<p class="jdica" style="text-align:center;margin:0">Pergunta ${q.i + 1} de ${q.total} · veja a pergunta na tela da professora</p>
          <div class="qops" style="flex:1">${q.ops.map((o, i) => `<button class="qop c${i}" data-i="${i}" style="min-height:110px;flex-direction:column;justify-content:center;text-align:center"><i style="width:auto;background:none;font-size:34px">${"ABCD"[i]}</i><span style="font-size:clamp(14px,4vw,20px)">${esc(o)}</span></button>`).join("")}</div>`);
        c.el.querySelectorAll(".qop").forEach(b => b.onclick = () => {
          canal.send({type: "broadcast", event: "a", payload: {id: me.id, nome: meuNome, i: q.i, op: +b.dataset.i}});
          c.el.querySelectorAll(".qop").forEach(x => { if (x !== b) x.classList.add("apaga"); x.onclick = null; });
          c.el.insertAdjacentHTML("beforeend", `<p class="fb">Resposta enviada!</p>`);
        });
      });
      canal.on("broadcast", {event: "r"}, ({payload: r}) => {
        const eu = r.placar.find(p => p.id === me.id) || {p: meus, pos: "-"};
        const ganhou = eu.p - meus; meus = eu.p;
        if (ganhou > 0) { acertos++; c.acerto(); } else c.erro();
        c.pontos(meus);
        tela(`<div class="sorteado" style="color:${ganhou > 0 ? "var(--ok)" : "var(--err)"}">${ganhou > 0 ? "Acertou! +" + ganhou : "Não foi dessa vez"}</div>
          <p style="text-align:center;font-size:18px">A resposta era <b>${esc(r.certo)}</b></p>
          <div class="nums" style="display:flex;gap:10px;justify-content:center"><div class="time" style="--c:var(--g)">Pontos<b>${meus}</b></div><div class="time" style="--c:#F2B705">Posição<b>${eu.pos}º</b></div></div>`);
      });
      canal.on("broadcast", {event: "fim"}, ({payload: f}) => {
        const eu = f.placar.find(p => p.id === me.id) || {p: meus, pos: "-"};
        try { B.sb.removeChannel(canal); } catch(e) {} canal = null;
        c.fim(f.total || total, {xp: Math.round((eu.p || 0) / 100)});
      });
      canal.subscribe(st => { if (st === "SUBSCRIBED") canal.track({nome: meuNome}); });
    }
  }
});
})();
