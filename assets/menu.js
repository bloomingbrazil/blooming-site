/* Blooming · menu lateral (os "três pontinhos" ao lado da logo).
   O MAPA abaixo é o esqueleto do site: quando um conteúdo ficar pronto,
   é só colocar o link dele aqui que ele aparece no menu, no nível certo. */
(function(){
  const NIVEIS = ["A1","A2","B1","B2","C1"];
  const COR = {A1:"#F4EEFC",A2:"#DCC8F8",B1:"#B57BF0",B2:"#7A45DA",C1:"#450FB0"};
  const TINTA = {A1:"#450FB0",A2:"#450FB0",B1:"#fff",B2:"#fff",C1:"#fff"};

  const I = {casa:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/></svg>',pessoa:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',lapis:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/></svg>',livro:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/></svg>',trilha:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h6a4 4 0 0 0 0-8h-4a4 4 0 0 1 0-8h6"/></svg>',letras:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19l5-14 5 14"/><path d="M5 14h6"/><path d="M15 13a3 3 0 1 1 6 0v6"/><path d="M21 16h-3a3 3 0 1 0 0 3"/></svg>',cartas:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="3" width="13" height="16" rx="2"/><path d="M4 7v12a2 2 0 0 0 2 2h10"/></svg>',jogo:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="11" rx="4"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="16" cy="11.5" r=".8"/><circle cx="18" cy="13.5" r=".8"/></svg>',play:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/></svg>',balao:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg>',zap:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19l1.5-4A8 8 0 1 1 9 18z"/></svg>',painel:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>',som:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 11v2"/></svg>'};
  // Cada seção por nível: { A1:[{t:"Verb to be", href:"..."}], ... }. Vazio = "Em breve".
  const vazio = () => ({A1:[],A2:[],B1:[],B2:[],C1:[]});
  const MAPA = [
    {id:"inicio", nome:"Início", href:"index.html", icone:I.casa},
    {id:"area", nome:"Área do aluno", href:"area.html", icone:I.pessoa},
    {id:"testes", nome:"Testes", icone:I.lapis, itens:[
      {t:"Teste de nível", href:"teste.html"},
      {t:"Getting to know you", href:"conhecer.html"},
      {t:"Speaking test", href:"speaking.html"}]},
    {id:"conteudos", nome:"Conteúdos (gramática)", icone:I.livro, niveis:vazio()},
    {id:"trilhas", nome:"Trilhas de lições", icone:I.trilha, niveis:vazio()},
    {id:"vocab", nome:"Vocabulary", icone:I.letras, niveis:vazio()},
    {id:"flash", nome:"Flashcards", icone:I.cartas, niveis:vazio()},
    {id:"jogos", nome:"Jogos", icone:I.jogo, niveis:vazio()},
    // {id:"videos", nome:"Vídeos com perguntas", icone:I.play, niveis:vazio()},  (volta quando estiver pronto)
    {id:"contato", nome:"Falar com a Blooming", href:"https://wa.me/5585984810351?text=" + encodeURIComponent("Oi! Vim pelo site da Blooming"), icone:I.zap, externo:true}
  ];
  const SO_EQUIPE = [
    {id:"painel", nome:"Dashboard", href:"painel.html", icone:I.painel},
    {id:"fonetica", nome:"Fonética e sílabas", icone:I.som, breve:true},
    {id:"videos", nome:"Vídeos com perguntas", icone:I.play, breve:true},
    {id:"conversa", nome:"Conversação com IA", icone:I.balao, breve:true}
  ];

  const css = `
  .mbtn{all:unset;cursor:pointer;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;color:#fff;flex:none}
  .mbtn:hover,.mbtn:focus-visible{background:rgba(255,255,255,.15)}
  .mbtn svg{width:24px;height:24px;fill:currentColor}
  .mfundo{position:fixed;inset:0;background:rgba(20,8,48,.45);z-index:90;opacity:0;pointer-events:none;transition:opacity .2s}
  .mgaveta{position:fixed;top:0;left:0;bottom:0;width:min(340px,88vw);background:#fff;z-index:91;transform:translateX(-102%);transition:transform .25s,visibility .25s;visibility:hidden;display:flex;flex-direction:column;font-family:Poppins,system-ui,sans-serif;color:#2e2a38;box-shadow:12px 0 40px -20px rgba(69,15,176,.6)}
  .maberto .mfundo{opacity:1;pointer-events:auto}.maberto .mgaveta{transform:none;visibility:visible}
  .mtopo{background:#450FB0;padding:14px 16px;display:flex;align-items:center;gap:10px}
  .mtopo img{height:26px;width:auto}
  .msair{all:unset;cursor:pointer;display:block;padding:12px 18px;font-weight:600;color:#450FB0}
  .mfechar{all:unset;cursor:pointer;margin-left:auto;color:#fff;font-size:26px;line-height:1;width:36px;height:36px;display:grid;place-items:center;border-radius:10px}
  .mfechar:hover{background:rgba(255,255,255,.15)}
  .mlista{overflow-y:auto;padding:10px 10px 30px;display:flex;flex-direction:column;gap:2px}
  .mitem,.msec>summary{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:12px;padding:12px 12px;border-radius:12px;font-weight:600;font-size:15px;color:#2e2a38;text-decoration:none;width:100%}
  .mitem:hover,.msec>summary:hover{background:#EDE6F8}
  .mitem:focus-visible,.msec>summary:focus-visible{outline:3px solid #B57BF0}
  .mico{width:26px;display:grid;place-items:center;color:#450FB0;flex:none}
  .msec>summary::-webkit-details-marker{display:none}
  .msec>summary::after{content:"";margin-left:auto;width:8px;height:8px;border-right:2px solid #5d5670;border-bottom:2px solid #5d5670;transform:rotate(45deg);transition:transform .2s}
  .msec[open]>summary::after{transform:rotate(-135deg)}
  .msub{padding:2px 0 8px 38px;display:flex;flex-direction:column;gap:2px}
  .msub a,.msub .mvazio{display:block;padding:8px 10px;border-radius:10px;font-size:14px;color:#2e2a38;text-decoration:none}
  .msub a:hover{background:#EDE6F8}
  .mvazio{color:#8a8398!important;font-style:italic}
  .mnivel>summary{all:unset;cursor:pointer;display:flex;align-items:center;gap:10px;padding:7px 10px;border-radius:10px;font-size:14px;font-weight:600}
  .mnivel>summary:hover{background:#F7F4FC}
  .mnivel>summary::-webkit-details-marker{display:none}
  .mnivel>summary::after{content:"";margin-left:auto;width:6px;height:6px;border-right:2px solid #8a8398;border-bottom:2px solid #8a8398;transform:rotate(45deg)}
  .mnivel[open]>summary::after{transform:rotate(-135deg)}
  .mchip{box-shadow:inset 0 0 0 1px #DCC8F8;min-width:34px;text-align:center;font-size:12px;font-weight:700;padding:3px 8px;border-radius:99px}
  .mnivel .msub{padding-left:14px}
  .mbreve{margin-left:auto;font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#450FB0;background:#EDE6F8;padding:3px 8px;border-radius:99px}
  .msep{height:1px;background:#e4dcf3;margin:8px 6px}
  .mrotulo{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#8a8398;padding:6px 12px 2px}
  @media (prefers-reduced-motion:reduce){.mgaveta,.mfundo{transition:none}}`;

  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const link = (i, extra) => `<a class="mitem" href="${i.href}"${i.externo ? ' target="_blank" rel="noopener"' : ""}><span class="mico" aria-hidden="true">${i.icone}</span>${esc(i.nome)}${extra || ""}</a>`;

  function secao(s){
    if(s.href) return link(s);
    if(s.breve) return `<div class="mitem" style="cursor:default"><span class="mico" aria-hidden="true">${s.icone}</span>${esc(s.nome)}<span class="mbreve">Em breve</span></div>`;
    let corpo = "";
    if(s.itens) corpo = s.itens.map(i => `<a href="${i.href}">${esc(i.t)}</a>`).join("");
    if(s.niveis) corpo = NIVEIS.map(L => {
      const lista = s.niveis[L] || [];
      return `<details class="mnivel"><summary><span class="mchip" style="background:${COR[L]};color:${TINTA[L]}">${L}</span>${lista.length ? lista.length + (lista.length === 1 ? " tema" : " temas") : ""}</summary>
        <div class="msub">${lista.length ? lista.map(i => `<a href="${i.href}">${esc(i.t)}</a>`).join("") : `<span class="mvazio">Em breve</span>`}</div></details>`;
    }).join("");
    return `<details class="msec" data-id="${s.id}"><summary><span class="mico" aria-hidden="true">${s.icone}</span>${esc(s.nome)}</summary><div class="msub">${corpo}</div></details>`;
  }

  function monta(){
    const topo = document.querySelector("header.topo");
    if(!topo || topo.querySelector(".mbtn")) return;
    const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    const dentro = topo.querySelector(".in, .wrap") || topo;
    const btn = document.createElement("button");
    btn.className = "mbtn"; btn.setAttribute("aria-label", "Abrir menu"); btn.setAttribute("aria-expanded", "false");
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
    dentro.prepend(btn);

    const casca = document.createElement("div");
    casca.innerHTML = `<div class="mfundo"></div><nav class="mgaveta" aria-label="Menu do site">
      <div class="mtopo"><img src="assets/logo-branca.png" alt="Blooming"><button class="mfechar" aria-label="Fechar menu">×</button></div>
      <div class="mlista" id="mlista">${MAPA.slice(0,3).map(secao).join("")}<div class="msep"></div><div class="mrotulo">Plataforma</div>${MAPA.slice(3,-1).map(secao).join("")}<div class="msep"></div>${secao(MAPA[MAPA.length - 1])}<div id="mequipe"></div></div></nav>`;
    document.body.appendChild(casca);
    const abre = v => { document.body.classList.toggle("maberto", v); btn.setAttribute("aria-expanded", String(v)); if(v) casca.querySelector(".mfechar").focus(); else btn.focus(); };
    btn.onclick = () => abre(true);
    casca.querySelector(".mfundo").onclick = () => abre(false);
    casca.querySelector(".mfechar").onclick = () => abre(false);
    addEventListener("keydown", e => { if(e.key === "Escape" && document.body.classList.contains("maberto")) abre(false); });

    // itens só da equipe
    if(window.B && B.profile){
      B.profile().then(p => {
        const eq = document.getElementById("mequipe");
        if(p && (p.role === "admin" || p.role === "teacher"))
          eq.innerHTML = `<div class="msep"></div><div class="mrotulo">Equipe</div>${SO_EQUIPE.map(secao).join("")}`;
        if(p){
          eq.insertAdjacentHTML("beforeend", `<div class="msep"></div><button type="button" class="msair">Log out</button>`);
          eq.querySelector(".msair").onclick = async () => { await B.sb.auth.signOut(); location.href = "index.html"; };
        }
      }).catch(() => {});
    }
  }
  window.BLOOMING_MAPA = MAPA;
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", monta); else monta();
})();
