/* Canetas em cima do workbook (teacher e aluno): caneta, marca-texto, texto (notinha),
   borracha de traço, laser com rastro, seleção em forma livre (mover / aumentar / diminuir)
   e 10 cores. Cada um tem a sua camada; tudo aparece ao vivo pro outro e fica salvo. */
(function(){
  const PADRAO = ["#2e2a38","#450FB0","#B57BF0","#D6457A","#E5333A","#E58A1F","#F2B705","#1F9D74","#2F6FD6","#ffffff"];
  const ESP = {pen:[0.0016, 0.003, 0.0055], hl:0.02};
  const SW = ["#000000","#2e2a38","#6f6385","#9a90ad","#c9c2d6","#ffffff",
    "#450FB0","#5B21B6","#7A45DA","#B57BF0","#DCC8F8","#F4EEFC",
    "#B3264F","#D6457A","#E5333A","#F07A8C","#E58A1F","#F2B705",
    "#FFE066","#A3D977","#1F9D74","#2AA3B8","#2F6FD6","#5B7FD6",
    "#8B5A2B","#C68B59","#FF6FB5","#FFB3D1","#9AE6B4","#90CDF4"];

  window.Ink = function(cfg){
    const {folhas, adm, id, sb} = cfg;
    const eu = adm ? "t" : "s";
    let ink = cfg.meu || {};               // minha camada: página -> [itens]
    let outro = cfg.outro || {};           // camada do outro (teacher ↔ aluno)
    // Com caneta (S Pen) o dedo só rola e dá zoom. Sem caneta (celular), o dedo desenha.
    let modoCaneta = false, dedoFixo = false; try{ modoCaneta = localStorage.getItem("blooming_tem_caneta") === "1"; dedoFixo = localStorage.getItem("blooming_dedo") === "1"; if(dedoFixo) modoCaneta = false; }catch(e){}
    const vivos = {};                       // traços chegando ao vivo (aluno)
    const lasers = {};                      // página -> [{x,y,t}]
    let tool = "none", cor = 0, esp = 1, alfa = 0.35;
    try{ alfa = +localStorage.getItem("blooming_ink_alfa") || 0.35; }catch(e){}
    let cores = PADRAO.slice();
    try{ const c = JSON.parse(localStorage.getItem("blooming_ink_cores") || "null"); if(Array.isArray(c) && c.length === 10) cores = c; }catch(e){}
    try{ esp = +localStorage.getItem("blooming_ink_esp") || 1; }catch(e){}
    if(Array.isArray(cfg.coresConta) && cfg.coresConta.length === 10) cores = cfg.coresConta.slice();
    else if(adm && cfg.salvaCores) cfg.salvaCores(cores);
    const caixasTxt = {};                    // id -> [x0,y0,x1,y1] das notinhas (pra tocar / apagar / selecionar)   // primeira vez: leva as cores deste aparelho pra conta
    const hist = [], futuro = [];
    const uid = () => Math.random().toString(36).slice(2, 10);
    let atual = null, sel = null, arrasto = null;

    /* ---------- camadas por página ---------- */
    const P = folhas.map((f, n) => {
      const hc = document.createElement("canvas"); hc.className = "ink hl";
      const c = document.createElement("canvas"); c.className = "ink";
      const l = document.createElement("canvas"); l.className = "ink laser";
      const hit = document.createElement("div"); hit.className = "inkhit";
      f.insertBefore(hc, f.querySelector(".ov")); f.insertBefore(c, f.querySelector(".ov")); f.appendChild(l); f.appendChild(hit);
      return {f, c, hc, l, hit, n};
    });
    function ajusta(p){
      const r = p.f.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
      [p.c, p.hc, p.l].forEach(cv => { cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr); });
      desenha(p.n);
    }
    const ro = new ResizeObserver(es => es.forEach(e => { const p = P.find(q => q.f === e.target); if(p) ajusta(p); }));
    P.forEach(p => ro.observe(p.f));

    function traco(ctx, s, W, H){
      if(!s.p || !s.p.length) return;
      ctx.save();
      ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.strokeStyle = s.c; ctx.lineWidth = Math.max(1, s.w * W);
      ctx.globalAlpha = s.t === "hl" ? (s.a || 0.35) : 1;
      ctx.beginPath();
      ctx.moveTo(s.p[0][0] * W, s.p[0][1] * H);
      if(s.p.length === 1) ctx.lineTo(s.p[0][0] * W + 0.1, s.p[0][1] * H);
      for(let k = 1; k < s.p.length - 1; k++){
        const a = s.p[k], b = s.p[k + 1];
        ctx.quadraticCurveTo(a[0] * W, a[1] * H, (a[0] + b[0]) / 2 * W, (a[1] + b[1]) / 2 * H);
      }
      if(s.p.length > 1){ const z = s.p[s.p.length - 1]; ctx.lineTo(z[0] * W, z[1] * H); }
      ctx.stroke(); ctx.restore();
    }
    function linhasTxt(ctx, s, W){
      const fs = s.fs * W; ctx.font = `500 ${fs}px Poppins, sans-serif`;
      const max = W * 0.42, out = [];
      String(s.s || "").split("\n").forEach(par => {
        let l = ""; par.split(" ").forEach(w => { const t = l ? l + " " + w : w; if(ctx.measureText(t).width > max && l){ out.push(l); l = w; } else l = t; }); out.push(l);
      });
      return out;
    }
    function nota(ctx, s, W, H){
      if(s.t !== "txt") return traco(ctx, s, W, H);
      return; // notinhas são caixas na tela (ver "notinhas" abaixo)
      const fs = s.fs * W, pad = fs * 0.45, ls = linhasTxt(ctx, s, W);
      const w = Math.max(...ls.map(l => ctx.measureText(l).width), fs * 2) + pad * 2, h = ls.length * fs * 1.3 + pad * 1.4;
      const x = s.x * W, y = s.y * H;
      ctx.save();
      ctx.fillStyle = "rgba(255,248,196,.96)"; ctx.strokeStyle = "rgba(229,138,31,.55)"; ctx.lineWidth = Math.max(1, W * 0.0012);
      ctx.shadowColor = "rgba(69,15,176,.18)"; ctx.shadowBlur = fs * 0.6; ctx.shadowOffsetY = fs * 0.15;
      ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, fs * 0.3) : ctx.rect(x, y, w, h); ctx.fill(); ctx.shadowColor = "transparent"; ctx.stroke();
      ctx.fillStyle = s.c === "#ffffff" ? "#2e2a38" : s.c; ctx.textBaseline = "top";
      ls.forEach((l, k) => ctx.fillText(l, x + pad, y + pad * 0.8 + k * fs * 1.3));
      ctx.restore();
      caixasTxt[s.id] = [s.x, s.y, s.x + w / W, s.y + h / H];
    }
    function desenha(n){
      const p = P[n]; if(!p) return;
      const ctx0 = p.c.getContext("2d"), hctx = p.hc.getContext("2d"), W = p.c.width, H = p.c.height;
      ctx0.clearRect(0, 0, W, H); hctx.clearRect(0, 0, W, H);
      // marca-texto numa camada própria, misturada por baixo do texto (multiply): não apaga as letras
      const cx = s => s && s.t === "hl" ? hctx : ctx0, ctx = ctx0;
      (outro[n] || []).forEach(s => nota(cx(s), s, W, H));
      const escolhidos = sel && !sel.laco && sel.pg === n ? sel.ids : [];
      (ink[n] || []).forEach(s => {
        if(s.t !== "txt" && escolhidos.includes(s.id)){ const d = window.devicePixelRatio || 1;
          traco(ctx, Object.assign({}, s, {t: "pen", c: "#2f8fd6", w: s.w + 7 * d / W}), W, H);
          traco(ctx, Object.assign({}, s, {t: "pen", c: "#d4eefc", w: s.w + 3 * d / W}), W, H); }
        nota(cx(s), s, W, H);
      });
      Object.values(vivos).forEach(s => { if(s.pg === n) traco(cx(s), s, W, H); });
      if(atual && atual.pg === n) traco(cx(atual), atual, W, H);
      if(sel && sel.pg === n) caixaSel(ctx, W, H);
      notas(n);
    }

    /* ---------- laser com rastro ---------- */
    let rodando = false;
    const VIDA = 900;
    function animaLaser(){
      const agora = performance.now(); let algum = false;
      P.forEach(p => {
        const pts = (lasers[p.n] || []).filter(q => agora - q.t < VIDA); lasers[p.n] = pts;
        const ctx = p.l.getContext("2d"), W = p.l.width, H = p.l.height;
        ctx.clearRect(0, 0, W, H);
        if(!pts.length) return; algum = true;
        // divide em trechos contínuos (se a caneta saiu da tela, não liga os pontos)
        const trechos = []; let t_ = [];
        pts.forEach((q, k) => { if(k && q.t - pts[k - 1].t > 250){ trechos.push(t_); t_ = []; } t_.push(q); }); trechos.push(t_);
        ctx.lineCap = "round"; ctx.lineJoin = "round";
        trechos.forEach(tr => {
          if(tr.length < 2) return;
          // pontos suavizados (Catmull-Rom)
          const sm = [];
          for(let k = 0; k < tr.length - 1; k++){
            const a = tr[Math.max(0, k - 1)], b = tr[k], c = tr[k + 1], d = tr[Math.min(tr.length - 1, k + 2)];
            for(let u = 0; u < 1; u += 0.25){ const u2 = u * u, u3 = u2 * u;
              const f = (A, B, C, D) => 0.5 * ((2 * B) + (-A + C) * u + (2 * A - 5 * B + 4 * C - D) * u2 + (-A + 3 * B - 3 * C + D) * u3);
              sm.push({x: f(a.x, b.x, c.x, d.x), y: f(a.y, b.y, c.y, d.y), t: b.t + (c.t - b.t) * u}); }
          }
          sm.push(tr[tr.length - 1]);
          // brilho por baixo
          ctx.save(); ctx.shadowColor = "rgba(236,150,230,.8)"; ctx.shadowBlur = W * 0.005;
          for(let k = 1; k < sm.length; k++){
            const vida = Math.max(0, 1 - (agora - sm[k].t) / VIDA);
            ctx.strokeStyle = "rgb(230,150,236)"; ctx.lineWidth = Math.max(0.4, W * 0.0024 * vida);
            ctx.beginPath(); ctx.moveTo(sm[k - 1].x * W, sm[k - 1].y * H); ctx.lineTo(sm[k].x * W, sm[k].y * H); ctx.stroke();
          }
          ctx.restore();
          // miolo claro
          for(let k = 1; k < sm.length; k++){
            const vida = Math.max(0, 1 - (agora - sm[k].t) / VIDA);
            ctx.strokeStyle = "rgb(255,240,252)"; ctx.lineWidth = Math.max(0.25, W * 0.0008 * vida);
            ctx.beginPath(); ctx.moveTo(sm[k - 1].x * W, sm[k - 1].y * H); ctx.lineTo(sm[k].x * W, sm[k].y * H); ctx.stroke();
          }
        });
        const u = pts[pts.length - 1];
        if(agora - u.t < 250){
          const g = ctx.createRadialGradient(u.x * W, u.y * H, 0, u.x * W, u.y * H, W * 0.006);
          g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(.35, "rgba(230,150,236,1)"); g.addColorStop(1, "rgba(230,150,236,0)");
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(u.x * W, u.y * H, W * 0.006, 0, Math.PI * 2); ctx.fill();
        }
      });
      if(algum) requestAnimationFrame(animaLaser); else rodando = false;
    }
    function laserPonto(pg, x, y){ (lasers[pg] = lasers[pg] || []).push({x, y, t: performance.now()}); if(!rodando){ rodando = true; requestAnimationFrame(animaLaser); } }

    /* ---------- ao vivo (teacher ↔ aluno) ---------- */
    const ch = sb.channel("ink-" + id, {config: {broadcast: {self: false}}});
    ch.on("broadcast", {event: "laser"}, ({payload}) => { if(payload.de === eu) return; (payload.pts || []).forEach(q => laserPonto(payload.pg, q[0], q[1])); });
    ch.on("broadcast", {event: "vivo"}, ({payload}) => { if(payload.de === eu) return; vivos[payload.id] = payload; desenha(payload.pg); });
    ch.on("broadcast", {event: "fim"}, ({payload}) => {
      if(payload.de === eu) return;
      Object.keys(vivos).forEach(k => { if(vivos[k].de === payload.de) delete vivos[k]; });
      if(payload.ink){ outro = payload.ink; P.forEach(p => desenha(p.n)); }
    });
    ch.on("broadcast", {event: "pagina"}, ({payload}) => { if(!adm && cfg.onPagina) cfg.onPagina(payload.n); });
    ch.subscribe();
    const envia = (event, payload) => { try{ ch.send({type: "broadcast", event, payload: Object.assign({de: eu}, payload)}); }catch(e){} };

    // quando o banco muda (ex.: o outro abriu depois), redesenha a camada dele
    function recebe(row){ if(!row) return; const n_ = adm ? row.ink_aluno : row.ink; if(n_){ outro = n_; P.forEach(p => desenha(p.n)); } }

    /* ---------- salvar ---------- */
    let tSalva = null;
    function salva(){
      clearTimeout(tSalva);
      tSalva = setTimeout(() => { if(cfg.salvar) cfg.salvar(ink); }, 400);
      envia("fim", {ink});
    }
    function marca(){ hist.push(JSON.stringify(ink)); if(hist.length > 60) hist.shift(); futuro.length = 0; }

    /* ---------- desenhar / apagar / laser / selecionar ---------- */
    function pos(p, e){ const r = p.f.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; }
    function bbox(list){ let a = [1e9, 1e9, -1e9, -1e9];
      list.forEach(s => { const pts = s.t === "txt" ? (caixasTxt[s.id] ? [[caixasTxt[s.id][0], caixasTxt[s.id][1]], [caixasTxt[s.id][2], caixasTxt[s.id][3]]] : [[s.x, s.y]]) : s.p;
        pts.forEach(([x, y]) => { a = [Math.min(a[0], x), Math.min(a[1], y), Math.max(a[2], x), Math.max(a[3], y)]; }); }); return a; }
    const PADS = 8; // folga da caixa em px
    function cantos(b, W, H){ const px = PADS / W, py = PADS / H; return [[b[0] - px, b[1] - py], [b[2] + px, b[1] - py], [b[2] + px, b[3] + py], [b[0] - px, b[3] + py]]; }
    function caixaSel(ctx, W, H){
      const d = window.devicePixelRatio || 1;
      if(sel.laco){ // laço fininho pontilhado, igual ao Samsung Notes
        ctx.save(); ctx.setLineDash([2 * d, 4 * d]); ctx.strokeStyle = "#6f6385"; ctx.lineWidth = 1.4 * d;
        ctx.beginPath(); sel.laco.forEach(([x, y], k) => k ? ctx.lineTo(x * W, y * H) : ctx.moveTo(x * W, y * H)); ctx.stroke(); ctx.restore(); return;
      }
      if(!sel.ids.length) return;
      const c = cantos(sel.b, W / d, H / d);
      ctx.save(); ctx.strokeStyle = "#8a8299"; ctx.lineWidth = 1 * d;
      ctx.strokeRect(c[0][0] * W, c[0][1] * H, (c[2][0] - c[0][0]) * W, (c[2][1] - c[0][1]) * H);
      ctx.fillStyle = "#fff";
      c.forEach(([x, y]) => { ctx.beginPath(); ctx.arc(x * W, y * H, 6 * d, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); });
      ctx.restore();
    }
    function apagaPerto(pg, x, y){
      const r = 0.012, antes = (ink[pg] || []).length;
      ink[pg] = (ink[pg] || []).filter(s => s.t === "txt" || !s.p.some(([a, b]) => Math.hypot(a - x, (b - y) * 1.414) < r + s.w / 2));
      if(ink[pg].length !== antes){ desenha(pg); return true; }
      return false;
    }

    // Só a caneta (S Pen) ou o mouse desenham. O dedo continua rolando e dando zoom normalmente,
    // e um toque rápido com o dedo passa pro que está embaixo (letras, campos…).
    const desenhaCom = e => e.pointerType !== "touch" || !modoCaneta;
    function aplicaModo(){ P.forEach(p => p.hit.style.touchAction = modoCaneta ? "pan-x pan-y pinch-zoom" : "none"); }
    aplicaModo();
    // primeira vez que uma caneta encosta: liga o modo caneta neste aparelho
    document.addEventListener("pointerdown", e => { if(e.pointerType === "pen" && !modoCaneta && !dedoFixo){ modoCaneta = true; try{ localStorage.setItem("blooming_tem_caneta", "1"); }catch(_){} aplicaModo(); } }, true);
    // dois dedos (sem caneta): rola a página
    const dedos = new Map();
    let canetaNaTela = false;
    const borrachaSPen = e => e.pointerType === "pen" && ((e.buttons & 2) || (e.buttons & 32) || e.button === 2 || e.button === 5);
    P.forEach(p => {
      const h = p.hit;
      h.addEventListener("contextmenu", e => e.preventDefault());
      h.addEventListener("touchstart", e => { if(canetaNaTela) e.preventDefault(); }, {passive: false});
      h.addEventListener("touchmove", e => { if(canetaNaTela) e.preventDefault(); }, {passive: false});
      // toque rápido com o dedo: repassa o clique
      let dedo = null;
      h.addEventListener("pointerdown", e => { if(e.pointerType === "touch" && modoCaneta) dedo = {x: e.clientX, y: e.clientY, t: performance.now()}; });
      h.addEventListener("pointerup", e => {
        if(e.pointerType !== "touch" || !dedo || !modoCaneta) return;
        const ok = Math.hypot(e.clientX - dedo.x, e.clientY - dedo.y) < 10 && performance.now() - dedo.t < 400; dedo = null;
        if(!ok) return;
        document.body.classList.add("inkpassa");
        const alvo = document.elementFromPoint(e.clientX, e.clientY);
        document.body.classList.remove("inkpassa");
        if(alvo){ if(alvo.matches("input,textarea")) alvo.focus(); alvo.click(); }
      });

      h.addEventListener("pointerdown", e => {
        if(!desenhaCom(e)) return;
        if(e.pointerType === "touch"){ dedos.set(e.pointerId, e.clientY);
          if(dedos.size > 1){ if(atual){ atual = null; hist.pop(); desenha(p.n); } if(sel && sel.laco){ sel = null; desenha(p.n); } arrasto = null; return; } }
        canetaNaTela = true;
        h.setPointerCapture(e.pointerId);
        const [x, y] = pos(p, e);
        if(tool === "txt"){ // toca na notinha pra editar, ou num lugar vazio pra criar
          canetaNaTela = false; novaNota(p, x, y); return;
        }
        if(borrachaSPen(e)){ marca(); arrasto = {apagou: apagaPerto(p.n, x, y), spen: true}; return; }
        if(tool === "pen" || tool === "hl"){
          marca();
          atual = {id: uid(), pg: p.n, t: tool, c: cores[cor], w: tool === "hl" ? ESP.hl : ESP.pen[esp], p: [[+x.toFixed(4), +y.toFixed(4)]]}; if(tool === "hl") atual.a = alfa;
          desenha(p.n);
        } else if(tool === "eraser"){ marca(); arrasto = {apagou: apagaPerto(p.n, x, y)}; }
        else if(tool === "laser"){ laserPonto(p.n, x, y); envia("laser", {pg: p.n, pts: [[x, y]]}); }
        else if(tool === "select"){
          if(sel && sel.pg === p.n && sel.ids.length){
            const b = sel.b, W = p.c.width / (window.devicePixelRatio || 1), H = p.c.height / (window.devicePixelRatio || 1);
            const c = cantos(b, W, H), k = c.findIndex(([cx, cy]) => Math.hypot((x - cx) * W, (y - cy) * H) < 26);
            if(k >= 0){ const an = c[(k + 2) % 4]; marca(); escondeMenu();
              arrasto = {modo: "esc", an, d0: Math.max(8, Math.hypot((x - an[0]) * W, (y - an[1]) * H)), W, H, orig: JSON.parse(JSON.stringify(ink[p.n])), b: b.slice()}; return; }
            if(x > b[0] - 0.01 && x < b[2] + 0.01 && y > b[1] - 0.01 && y < b[3] + 0.01){ marca(); escondeMenu(); arrasto = {modo: "mov", x0: x, y0: y, orig: JSON.parse(JSON.stringify(ink[p.n])), b: b.slice()}; return; }
          }
          escondeMenu(); sel = {pg: p.n, ids: [], laco: [[x, y]]}; P.forEach(q => desenha(q.n));
        }
      });
      h.addEventListener("pointermove", e => {
        if(e.pointerType === "touch" && dedos.size > 1 && dedos.has(e.pointerId)){ const y0 = dedos.get(e.pointerId); window.scrollBy(0, (y0 - e.clientY)); dedos.set(e.pointerId, e.clientY); return; }
        if(!desenhaCom(e) || !canetaNaTela) return;
        const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
        const [x, y] = pos(p, e);
        // apertou o botão da S Pen no meio do traço: vira borracha
        if(borrachaSPen(e) && !(arrasto && arrasto.spen)){
          if(atual){ atual = null; hist.pop(); desenha(p.n); }
          marca(); arrasto = {apagou: false, spen: true};
        }
        if(atual){
          evs.forEach(ev => { const q = pos(p, ev); const u = atual.p[atual.p.length - 1]; if(Math.hypot(q[0] - u[0], q[1] - u[1]) > 0.0008) atual.p.push([+q[0].toFixed(4), +q[1].toFixed(4)]); });
          desenha(p.n);
          const agora = performance.now(); if(!atual.env || agora - atual.env > 60){ atual.env = agora; envia("vivo", atual); }
        } else if(arrasto && (arrasto.spen || tool === "eraser") && !arrasto.modo){ evs.forEach(ev => { const q = pos(p, ev); if(apagaPerto(p.n, q[0], q[1])) arrasto.apagou = true; }); }
        else if(tool === "laser"){
          const pts = evs.map(ev => pos(p, ev)); pts.forEach(q => laserPonto(p.n, q[0], q[1]));
          envia("laser", {pg: p.n, pts: pts.map(q => [+q[0].toFixed(4), +q[1].toFixed(4)])});
        }
        else if(tool === "select" && sel && sel.laco){ evs.forEach(ev => sel.laco.push(pos(p, ev))); desenha(p.n); }
        else if(tool === "select" && arrasto && arrasto.modo){
          const lista = ink[p.n], esc = arrasto.modo === "esc";
          const dx = esc ? 0 : x - arrasto.x0, dy = esc ? 0 : y - arrasto.y0;
          const an = arrasto.an, f = esc ? Math.max(0.15, Math.hypot((x - an[0]) * arrasto.W, (y - an[1]) * arrasto.H) / arrasto.d0) : 1;
          const T = (a, c) => esc ? [+(an[0] + (a - an[0]) * f).toFixed(4), +(an[1] + (c - an[1]) * f).toFixed(4)] : [+(a + dx).toFixed(4), +(c + dy).toFixed(4)];
          lista.forEach((s, k) => {
            if(!sel.ids.includes(s.id)) return;
            const o = arrasto.orig.find(q => q.id === s.id); if(!o) return;
            if(s.t === "txt"){ [s.x, s.y] = T(o.x, o.y); if(esc){ s.fs = o.fs * f; if(o.w) s.w = o.w * f; if(o.h) s.h = o.h * f; } return; }
            s.p = o.p.map(([a, c]) => T(a, c)); if(esc) s.w = o.w * f;
          });
          sel.b = bbox(lista.filter(s => sel.ids.includes(s.id))); desenha(p.n);
        }
      });
      const fim = e => {
        dedos.delete(e.pointerId);
        if(!desenhaCom(e)) return;
        canetaNaTela = false;
        if(atual){ const s_ = {id: atual.id, t: atual.t, c: atual.c, w: atual.w, p: atual.p}; if(atual.a) s_.a = atual.a; (ink[p.n] = ink[p.n] || []).push(s_); atual = null; desenha(p.n); salva(); }
        else if(arrasto && (arrasto.spen || tool === "eraser") && !arrasto.modo){ if(arrasto.apagou) salva(); else hist.pop(); arrasto = null; }
        else if(tool === "select" && sel && sel.laco){
          const L = sel.laco; sel.laco = null;
          const dentro = (x, y) => { let d = false; for(let i = 0, j = L.length - 1; i < L.length; j = i++){ const [xi, yi] = L[i], [xj, yj] = L[j];
            if((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / ((yj - yi) || 1e-9) + xi) d = !d; } return d; };
          sel.ids = L.length > 2 ? (ink[p.n] || []).filter(s => s.t === "txt" ? (caixasTxt[s.id] && dentro((caixasTxt[s.id][0] + caixasTxt[s.id][2]) / 2, (caixasTxt[s.id][1] + caixasTxt[s.id][3]) / 2)) : s.p.some(([a, c]) => dentro(a, c))).map(s => s.id) : [];
          sel.b = bbox((ink[p.n] || []).filter(s => sel.ids.includes(s.id)));
          if(!sel.ids.length) sel = null;
          desenha(p.n); mostraMenu();
        } else if(tool === "select" && arrasto && arrasto.modo){ arrasto = null; salva(); mostraMenu(); }
      };
      h.addEventListener("pointerup", fim); h.addEventListener("pointercancel", fim);
    });

    /* ---------- notinhas: caixa branca (escreve, arrasta, redimensiona) ⇄ botãozinho de bloco de notas ---------- */
    const camNotas = P.map(p => { const d = document.createElement("div"); d.className = "inknotas"; p.f.appendChild(d); return d; });
    const abertasOutro = new Set();          // notinhas do outro que eu abri (só na minha tela)
    let emUso = null;                        // elemento sendo arrastado/redimensionado
    const IC = {
      bloco:'<path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M9 8h6M9 12h6M9 16h4"/>',
      ok:'<path d="M5 12.5l4.5 4.5L19 7"/>',
      lixo:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
      grip:'<circle cx="9" cy="7" r="1"/><circle cx="15" cy="7" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="17" r="1"/><circle cx="15" cy="17" r="1"/>'
    };
    const ic = (d, w) => `<svg viewBox="0 0 24 24" width="${w || 18}" height="${w || 18}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
    const acha = (n, id, meu) => ((meu ? ink : outro)[n] || []).find(q => q.id === id);
    const NCORES = [["yellow","#FFF3A6"],["pink","#FFD1E3"],["mint","#C9F2DC"],["lilac","#E6D9FB"],["blue","#CFE6FF"],["peach","#FFDDB8"],["white","#FFFFFF"]];
    const NEST = [["plain","Plain"],["lined","Lined"],["grid","Grid"],["tape","Tape"]];
    let ultNota = {cor: "lilac", est: "plain"};
    try{ ultNota = Object.assign(ultNota, JSON.parse(localStorage.getItem("blooming_nota2") || "{}")); }catch(e){}
    const prep = s => { if(!s.w) s.w = 0.34; if(!s.h) s.h = 0.13; return s; };
    let tTexto = null;
    function novaNota(p, x, y){
      const s = {id: uid(), t: "txt", x: +Math.min(x, 0.64).toFixed(4), y: +Math.min(y, 0.85).toFixed(4), w: 0.34, h: 0.13, s: "", c: cores[cor], fs: 0.022, ab: true, nc: ultNota.cor, ne: ultNota.est};
      marca(); (ink[p.n] = ink[p.n] || []).push(s); desenha(p.n); salva();
      setTimeout(() => { const el = camNotas[p.n].querySelector(`[data-k="m${s.id}"] textarea`); if(el) el.focus(); }, 30);
    }
    // arrasta com o dedo, caneta ou mouse; devolve se mexeu
    function arrastaCom(el, p, e, onMove, onFim){
      e.preventDefault(); e.stopPropagation();
      const r = p.f.getBoundingClientRect(), x0 = e.clientX, y0 = e.clientY; let mexeu = false;
      el.setPointerCapture(e.pointerId); emUso = el;
      const mv = ev => { const dx = (ev.clientX - x0) / r.width, dy = (ev.clientY - y0) / r.height;
        if(!mexeu && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 6) return; mexeu = true; onMove(dx, dy); };
      const up = () => { el.removeEventListener("pointermove", mv); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); emUso = null; onFim(mexeu); };
      el.addEventListener("pointermove", mv); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    }
    const lim = (v, a, b) => Math.max(a, Math.min(b, v));
    function posiciona(el, s, aberta, W){
      el.dataset.nc = s.nc || "white"; el.dataset.ne = s.ne || "plain";
      el.style.left = (s.x * 100) + "%"; el.style.top = (s.y * 100) + "%";
      if(aberta){ el.style.width = (s.w * 100) + "%"; el.style.height = (s.h * 100) + "%";
        const ta = el.querySelector("textarea"); ta.style.fontSize = Math.max(13, s.fs * W) + "px"; ta.style.color = s.c === "#ffffff" ? "#2e2a38" : s.c;
        caixasTxt[s.id] = [s.x, s.y, s.x + s.w, s.y + s.h]; }
      else caixasTxt[s.id] = [s.x, s.y, s.x + 0.06, s.y + 0.04];
    }
    function criaNota(n, s, meu, aberta, key){
      const p = P[n], el = document.createElement("div");
      el.dataset.k = key; el.dataset.ab = String(aberta);
      const dono = meu ? eu : (eu === "t" ? "s" : "t");
      const fecha = () => {
        if(!meu){ abertasOutro.delete(s.id); return notas(n); }
        const q = acha(n, s.id, true); if(!q) return;
        marca(); const lista = ink[n];
        if(!String(q.s || "").trim()) lista.splice(lista.indexOf(q), 1); else q.ab = false;
        desenha(n); salva();
      };
      if(!aberta){
        el.className = "inotab de-" + dono; el.title = "Note"; el.innerHTML = ic(IC.bloco, 20);
        el.addEventListener("pointerdown", e => {
          const q = acha(n, s.id, meu); if(!q) return; const o = {x: q.x, y: q.y}; let marcou = false;
          arrastaCom(el, p, e, (dx, dy) => { if(!meu) return; if(!marcou){ marca(); marcou = true; }
              q.x = +lim(o.x + dx, 0, 0.95).toFixed(4); q.y = +lim(o.y + dy, 0, 0.96).toFixed(4); posiciona(el, q, false); },
            mexeu => { if(mexeu){ if(meu) salva(); return; }
              if(meu){ marca(); q.ab = true; q.x = +Math.max(0, Math.min(q.x, 1 - q.w)).toFixed(4); q.y = +Math.max(0, Math.min(q.y, 1 - q.h)).toFixed(4); desenha(n); salva(); setTimeout(() => { const t = camNotas[n].querySelector(`[data-k="m${s.id}"] textarea`); if(t) t.focus(); }, 30); }
              else { abertasOutro.add(s.id); notas(n); } });
        });
        return el;
      }
      el.className = "inota de-" + dono;
      el.innerHTML = `<div class="topo">${ic(IC.grip, 16)}<span>${meu ? "My note" : (dono === "t" ? "Teacher's note" : "Student's note")}</span>
        ${meu ? `<button class="pal" title="Color and style">${ic('<circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="10" r="1.3" fill="currentColor"/><circle cx="12" cy="7.5" r="1.3" fill="currentColor"/><circle cx="15.5" cy="10" r="1.3" fill="currentColor"/><path d="M12 21a2 2 0 0 1 0-4h2"/>', 17)}</button>` : ""}
        ${meu ? `<button class="del" title="Delete">${ic(IC.lixo, 16)}</button>` : ""}<button class="ok" title="Done">${ic(IC.ok, 18)}</button></div>
        ${meu ? `<div class="estilos" hidden><div class="ncs">${NCORES.map(([k, c]) => `<button data-nc="${k}" style="background:${c}" title="${k}"></button>`).join("")}</div><div class="nes">${NEST.map(([k, t]) => `<button data-ne="${k}">${t}</button>`).join("")}</div></div>` : ""}<textarea placeholder="Type your note…" ${meu ? "" : "readonly"}></textarea>${meu ? '<span class="rs" title="Resize"></span>' : ""}`;
      const ta = el.querySelector("textarea"); ta.value = s.s || "";
      el.querySelector(".ok").addEventListener("click", e => { e.stopPropagation(); fecha(); });
      if(!meu) return el;
      el.querySelector(".del").addEventListener("click", e => { e.stopPropagation(); const q = acha(n, s.id, true); if(!q) return; marca(); ink[n].splice(ink[n].indexOf(q), 1); desenha(n); salva(); });
      const est = el.querySelector(".estilos");
      const marcaEst = () => { const q = acha(n, s.id, true) || s; est.querySelectorAll("[data-nc]").forEach(b => b.classList.toggle("on", b.dataset.nc === (q.nc || "white"))); est.querySelectorAll("[data-ne]").forEach(b => b.classList.toggle("on", b.dataset.ne === (q.ne || "plain"))); };
      el.querySelector(".pal").addEventListener("click", e => { e.stopPropagation(); est.hidden = !est.hidden; marcaEst(); });
      est.addEventListener("click", e => {
        const b = e.target.closest("button"); if(!b) return; e.stopPropagation();
        const q = acha(n, s.id, true); if(!q) return; marca();
        if(b.dataset.nc) q.nc = ultNota.cor = b.dataset.nc;
        if(b.dataset.ne) q.ne = ultNota.est = b.dataset.ne;
        try{ localStorage.setItem("blooming_nota2", JSON.stringify(ultNota)); }catch(_){}
        posiciona(el, q, true, p.f.clientWidth); marcaEst(); salva();
      });
      let marcouTexto = false;
      ta.addEventListener("focus", () => { marcouTexto = false; });
      ta.addEventListener("input", () => { const q = acha(n, s.id, true); if(!q) return; if(!marcouTexto){ marca(); marcouTexto = true; }
        q.s = ta.value; clearTimeout(tTexto); tTexto = setTimeout(salva, 350); });
      el.querySelector(".topo").addEventListener("pointerdown", e => {
        if(e.target.closest("button")) return;
        const q = acha(n, s.id, true); if(!q) return; const o = {x: q.x, y: q.y}; let marcou = false;
        arrastaCom(el, p, e, (dx, dy) => { if(!marcou){ marca(); marcou = true; }
          q.x = +lim(o.x + dx, 0, 1 - Math.min(q.w, 0.2)).toFixed(4); q.y = +lim(o.y + dy, 0, 0.97).toFixed(4); posiciona(el, q, true, p.f.clientWidth); },
          mexeu => { if(mexeu) salva(); });
      });
      el.querySelector(".rs").addEventListener("pointerdown", e => {
        const q = acha(n, s.id, true); if(!q) return; const o = {w: q.w, h: q.h}; let marcou = false;
        arrastaCom(el, p, e, (dx, dy) => { if(!marcou){ marca(); marcou = true; }
          q.w = +lim(o.w + dx, 0.14, 1 - q.x).toFixed(4); q.h = +lim(o.h + dy, 0.05, 1 - q.y).toFixed(4); posiciona(el, q, true, p.f.clientWidth); },
          mexeu => { if(mexeu) salva(); });
      });
      return el;
    }
    function notas(n){
      const L = camNotas[n]; if(!L) return;
      const W = P[n].f.clientWidth, vistos = new Set();
      const itens = [...(outro[n] || []).filter(s => s.t === "txt").map(s => [s, false]), ...(ink[n] || []).filter(s => s.t === "txt").map(s => [s, true])];
      itens.forEach(([s, meu]) => {
        prep(s); const key = (meu ? "m" : "o") + s.id; vistos.add(key);
        const aberta = meu ? !!s.ab : abertasOutro.has(s.id);
        let el = L.querySelector(`[data-k="${key}"]`);
        if(el && el.dataset.ab !== String(aberta)){ el.remove(); el = null; }
        if(!el){ el = criaNota(n, s, meu, aberta, key); L.appendChild(el); }
        if(el !== emUso) posiciona(el, s, aberta, W);
        const ta = aberta && el.querySelector("textarea");
        if(ta && document.activeElement !== ta && ta.value !== (s.s || "")) ta.value = s.s || "";
      });
      L.querySelectorAll("[data-k]").forEach(el => { if(!vistos.has(el.dataset.k)) el.remove(); });
    }

    /* ---------- menuzinho da seleção (como no Samsung Notes) ---------- */
    let menu = null, clip = null;
    function escondeMenu(){ if(menu){ menu.remove(); menu = null; } }
    function mostraMenu(){
      escondeMenu();
      if(!(tool === "select" && sel && !sel.laco && sel.ids.length)) return;
      const p = P[sel.pg], b = sel.b, W = p.f.clientWidth, H = p.f.clientHeight;
      menu = document.createElement("div"); menu.className = "inksel";
      menu.innerHTML = `<button data-m="cut">Cut</button><button data-m="copy">Copy</button>${clip ? '<button data-m="paste">Paste</button>' : ""}<button data-m="dup">Duplicate</button><button data-m="cor"><i style="background:${cores[cor]}"></i>Color</button><button data-m="del">Delete</button><button data-m="ok">Done</button>`;
      p.f.appendChild(menu);
      const top = b[1] * H - PADS - menu.offsetHeight - 10;
      menu.style.top = (top < 4 ? b[3] * H + PADS + 10 : top) + "px";
      menu.style.left = Math.max(4, Math.min(W - menu.offsetWidth - 4, b[0] * W - PADS)) + "px";
      menu.addEventListener("pointerdown", e => e.stopPropagation());
      menu.addEventListener("click", e => {
        const bt = e.target.closest("button"); if(!bt) return; const m = bt.dataset.m, pg = sel.pg, lista = ink[pg] = ink[pg] || [];
        const escolhidos = lista.filter(q => sel.ids.includes(q.id));
        const copia = (desloca) => escolhidos.map(q => { const c = JSON.parse(JSON.stringify(q)); c.id = uid();
          if(c.t === "txt"){ c.x += desloca; c.y += desloca; } else c.p = c.p.map(([a, b_]) => [+(a + desloca).toFixed(4), +(b_ + desloca).toFixed(4)]); return c; });
        if(m === "copy"){ clip = JSON.parse(JSON.stringify(escolhidos)); mostraMenu(); return; }
        if(m === "ok"){ sel = null; escondeMenu(); desenha(pg); return; }
        marca();
        if(m === "cut" || m === "del"){ if(m === "cut") clip = JSON.parse(JSON.stringify(escolhidos)); ink[pg] = lista.filter(q => !sel.ids.includes(q.id)); sel = null; escondeMenu(); }
        if(m === "dup"){ const n_ = copia(0.025); lista.push(...n_); sel.ids = n_.map(q => q.id); sel.b = bbox(n_); }
        if(m === "paste" && clip){ const n_ = clip.map(q => { const c = JSON.parse(JSON.stringify(q)); c.id = uid();
            if(c.t === "txt"){ c.x += 0.03; c.y += 0.03; } else c.p = c.p.map(([a, b_]) => [+(a + 0.03).toFixed(4), +(b_ + 0.03).toFixed(4)]); return c; });
          lista.push(...n_); sel.ids = n_.map(q => q.id); sel.b = bbox(n_); }
        if(m === "cor") escolhidos.forEach(q => { q.c = cores[cor]; });
        desenha(pg); salva(); if(sel) mostraMenu();
      });
    }

    /* ---------- barra de ferramentas ---------- */
    const I = {
      none:'<path d="M5 3l14 8-6 1.5L10 19z"/>',
      pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',
      hl:'<path d="M9 15l-4 4h6l1-1"/><path d="M8 14l7-9 5 4-8 8z"/>',
      eraser:'<path d="M7 20h12"/><path d="M5 14l8-8 6 6-6 6H9z"/>',
      laser:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
      txt:'<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',
      select:'<path d="M12 20s-7-4.4-7-9.5A4 4 0 0 1 12 8a4 4 0 0 1 7 2.5C19 15.6 12 20 12 20z" stroke-dasharray="2.6 2.6"/>',
      undo:'<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
      redo:'<path d="M15 14l5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/>',
      dedo:'<path d="M9 11V5a1.5 1.5 0 0 1 3 0v5"/><path d="M12 10V4a1.5 1.5 0 0 1 3 0v6"/><path d="M15 10V6a1.5 1.5 0 0 1 3 0v8a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-2.7L3.5 13.6a1.6 1.6 0 0 1 2.6-1.8L9 15"/>',
      trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'
    };
    const svg = d => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
    const bar = document.createElement("div"); bar.className = "inkbar";
    bar.innerHTML = `<div class="linha1">
      ${[["none","Normal"],["pen","Pen"],["hl","Highlighter"],["txt","Text note"],["eraser","Eraser"],["laser","Laser"],["select","Select"]].map(([k, n]) => `<button data-tool="${k}" title="${n}">${svg(I[k])}</button>`).join("")}
      <span class="sep"></span><button data-a="dedo" title="Draw with finger">${svg(I.dedo)}</button><button data-a="undo" title="Undo">${svg(I.undo)}</button><button data-a="redo" title="Redo">${svg(I.redo)}</button></div>
      <div class="linha2"><span class="esps">${[0, 1, 2].map(k => `<button data-esp="${k}" title="Thickness"><i style="width:${[5, 9, 14][k]}px;height:${[5, 9, 14][k]}px"></i></button>`).join("")}</span>
      <span class="cores">${cores.map((c, k) => `<button data-cor="${k}" style="--c:${c}"></button>`).join("")}</span>
      <label class="alfa" title="Highlighter transparency"><span>Opacity</span><input type="range" min="10" max="80" step="5"><b></b></label>
      <button class="edit" data-a="pick" title="Choose this color">Edit color</button></div>
`;
    document.body.appendChild(bar);
    // celular: a barra fica sempre na parte visível da tela, acima da barra do navegador (Safari / navegador de app)
    (function(){ const vv = window.visualViewport; if(!vv) return;
      const ajusta = () => { const escondido = Math.max(0, window.innerHeight - (vv.offsetTop + vv.height));
        bar.style.bottom = `calc(${escondido + 8}px + env(safe-area-inset-bottom, 0px))`;
        if(painelAberto()) painelAberto().style.bottom = (escondido + 130) + "px"; };
      const painelAberto = () => document.querySelector(".inkpainel");
      vv.addEventListener("resize", ajusta); vv.addEventListener("scroll", ajusta); window.addEventListener("scroll", ajusta, {passive: true}); ajusta(); })();

    bar.querySelector(".alfa input").addEventListener("input", e => { alfa = +e.target.value / 100; try{ localStorage.setItem("blooming_ink_alfa", alfa); }catch(_){} atualiza(); });
    bar.insertAdjacentHTML("beforeend", '<span class="ver">pens v13</span>');
    function barraSel(){ if(!(tool === "select" && sel && sel.ids.length)) escondeMenu(); }
    function atualiza(){
      bar.querySelectorAll("[data-tool]").forEach(b => b.classList.toggle("on", b.dataset.tool === tool));
      bar.querySelector(".linha2").hidden = !(tool === "pen" || tool === "hl" || tool === "txt");
      bar.querySelector(".esps").hidden = tool !== "pen";
      bar.querySelector(".alfa").hidden = tool !== "hl";
      bar.querySelector(".alfa input").value = Math.round(alfa * 100); bar.querySelector(".alfa b").textContent = Math.round(alfa * 100) + "%";
      bar.querySelectorAll("[data-esp]").forEach(b => b.classList.toggle("on", +b.dataset.esp === esp));
      bar.querySelectorAll("[data-cor]").forEach(b => { b.classList.toggle("on", +b.dataset.cor === cor); b.style.setProperty("--c", cores[+b.dataset.cor]); });
      bar.querySelector('[data-a="dedo"]').classList.toggle("on", !modoCaneta);
      document.body.classList.toggle("inkativo", tool !== "none");
      P.forEach(p => p.hit.style.cursor = tool === "eraser" ? "cell" : tool === "select" ? "crosshair" : tool === "laser" ? "none" : "crosshair");
      barraSel();
    }
    bar.addEventListener("click", e => {
      const b = e.target.closest("button"); if(!b) return;
      if(b.dataset.tool){ tool = b.dataset.tool; if(tool !== "select" && sel){ const pg = sel.pg; sel = null; desenha(pg); } fechaPainel(); }
      if(b.dataset.esp){ esp = +b.dataset.esp; try{ localStorage.setItem("blooming_ink_esp", esp); }catch(e_){} }
      if(b.dataset.cor){ if(+b.dataset.cor === cor && !painel) abrePainel(); cor = +b.dataset.cor; if(painel) mostraPainel(); }
      if(b.dataset.a === "dedo"){ modoCaneta = !modoCaneta; dedoFixo = !modoCaneta; try{ localStorage.setItem("blooming_tem_caneta", modoCaneta ? "1" : "0"); localStorage.setItem("blooming_dedo", dedoFixo ? "1" : "0"); }catch(_){} aplicaModo(); }
      if(b.dataset.a === "pick") painel ? fechaPainel() : abrePainel();
      if(b.dataset.a === "undo" && hist.length){ futuro.push(JSON.stringify(ink)); ink = JSON.parse(hist.pop()); sel = null; P.forEach(p => desenha(p.n)); salva(); }
      if(b.dataset.a === "redo" && futuro.length){ hist.push(JSON.stringify(ink)); ink = JSON.parse(futuro.pop()); sel = null; P.forEach(p => desenha(p.n)); salva(); }
      if(b.dataset.a === "del" && sel){ marca(); ink[sel.pg] = (ink[sel.pg] || []).filter(s => !sel.ids.includes(s.id)); const pg = sel.pg; sel = null; desenha(pg); salva(); }
      if(b.dataset.a === "unsel" && sel){ const pg = sel.pg; sel = null; desenha(pg); }
      atualiza();
    });

    /* ---------- escolher a cor: espectro + quadradinhos ---------- */
    let painel = null;
    function hsv2hex(h, s, v){ const f = n => { const k = (n + h / 60) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); };
      return "#" + [f(5), f(3), f(1)].map(x => Math.round(x * 255).toString(16).padStart(2, "0")).join(""); }
    function hex2hsv(hex){ const n = parseInt(hex.slice(1), 16), r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255;
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; let h = 0;
      if(d){ h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; if(h < 0) h += 360; }
      return [h, mx ? d / mx : 0, mx]; }
    let hsv = [0, 0, 0];
    function abrePainel(){
      painel = document.createElement("div"); painel.className = "inkpainel";
      painel.innerHTML = `<div class="tit">Color ${cor + 1} of 10</div>
        <canvas class="sv" width="260" height="150"></canvas><canvas class="hue" width="260" height="16"></canvas>
        <div class="hexl"><span class="amostra"></span><input class="hex" maxlength="7"></div>
        <div class="sws">${SW.map(c => `<button data-sw="${c}" style="background:${c}"></button>`).join("")}</div>`;
      document.body.appendChild(painel);
      const sv = painel.querySelector(".sv"), hue = painel.querySelector(".hue"), hx = painel.querySelector(".hex");
      let tCor = null;
      const aplica = hex => { cores[cor] = hex; try{ localStorage.setItem("blooming_ink_cores", JSON.stringify(cores)); }catch(e){} atualiza(); mostraPainel();
        clearTimeout(tCor); tCor = setTimeout(() => cfg.salvaCores && cfg.salvaCores(cores), 600); };
      const arr = (cv, fn) => { const go = e => { const r = cv.getBoundingClientRect(); fn(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))); };
        cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); go(e); cv.onpointermove = go; }; cv.onpointerup = () => cv.onpointermove = null; };
      arr(sv, (x, y) => { hsv = [hsv[0], x, 1 - y]; aplica(hsv2hex(...hsv)); });
      arr(hue, x => { hsv = [x * 359, hsv[1] || 1, hsv[2] || 1]; aplica(hsv2hex(...hsv)); });
      hx.onchange = () => { const v = hx.value.trim(); if(/^#?[0-9a-f]{6}$/i.test(v)){ const h = v[0] === "#" ? v : "#" + v; hsv = hex2hsv(h); aplica(h.toLowerCase()); } };
      painel.querySelectorAll("[data-sw]").forEach(b => b.onclick = () => { hsv = hex2hsv(b.dataset.sw); aplica(b.dataset.sw); });
      hsv = hex2hsv(cores[cor]); mostraPainel();
    }
    function mostraPainel(){
      if(!painel) return;
      painel.querySelector(".tit").textContent = `Color ${cor + 1} of 10`;
      const sv = painel.querySelector(".sv"), c = sv.getContext("2d"), W = sv.width, H = sv.height;
      c.fillStyle = hsv2hex(hsv[0], 1, 1); c.fillRect(0, 0, W, H);
      let g = c.createLinearGradient(0, 0, W, 0); g.addColorStop(0, "#fff"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, W, H);
      g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "#000"); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.strokeStyle = hsv[2] > .5 ? "#000" : "#fff"; c.lineWidth = 2; c.beginPath(); c.arc(hsv[1] * W, (1 - hsv[2]) * H, 7, 0, Math.PI * 2); c.stroke();
      const hu = painel.querySelector(".hue"), h2 = hu.getContext("2d"); const gg = h2.createLinearGradient(0, 0, hu.width, 0);
      [0, 60, 120, 180, 240, 300, 360].forEach(a => gg.addColorStop(a / 360, `hsl(${a},100%,50%)`)); h2.fillStyle = gg; h2.fillRect(0, 0, hu.width, hu.height);
      h2.fillStyle = "#fff"; h2.strokeStyle = "#2e2a38"; h2.lineWidth = 2; const hxp = hsv[0] / 359 * hu.width; h2.strokeRect(hxp - 3, 1, 6, hu.height - 2);
      painel.querySelector(".amostra").style.background = cores[cor];
      const inp = painel.querySelector(".hex"); if(document.activeElement !== inp) inp.value = cores[cor];
    }
    function fechaPainel(){ if(painel){ painel.remove(); painel = null; } }

    atualiza();
    return {recebe, envia};
  };
})();
