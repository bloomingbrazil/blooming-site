/* Blooming · ligação com o Supabase e ajudantes comuns das páginas do app.
   A chave abaixo é a chave PÚBLICA (publishable). Ela pode ficar no site:
   quem protege os dados são as regras de acesso (RLS) do banco. */
(function(){
  const URL_SB = "https://ubsrqbxfftdconklgfve.supabase.co";
  const KEY_SB = "sb_publishable_v9yuZiW4Vf0xFC3G5WDmHA_igk074T6";
  const ZAP = "5585984810351";

  const sb = window.supabase ? window.supabase.createClient(URL_SB, KEY_SB, {
    auth:{persistSession:true, autoRefreshToken:true, detectSessionInUrl:true}
  }) : null;

  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

  async function session(){
    if(!sb) return null;
    const { data } = await sb.auth.getSession();
    return data.session || null;
  }
  async function profile(){
    const s = await session(); if(!s) return null;
    const { data, error } = await sb.from("profiles").select("*").eq("id", s.user.id).maybeSingle();
    if(error) { console.warn(error); return null; }
    return data;
  }

  /* Em que situação a conta está: decide o que a pessoa pode ver */
  function access(p){
    if(!p) return {kind:"anon"};
    if(p.role === "admin" || p.role === "teacher") return {kind:"admin", full:true};
    if(p.status === "blocked") return {kind:"blocked", full:false};
    if(p.status === "active") return {kind:"student", full:true};
    const end = p.trial_ends_at ? new Date(p.trial_ends_at) : null;
    const ms = end ? end - new Date() : -1;
    const days = Math.max(0, Math.ceil(ms / 86400000));
    if(ms > 0) return {kind: p.status === "pending_approval" ? "pending" : "trial", full:true, days};
    return {kind: p.status === "pending_approval" ? "pending_expired" : "expired", full:false, days:0};
  }

  function zap(text){
    return "https://wa.me/" + ZAP + "?text=" + encodeURIComponent(text || "Oi! Vim pelo site da Blooming e quero saber mais sobre as aulas de inglês");
  }

  /* Cabeçalho roxo com a logo original e os botões de conta */
  async function header(opts){
    opts = opts || {};
    const h = document.createElement("header");
    h.className = "topo";
    h.innerHTML = `<div class="in"><a href="index.html" aria-label="Blooming, início"><img src="assets/logo-branca.png" alt="Blooming"></a><nav id="topnav"></nav></div>`;
    document.body.prepend(h);
    const nav = h.querySelector("#topnav");
    const s = await session();
    if(s){
      const p = await profile();
      const isAdm = p && (p.role === "admin" || p.role === "teacher");
      nav.innerHTML = (isAdm && opts.here !== "painel" ? `<a class="sem" href="painel.html">Dashboard</a>` : "")
        + (opts.here !== "area" ? `<a href="area.html">My area</a>` : "")
        + `<button class="sem" id="sair">Log out</button>`;
      nav.querySelector("#sair").onclick = async () => { await sb.auth.signOut(); location.href = "index.html"; };
    } else {
      nav.innerHTML = opts.here === "entrar" ? "" : `<a href="entrar.html">Entrar</a>`;
    }
  }

  /* Exige login: se não tiver, manda pra tela de entrar e volta depois */
  async function requireLogin(){
    const s = await session();
    if(!s){ location.href = "entrar.html?volta=" + encodeURIComponent(location.pathname.split("/").pop() + location.search); return null; }
    return s;
  }

  /* ===== Registro de uso =====
     Cada parte aberta vira uma "visita". Enquanto a tela está aberta e a pessoa
     mexeu nela nos últimos 2 minutos, os segundos vão sendo somados (salva a cada 15 s).
     Uso: B.track("jogos", "Memory: daily routine") ao abrir um jogo, lição, vídeo… */
  const PAGE_AREA = { "area.html":"Minha área", "teste.html":"Teste de nível", "conhecer.html":"Getting to know you", "speaking.html":"Speaking test", "index.html":"Página inicial", "":"Página inicial", "privacidade.html":"Privacidade" };
  let cur = null, lastInput = Date.now(), tick = null;
  ["pointerdown","keydown","scroll","touchstart","mousemove"].forEach(ev => addEventListener(ev, () => { lastInput = Date.now(); }, {passive:true}));

  async function flush(){
    if(!cur || !cur.uid) return;
    const now = Date.now();
    const active = document.visibilityState === "visible" && now - lastInput < 120000;
    if(active) cur.secs += Math.round((now - cur.mark) / 1000);
    cur.mark = now;
    if(cur.secs === cur.saved && !cur.dirty) return;
    cur.saved = cur.secs; cur.dirty = false;
    try{
      if(!cur.created){
        const { error } = await sb.from("activity_sessions").insert({ id:cur.id, profile_id:cur.uid, area:cur.area, item:cur.item, seconds:Math.min(cur.secs, 86400), meta:cur.meta });
        if(!error) cur.created = true;
      } else {
        await sb.from("activity_sessions").update({ seconds:Math.min(cur.secs, 86400), last_seen_at:new Date().toISOString() }).eq("id", cur.id);
      }
    }catch(e){}
  }

  async function track(area, item, meta){
    if(!sb) return;
    await flush();
    const s = await session(); if(!s) return;
    const p = await profile(); if(p && (p.role === "admin" || p.role === "teacher")) return; // equipe não entra nas estatísticas
    cur = { id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random()), uid:s.user.id, area:String(area).slice(0,60), item:item ? String(item).slice(0,120) : null, meta:meta || {}, secs:0, saved:-1, mark:Date.now(), created:false, dirty:true };
    flush();
    if(!tick) tick = setInterval(flush, 15000);
  }
  document.addEventListener("visibilitychange", () => { if(cur){ if(document.visibilityState === "hidden") flush(); else { cur.mark = Date.now(); lastInput = Date.now(); } } });
  addEventListener("pagehide", flush);

  /* Mostra as respostas do Speaking Test com o áudio de cada uma (só a equipe consegue abrir) */
  async function speakingHtml(x){
    const resp = (x.answers && x.answers.respostas) || [];
    if(!resp.length) return "";
    const paths = resp.map(r => r.audio).filter(Boolean);
    let urls = {};
    if(paths.length){
      const { data } = await sb.storage.from("speaking").createSignedUrls(paths, 3600);
      (data || []).forEach(d => { if(d.signedUrl) urls[d.path] = d.signedUrl; });
    }
    return `<div style="display:flex;flex-direction:column;gap:14px">${resp.map((r, k) => `
      <div style="border-bottom:1px solid var(--line);padding-bottom:12px;display:flex;flex-direction:column;gap:6px">
        <span class="muted" style="font-size:13px">${k+1}. ${esc(r.level)}${r.desafio ? " · challenge" : ""} · ${r.tipo === "extra" ? "follow-up" : "question"} · ${r.segundos}s</span>
        <b>${esc(r.pergunta)}</b>
        ${urls[r.audio] ? `<audio controls preload="none" src="${urls[r.audio]}" style="width:100%"></audio>` : `<span class="muted" style="font-size:13px">(audio not uploaded)</span>`}
        <span style="font-size:14px"><span class="muted">Transcript${r.transcricao_ia ? " (auto)" : ""}:</span> ${esc(r.transcricao_ia || r.transcricao || "not transcribed yet, listen to the audio")}</span>
        <span class="muted" style="font-size:13px">Look for: ${esc(r.observar || "")}</span>
      </div>`).join("")}</div>`;
  }

  /* Pede pro servidor mandar a cópia do envio pro e-mail da Blooming (não atrapalha o aluno se falhar) */
  function copia(id){
    try{
      fetch(URL_SB + "/functions/v1/enviar-copia", { method:"POST", keepalive:true,
        headers:{ "Content-Type":"application/json", apikey:KEY_SB }, body:JSON.stringify({ id }) }).catch(() => {});
    }catch(e){}
  }
  const novoId = () => (crypto.randomUUID ? crypto.randomUUID() : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, c => (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16)));

  /* Contato da pessoa que está fazendo os testes, pra não pedir de novo (vale 2 dias) */
  function guardaContato(c){ try{ localStorage.setItem("blooming_contato", JSON.stringify(Object.assign({}, c, {ts:Date.now()}))); }catch(e){} }
  function contato(){ try{ const c = JSON.parse(localStorage.getItem("blooming_contato") || "null"); return c && Date.now() - c.ts < 2*864e5 ? c : null; }catch(e){ return null; } }
  function esqueceContato(){ try{ localStorage.removeItem("blooming_contato"); }catch(e){} }

  /* Vozes humanizadas geradas uma vez (bucket "vozes"). Se não tiver o áudio, quem chama usa a voz do aparelho. */
  const VOZES = URL_SB + "/storage/v1/object/public/vozes/";
  let manifestP = null;
  function vozUrl(chave){
    if(!manifestP) manifestP = fetch(VOZES + "manifest.json", {cache:"no-cache"}).then(r => r.ok ? r.json() : {}).catch(() => ({}));
    return manifestP.then(m => m[chave] ? VOZES + m[chave] : null);
  }

  window.B = { vozUrl, guardaContato, contato, esqueceContato, sb, esc, session, profile, access, zap, header, requireLogin, track, speakingHtml, copia, novoId };

  const page = location.pathname.split("/").pop();
  if(PAGE_AREA[page] !== undefined) addEventListener("load", () => track(PAGE_AREA[page]));
})();
