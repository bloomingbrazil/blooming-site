/* Blooming Trails · A1
   Cada unit: expl (explicação curta), vocab [en, pt, imagem?], frases [en, pt, [outras respostas aceitas]], gram [{s, o:[opções], a:índice certo, pt}].
   As lições são montadas automaticamente a partir desses dados. */
window.TRAILS = window.TRAILS || {};
TRAILS.A1 = { units: [

{ id:"u1", t:"Hello!", sub:"Cumprimentos e apresentações",
  expl:[
    {h:"Cumprimentar", p:"Em inglês, o cumprimento muda com a hora do dia. <b>Hello</b> e <b>Hi</b> servem a qualquer hora (<b>Hi</b> é mais informal).",
     ex:[["Good morning!","Bom dia! (até meio-dia)"],["Good afternoon!","Boa tarde! (meio-dia às 18h)"],["Good evening!","Boa noite! (ao chegar)"],["Good night!","Boa noite! (ao sair / dormir)"]]},
    {dica:"<b>Good night</b> é só para despedida ou na hora de dormir. Chegou num lugar à noite? Diga <b>Good evening</b>."},
    {h:"Apresentar-se", p:"Para dizer seu nome, use <b>I'm</b> (= I am, eu sou) ou <b>My name is</b>. Para perguntar o nome: <b>What's your name?</b>",
     ex:[["Hi! I'm Ana.","Oi! Eu sou a Ana."],["My name is Leo.","Meu nome é Leo."],["What's your name?","Qual é o seu nome?"],["Nice to meet you!","Prazer em te conhecer!"]]},
    {h:"Apresentar alguém", p:"Para apresentar outra pessoa, use <b>This is</b> (= este é / esta é).", ex:[["This is my friend Tom.","Este é o meu amigo Tom."],["This is Sara.","Esta é a Sara."]]},
    {h:"Perguntar como a pessoa está", ex:[["How are you?","Como você está?"],["I'm fine, thanks. And you?","Estou bem, obrigado(a). E você?"],["I'm great!","Estou ótimo(a)!"]]},
    {h:"Despedir-se", ex:[["Goodbye!","Tchau! / Adeus!"],["Bye!","Tchau! (informal)"],["See you later!","Até mais!"],["See you tomorrow!","Até amanhã!"]]},
    {dica:"Contrações: <b>I'm</b> = I am · <b>What's</b> = What is · <b>My name's</b> = My name is. Na fala, as contrações são muito mais comuns."}
  ],
  iguais:[["hello","hi"]],
  parecidas:[["good morning","good afternoon","good evening","good night"]],
  vocab:[["hello","olá","a1/u1_hello"],["hi","oi"],["good morning","bom dia","a1/u1_morning"],["good afternoon","boa tarde","a1/u1_afternoon"],["good evening","boa noite (ao chegar)","a1/u1_evening"],["good night","boa noite (ao sair)","a1/u1_night"],["goodbye","tchau","a1/u1_goodbye"],["name","nome","a1/u1_name"],["friend","amigo","a1/u1_friend"],["thanks","obrigado"],["fine","bem"],["see you later","até mais"]],
  frases:[
    ["Hello! I'm Ana.","Olá! Eu sou a Ana.",["Hello, I'm Ana.","Hello! I am Ana."]],
    ["What's your name?","Qual é o seu nome?",["What is your name?"]],
    ["My name is Leo.","Meu nome é Leo.",["My name's Leo."]],
    ["Nice to meet you.","Prazer em te conhecer.",["Nice to meet you!"]],
    ["How are you?","Como você está?"],
    ["I'm fine, thanks.","Estou bem, obrigado.",["I am fine, thanks.","I'm fine, thank you.","I am fine, thank you."]],
    ["Good morning, Sara!","Bom dia, Sara!"],
    ["Good night, Leo.","Boa noite, Leo."],
    ["See you later!","Até mais!",["See you later."]],
    ["And you?","E você?"],
    ["This is my friend Tom.","Este é o meu amigo Tom.",["This is my friend, Tom."]],
    ["Goodbye! See you tomorrow.","Tchau! Até amanhã.",["Bye! See you tomorrow.","Goodbye, see you tomorrow."]]
  ],
  gram:[
    {s:"Hi! ___ Ana.", o:["I'm","I","My"], a:0, pt:"Oi! Eu sou a Ana."},
    {s:"___ name is Leo.", o:["My","I","Me"], a:0, pt:"Meu nome é Leo."},
    {s:"What's ___ name?", o:["your","you","I"], a:0, pt:"Qual é o seu nome?"},
    {s:"How ___ you?", o:["are","is","am"], a:0, pt:"Como você está?"},
    {s:"I'm fine, ___.", o:["thanks","hello","night"], a:0, pt:"Estou bem, obrigado."},
    {s:"Nice to ___ you.", o:["meet","see","name"], a:0, pt:"Prazer em te conhecer."},
    {s:"Bye! Good ___! (indo dormir)", o:["night","evening","morning"], a:0, pt:"Tchau! Boa noite!"},
    {s:"Good ___! (às 8h da manhã)", o:["morning","afternoon","night"], a:0, pt:"Bom dia!"},
    {s:"See you ___!", o:["later","fine","name"], a:0, pt:"Até mais!"}
  ]
}

]};
