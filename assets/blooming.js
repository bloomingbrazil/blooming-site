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
    return "https://wa.me/" + ZAP + "?text=" + encodeURIComponent(text || "Oi! Vim pelo site da Blooming e quero saber mais sobre as aulas de inglês 😊");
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
      nav.innerHTML = (isAdm && opts.here !== "painel" ? `<a class="sem" href="painel.html">Painel</a>` : "")
        + (opts.here !== "area" ? `<a href="area.html">Minha área</a>` : "")
        + `<button class="sem" id="sair">Sair</button>`;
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

  window.B = { sb, esc, session, profile, access, zap, header, requireLogin };
})();
