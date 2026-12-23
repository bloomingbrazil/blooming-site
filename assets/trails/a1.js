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
    {s:"___ name is Leo.", o:["My","I","Hi"], a:0, pt:"Meu nome é Leo."},
    {s:"What's ___ name?", o:["your","you","I"], a:0, pt:"Qual é o seu nome?"},
    {s:"How ___ you?", o:["are","is","am"], a:0, pt:"Como você está?"},
    {s:"I'm fine, ___.", o:["thanks","hello","night"], a:0, pt:"Estou bem, obrigado."},
    {s:"Nice to ___ you.", o:["meet","see","name"], a:0, pt:"Prazer em te conhecer."},
    {s:"Bye! Good ___! (indo dormir)", o:["night","evening","morning"], a:0, pt:"Tchau! Boa noite!"},
    {s:"Good ___! (às 8h da manhã)", o:["morning","afternoon","night"], a:0, pt:"Bom dia!"},
    {s:"See you ___!", o:["later","fine","name"], a:0, pt:"Até mais!"}
  ]
},

{ id:"u2", t:"Numbers and age", sub:"Números de 0 a 100 e idade",
  expl:[
    {h:"Números de 0 a 10", p:"<b>zero</b> 0 · <b>one</b> 1 · <b>two</b> 2 · <b>three</b> 3 · <b>four</b> 4 · <b>five</b> 5 · <b>six</b> 6 · <b>seven</b> 7 · <b>eight</b> 8 · <b>nine</b> 9 · <b>ten</b> 10"},
    {h:"Números de 11 a 20", p:"<b>eleven</b> 11 · <b>twelve</b> 12 · <b>thirteen</b> 13 · <b>fourteen</b> 14 · <b>fifteen</b> 15 · <b>sixteen</b> 16 · <b>seventeen</b> 17 · <b>eighteen</b> 18 · <b>nineteen</b> 19 · <b>twenty</b> 20"},
    {dica:"De 13 a 19, todos terminam em <b>-teen</b>. Fique de olho: 11 é <b>eleven</b> e 12 é <b>twelve</b>, que não seguem a regra."},
    {h:"As dezenas", p:"<b>twenty</b> 20 · <b>thirty</b> 30 · <b>forty</b> 40 · <b>fifty</b> 50 · <b>sixty</b> 60 · <b>seventy</b> 70 · <b>eighty</b> 80 · <b>ninety</b> 90 · <b>one hundred</b> 100"},
    {dica:"Cuidado com a pronúncia: <b>thirteen</b> (13) tem a força no final, thir-<b>TEEN</b>. Já <b>thirty</b> (30) tem a força no começo, <b>THIR</b>-ty. O mesmo vale para 14/40, 15/50 e assim por diante."},
    {h:"Perguntar e dizer a idade", p:"Em inglês, a idade usa o verbo <b>be</b> (I am), e não o verbo ter. Pode falar só o número ou acrescentar <b>years old</b>.",
     ex:[["How old are you?","Quantos anos você tem?"],["I'm twenty.","Eu tenho vinte anos."],["I'm twenty years old.","Eu tenho vinte anos."]]},
    {dica:"Nunca diga \"I have twenty years\". O certo é <b>I'm twenty</b>."},
    {h:"Número de telefone", p:"Para telefone, fale número por número. <b>It's</b> = It is (é).",
     ex:[["What's your phone number?","Qual é o seu número de telefone?"],["It's nine eight seven, six five four.","É nove oito sete, seis cinco quatro."],["My phone number is two four six eight.","Meu número de telefone é dois quatro seis oito."]]}
  ],
  parecidas:[["thirteen","thirty"],["fifteen","fifty"]],
  vocab:[["one","um"],["two","dois"],["three","três"],["five","cinco"],["eight","oito"],["ten","dez"],["twelve","doze"],["thirteen","treze"],["fifteen","quinze"],["twenty","vinte"],["thirty","trinta"],["fifty","cinquenta"],["years old","anos de idade"],["phone number","número de telefone","a1/u1_phone"]],
  frases:[
    ["How old are you?","Quantos anos você tem?"],
    ["I'm twenty years old.","Eu tenho vinte anos.",["I'm twenty.","I am twenty years old.","I am twenty."]],
    ["I'm thirteen.","Eu tenho treze anos.",["I'm thirteen years old.","I am thirteen.","I am thirteen years old."]],
    ["What's your phone number?","Qual é o seu número de telefone?",["What is your phone number?"]],
    ["It's nine eight seven, six five four.","É nove oito sete, seis cinco quatro.",["It is nine eight seven, six five four.","It's nine eight seven six five four."]],
    ["I'm thirty.","Eu tenho trinta anos.",["I'm thirty years old.","I am thirty."]],
    ["Hi! I'm Leo. I'm ten.","Oi! Eu sou o Leo. Eu tenho dez anos.",["Hi! I'm Leo. I'm ten years old.","Hello! I'm Leo. I'm ten."]],
    ["And you? How old are you?","E você? Quantos anos você tem?"],
    ["My phone number is two four six eight.","Meu número de telefone é dois quatro seis oito.",["My phone number's two four six eight."]],
    ["I'm fifteen years old.","Eu tenho quinze anos.",["I'm fifteen.","I am fifteen years old."]],
    ["Nice to meet you, Sara. I'm twelve.","Prazer em te conhecer, Sara. Eu tenho doze anos.",["Nice to meet you, Sara. I'm twelve years old."]],
    ["I'm forty. And you?","Eu tenho quarenta anos. E você?",["I'm forty years old. And you?","I am forty. And you?"]]
  ],
  gram:[
    {s:"How ___ are you?", o:["old","years","name"], a:0, pt:"Quantos anos você tem?"},
    {s:"I'm twenty years ___.", o:["old","number","fine"], a:0, pt:"Eu tenho vinte anos."},
    {s:"What's your phone ___?", o:["number","old","name"], a:0, pt:"Qual é o seu número de telefone?"},
    {s:"I ___ twenty.", o:["am","is","are"], a:0, pt:"Eu tenho vinte anos."},
    {s:"13 = ___", o:["thirteen","thirty","three"], a:0, pt:"treze"},
    {s:"30 = ___", o:["thirty","thirteen","three"], a:0, pt:"trinta"},
    {s:"12 = ___", o:["twelve","twenty","two"], a:0, pt:"doze"},
    {s:"50 = ___", o:["fifty","fifteen","five"], a:0, pt:"cinquenta"},
    {s:"My phone number ___ five four three.", o:["is","am","are"], a:0, pt:"Meu número de telefone é cinco quatro três."}
  ]
},

{ id:"u3", t:"Where are you from?", sub:"Países e nacionalidades",
  expl:[
    {h:"Perguntar de onde a pessoa é", ex:[["Where are you from?","De onde você é?"],["I'm from Brazil.","Eu sou do Brasil."]]},
    {h:"Países", p:"<b>Brazil</b> Brasil · <b>the United States</b> Estados Unidos · <b>Canada</b> Canadá · <b>Mexico</b> México · <b>Argentina</b> · <b>Portugal</b> · <b>Spain</b> Espanha · <b>France</b> França · <b>Italy</b> Itália · <b>England</b> Inglaterra · <b>Japan</b> Japão · <b>China</b>"},
    {h:"Nacionalidades", p:"<b>Brazilian</b> brasileiro · <b>American</b> americano · <b>Canadian</b> canadense · <b>Mexican</b> mexicano · <b>Argentinian</b> argentino · <b>Portuguese</b> português · <b>Spanish</b> espanhol · <b>French</b> francês · <b>Italian</b> italiano · <b>English</b> inglês · <b>Japanese</b> japonês · <b>Chinese</b> chinês"},
    {dica:"Em inglês, países e nacionalidades sempre começam com letra maiúscula: <b>Brazil</b>, <b>Brazilian</b>. E a nacionalidade não muda para homem ou mulher."},
    {h:"País ou nacionalidade?", p:"Depois de <b>from</b> vem o país. Sem <b>from</b>, vem a nacionalidade.",
     ex:[["I'm from Japan.","Eu sou do Japão."],["I'm Japanese.","Eu sou japonês."],["I'm from Italy. I'm Italian.","Eu sou da Itália. Eu sou italiano."]]},
    {dica:"Errado: \"I'm from Brazilian\". Certo: <b>I'm from Brazil</b> ou <b>I'm Brazilian</b>."}
  ],
  vocab:[["Brazil","Brasil"],["Brazilian","brasileiro"],["the United States","Estados Unidos"],["American","americano"],["Japan","Japão"],["Japanese","japonês"],["Spain","Espanha"],["Spanish","espanhol"],["Italy","Itália"],["Italian","italiano"],["Mexico","México"],["Mexican","mexicano"],["country","país","a1/u1_country"],["nationality","nacionalidade","a1/u1_nationality"]],
  frases:[
    ["Where are you from?","De onde você é?"],
    ["I'm from Brazil.","Eu sou do Brasil.",["I am from Brazil."]],
    ["I'm Brazilian.","Eu sou brasileiro.",["I am Brazilian."]],
    ["I'm from Japan. I'm Japanese.","Eu sou do Japão. Eu sou japonês.",["I am from Japan. I am Japanese."]],
    ["Hi! I'm Emma. I'm from England.","Oi! Eu sou a Emma. Eu sou da Inglaterra.",["Hello! I'm Emma. I'm from England."]],
    ["I'm Italian.","Eu sou italiano.",["I am Italian."]],
    ["I'm from the United States.","Eu sou dos Estados Unidos.",["I'm from the USA.","I am from the United States.","I'm from the US."]],
    ["Where are you from, Leo?","De onde você é, Leo?"],
    ["I'm from Mexico. And you?","Eu sou do México. E você?",["I am from Mexico. And you?"]],
    ["I'm Spanish, from Spain.","Eu sou espanhol, da Espanha.",["I am Spanish, from Spain."]],
    ["Nice to meet you! I'm from Canada.","Prazer em te conhecer! Eu sou do Canadá.",["Nice to meet you! I am from Canada."]],
    ["I'm from France. I'm French.","Eu sou da França. Eu sou francês.",["I am from France. I am French."]]
  ],
  gram:[
    {s:"Where are you ___?", o:["from","name","old"], a:0, pt:"De onde você é?"},
    {s:"I'm ___ Brazil.", o:["from","Brazilian","name"], a:0, pt:"Eu sou do Brasil."},
    {s:"I'm ___. (Brasil)", o:["Brazilian","Brazil","from"], a:0, pt:"Eu sou brasileiro."},
    {s:"I'm from ___. (Japão)", o:["Japan","Japanese","China"], a:0, pt:"Eu sou do Japão."},
    {s:"I'm ___. (Japão)", o:["Japanese","Japan","Chinese"], a:0, pt:"Eu sou japonês."},
    {s:"I'm from ___. (Itália)", o:["Italy","Italian","Spain"], a:0, pt:"Eu sou da Itália."},
    {s:"I'm ___. (México)", o:["Mexican","Mexico","American"], a:0, pt:"Eu sou mexicano."},
    {s:"I'm from the United ___.", o:["States","Spain","from"], a:0, pt:"Eu sou dos Estados Unidos."},
    {s:"___ are you from?", o:["Where","What","How"], a:0, pt:"De onde você é?"}
  ]
},

{ id:"u4", t:"The verb to be", sub:"Ser e estar",
  expl:[
    {h:"Os pronomes", ex:[["I","eu"],["you","você / vocês"],["he","ele"],["she","ela"],["it","ele / ela (coisas e animais)"],["we","nós"],["they","eles / elas"]]},
    {h:"Afirmativa", p:"O verbo <b>be</b> é ser e estar ao mesmo tempo. Ele muda com o pronome, e na fala quase sempre vem contraído.",
     ex:[["I am → I'm","eu sou / estou"],["you are → you're","você é / está"],["he is → he's","ele é / está"],["she is → she's","ela é / está"],["it is → it's","é / está"],["we are → we're","nós somos / estamos"],["they are → they're","eles são / estão"]]},
    {h:"Exemplos", ex:[["She's a teacher.","Ela é professora."],["We're happy.","Nós estamos felizes."],["They're my friends.","Eles são meus amigos."]]},
    {h:"Negativa", p:"É só colocar <b>not</b> depois do verbo. <b>is not</b> = <b>isn't</b> · <b>are not</b> = <b>aren't</b> · <b>am not</b> = <b>I'm not</b>.",
     ex:[["I'm not tired.","Eu não estou cansado."],["He isn't a student.","Ele não é aluno."],["We aren't sad.","Nós não estamos tristes."]]},
    {h:"Perguntas e respostas curtas", p:"Na pergunta, o verbo vai para a frente: <b>You are</b> → <b>Are you</b>…?",
     ex:[["Are you happy?","Você está feliz?"],["Yes, I am. / No, I'm not.","Sim, estou. / Não, não estou."],["Is she a teacher?","Ela é professora?"],["Yes, she is. / No, she isn't.","Sim, ela é. / Não, ela não é."]]},
    {dica:"Na resposta curta afirmativa não se usa contração: <b>Yes, I am</b> (nunca \"Yes, I'm\")."}
  ],
  parecidas:[["happy","sad","tired"]],
  vocab:[["I","eu"],["you","você"],["he","ele"],["she","ela"],["it","ele / ela (coisa)"],["we","nós"],["they","eles"],["happy","feliz","a1/u13_happy"],["sad","triste","a1/u13_sad"],["tired","cansado","a1/u13_tired"],["student","aluno / estudante","a1/u4_student"],["teacher","professor","a1/u4_teacher"]],
  frases:[
    ["She's a teacher.","Ela é professora.",["She is a teacher."]],
    ["We aren't tired.","Nós não estamos cansados.",["We are not tired.","We're not tired."]],
    ["Are you happy?","Você está feliz?"],
    ["Yes, I am.","Sim, estou."],
    ["He isn't a student.","Ele não é aluno.",["He is not a student.","He's not a student."]],
    ["They're my friends.","Eles são meus amigos.",["They are my friends."]],
    ["Is she sad?","Ela está triste?"],
    ["No, she isn't.","Não, ela não está.",["No, she is not.","No, she's not."]],
    ["It's my phone.","É o meu celular.",["It is my phone."]],
    ["I'm not tired. I'm happy.","Eu não estou cansado. Estou feliz.",["I am not tired. I am happy.","I'm not tired, I'm happy."]],
    ["Are they happy?","Eles estão felizes?"],
    ["You're a good teacher.","Você é um bom professor.",["You are a good teacher."]]
  ],
  gram:[
    {s:"She ___ a teacher.", o:["is","are","am"], a:0, pt:"Ela é professora."},
    {s:"They ___ tired.", o:["are","is","am"], a:0, pt:"Eles estão cansados."},
    {s:"I ___ happy.", o:["am","is","are"], a:0, pt:"Eu estou feliz."},
    {s:"He ___ a student.", o:["isn't","aren't","am not"], a:0, pt:"Ele não é aluno."},
    {s:"___ you happy?", o:["Are","Is","Am"], a:0, pt:"Você está feliz?"},
    {s:"___ she a teacher?", o:["Is","Are","Am"], a:0, pt:"Ela é professora?"},
    {s:"Are you tired? Yes, I ___.", o:["am","is","are"], a:0, pt:"Você está cansado? Sim, estou."},
    {s:"Is he sad? No, he ___.", o:["isn't","aren't","am"], a:0, pt:"Ele está triste? Não, ele não está."},
    {s:"We ___ happy.", o:["are","is","am"], a:0, pt:"Nós estamos felizes."},
    {s:"It ___ my phone.", o:["is","are","am"], a:0, pt:"É o meu celular."}
  ]
},

{ id:"u5", t:"My family", sub:"Família e possessivos",
  expl:[
    {h:"A família", ex:[["mother / father","mãe / pai"],["sister / brother","irmã / irmão"],["daughter / son","filha / filho"],["wife / husband","esposa / marido"],["grandmother / grandfather","avó / avô"],["aunt / uncle","tia / tio"],["cousin","primo / prima"]]},
    {h:"Possessivos", p:"Eles vêm antes da pessoa ou da coisa e não mudam no plural.",
     ex:[["my","meu / minha"],["your","seu / sua"],["his","dele"],["her","dela"],["our","nosso / nossa"],["their","deles / delas"]]},
    {h:"Exemplos", ex:[["This is my mother.","Esta é a minha mãe."],["His name is Tom.","O nome dele é Tom."],["Her name is Sara.","O nome dela é Sara."],["Our son is ten.","Nosso filho tem dez anos."],["Their daughter is a student.","A filha deles é estudante."]]},
    {dica:"<b>his</b> e <b>her</b> dependem de quem tem, não da coisa: \"o irmão dela\" é <b>her brother</b>, mesmo o irmão sendo homem."},
    {h:"De quem é? Use 's", p:"Para dizer \"o irmão da Ana\", em inglês vem primeiro o dono + <b>'s</b>: <b>Ana's brother</b>.",
     ex:[["Ana's brother is a teacher.","O irmão da Ana é professor."],["Tom's sister is twelve.","A irmã do Tom tem doze anos."],["What's your father's name?","Qual é o nome do seu pai?"]]}
  ],
  parecidas:[["mother","wife","aunt","grandmother"],["father","husband","uncle","grandfather"],["son","brother","cousin"],["daughter","sister"]],
  vocab:[["mother","mãe","a1/u2_mother"],["father","pai","a1/u2_father"],["sister","irmã","a1/u2_sister"],["brother","irmão","a1/u2_brother"],["daughter","filha","a1/u2_daughter"],["son","filho","a1/u2_son"],["wife","esposa","a1/u2_wife"],["husband","marido","a1/u2_husband"],["grandmother","avó","a1/u2_grandmother"],["grandfather","avô","a1/u2_grandfather"],["aunt","tia","a1/u2_aunt"],["uncle","tio","a1/u2_uncle"],["cousin","primo / prima","a1/u2_cousin"]],
  frases:[
    ["This is my mother.","Esta é a minha mãe."],
    ["His name is Tom.","O nome dele é Tom.",["His name's Tom."]],
    ["Her name is Sara.","O nome dela é Sara.",["Her name's Sara."]],
    ["My brother is ten years old.","Meu irmão tem dez anos.",["My brother is ten.","My brother's ten."]],
    ["Our daughter is a student.","Nossa filha é estudante."],
    ["Their son is a teacher.","O filho deles é professor."],
    ["Ana's husband is from Italy.","O marido da Ana é da Itália."],
    ["Is she your sister?","Ela é sua irmã?"],
    ["No, she's my cousin.","Não, ela é minha prima.",["No, she is my cousin."]],
    ["My grandmother is eighty.","Minha avó tem oitenta anos.",["My grandmother is eighty years old."]],
    ["This is my uncle. He's a teacher.","Este é o meu tio. Ele é professor.",["This is my uncle. He is a teacher."]],
    ["What's your father's name?","Qual é o nome do seu pai?",["What is your father's name?"]]
  ],
  gram:[
    {s:"This is ___ mother. (minha)", o:["my","your","his"], a:0, pt:"Esta é a minha mãe."},
    {s:"___ name is Tom. (dele)", o:["His","Her","My"], a:0, pt:"O nome dele é Tom."},
    {s:"___ name is Ana. (dela)", o:["Her","His","Their"], a:0, pt:"O nome dela é Ana."},
    {s:"This is ___ son. (nosso)", o:["our","their","your"], a:0, pt:"Este é o nosso filho."},
    {s:"They are from Italy. ___ daughter is a student.", o:["Their","Our","His"], a:0, pt:"Eles são da Itália. A filha deles é estudante."},
    {s:"___ sister is ten. (a irmã do Tom)", o:["Tom's","Tom","His Tom"], a:0, pt:"A irmã do Tom tem dez anos."},
    {s:"My mother's mother is my ___.", o:["grandmother","aunt","sister"], a:0, pt:"A mãe da minha mãe é minha avó."},
    {s:"My father's brother is my ___.", o:["uncle","cousin","son"], a:0, pt:"O irmão do meu pai é meu tio."},
    {s:"My uncle's son is my ___.", o:["cousin","brother","father"], a:0, pt:"O filho do meu tio é meu primo."},
    {s:"My mother's husband is my ___.", o:["father","son","uncle"], a:0, pt:"O marido da minha mãe é meu pai."}
  ]
},

{ id:"u6", t:"Things around me", sub:"this/that, a/an e plurais",
  expl:[
    {h:"a ou an?", p:"Os dois significam um / uma. Use <b>a</b> antes de som de consoante e <b>an</b> antes de som de vogal.",
     ex:[["It's a pen.","É uma caneta."],["It's a bag.","É uma bolsa."],["It's an umbrella.","É um guarda-chuva."]]},
    {h:"this, that, these, those", p:"<b>this</b> (este/esta) e <b>these</b> (estes/estas) para o que está perto. <b>that</b> (aquele/aquela) e <b>those</b> (aqueles/aquelas) para o que está longe.",
     ex:[["This is my phone.","Este é o meu celular."],["That is your bag.","Aquela é a sua bolsa."],["These are my keys.","Estas são as minhas chaves."],["Those are her sunglasses.","Aqueles são os óculos de sol dela."]]},
    {dica:"<b>That's</b> = That is. Na fala, é bem comum: <b>That's my laptop.</b>"},
    {h:"Plural", p:"Na maioria das palavras, é só colocar <b>-s</b>. Palavras terminadas em -ch, -sh, -s e -x ganham <b>-es</b>.",
     ex:[["pen → pens","caneta → canetas"],["bag → bags","bolsa → bolsas"],["watch → watches","relógio → relógios"]]},
    {h:"O que é isso?", ex:[["What's this?","O que é isto?"],["It's a notebook.","É um caderno."],["What are these?","O que são estes?"],["They're headphones.","São fones de ouvido."]]},
    {dica:"<b>a</b> e <b>an</b> nunca vão com plural. Errado: \"a pens\". Certo: <b>pens</b> ou <b>two pens</b>."}
  ],
  parecidas:[["bag","backpack","wallet"]],
  vocab:[["backpack","mochila","a1/u3_backpack"],["bag","bolsa","a1/u3_bag"],["bottle","garrafa","a1/u3_bottle"],["charger","carregador","a1/u3_charger"],["headphones","fones de ouvido","a1/u3_headphones"],["keys","chaves","a1/u3_keys"],["laptop","notebook (computador)","a1/u3_laptop"],["notebook","caderno","a1/u3_notebook"],["pen","caneta","a1/u3_pen"],["phone","celular","a1/u3_phone"],["sunglasses","óculos de sol","a1/u3_sunglasses"],["umbrella","guarda-chuva","a1/u3_umbrella"],["wallet","carteira","a1/u3_wallet"],["watch","relógio","a1/u3_watch"]],
  frases:[
    ["This is my phone.","Este é o meu celular."],
    ["That is your bag.","Aquela é a sua bolsa.",["That's your bag."]],
    ["These are my keys.","Estas são as minhas chaves."],
    ["Those are her sunglasses.","Aqueles são os óculos de sol dela."],
    ["It's an umbrella.","É um guarda-chuva.",["It is an umbrella."]],
    ["What's this?","O que é isto?",["What is this?"]],
    ["It's a pen.","É uma caneta.",["It is a pen."]],
    ["What are these?","O que são estes?"],
    ["They're headphones.","São fones de ouvido.",["They are headphones."]],
    ["Is this your wallet?","Esta é a sua carteira?"],
    ["No, it isn't. It's my brother's wallet.","Não, não é. É a carteira do meu irmão.",["No, it is not. It is my brother's wallet.","No, it's not. It's my brother's wallet."]],
    ["Two watches and three pens.","Dois relógios e três canetas."]
  ],
  gram:[
    {s:"It's ___ umbrella.", o:["an","a","two"], a:0, pt:"É um guarda-chuva."},
    {s:"It's ___ pen.", o:["a","an","these"], a:0, pt:"É uma caneta."},
    {s:"___ are my keys. (perto)", o:["These","This","That"], a:0, pt:"Estas são as minhas chaves."},
    {s:"___ is my laptop. (perto)", o:["This","These","Those"], a:0, pt:"Este é o meu notebook."},
    {s:"___ are your headphones. (longe)", o:["Those","That","These"], a:0, pt:"Aqueles são os seus fones."},
    {s:"___ is her bag. (longe)", o:["That","Those","This"], a:0, pt:"Aquela é a bolsa dela."},
    {s:"Two ___ and a pen. (relógios)", o:["watches","watch","pens"], a:0, pt:"Dois relógios e uma caneta."},
    {s:"What are these? ___ keys.", o:["They're","It's","This"], a:0, pt:"O que são estes? São chaves."},
    {s:"What's this? ___ a notebook.", o:["It's","They're","These"], a:0, pt:"O que é isto? É um caderno."},
    {s:"Is this your wallet? Yes, it ___.", o:["is","are","am"], a:0, pt:"Esta é a sua carteira? Sim, é."}
  ]
},

{ id:"u7", t:"Colors and adjectives", sub:"Cores e como as coisas são",
  expl:[
    {h:"Cores", p:"<b>red</b> vermelho · <b>blue</b> azul · <b>green</b> verde · <b>yellow</b> amarelo · <b>black</b> preto · <b>white</b> branco · <b>pink</b> rosa · <b>purple</b> roxo · <b>orange</b> laranja · <b>brown</b> marrom · <b>gray</b> cinza",
     ex:[["What color is it?","De que cor é?"],["It's blue.","É azul."]]},
    {h:"O adjetivo vem antes", p:"Em inglês, a cor (e qualquer adjetivo) vem antes da coisa e nunca vai para o plural.",
     ex:[["It's a red bag.","É uma bolsa vermelha."],["These are white headphones.","Estes são fones de ouvido brancos."],["My phone is black.","Meu celular é preto."]]},
    {dica:"Errado: \"a bag red\" ou \"reds bags\". Certo: <b>a red bag</b>, <b>red bags</b>."},
    {h:"Opostos", ex:[["big / small","grande / pequeno"],["new / old","novo / velho (coisas)"],["young / old","jovem / velho (pessoas)"],["tall / short","alto / baixo"]]},
    {h:"Descrevendo pessoas", ex:[["My brother is very tall.","Meu irmão é muito alto."],["My grandfather is old.","Meu avô é velho."],["She's young and blonde.","Ela é jovem e loira."],["Her hair is long and curly.","O cabelo dela é longo e cacheado."],["His hair is short and straight.","O cabelo dele é curto e liso."]]},
    {dica:"<b>very</b> = muito, e vem antes do adjetivo: <b>very tall</b>, <b>very old</b>."}
  ],
  parecidas:[["curly","straight"],["tall","short","young"]],
  vocab:[["red","vermelho"],["blue","azul"],["green","verde"],["yellow","amarelo"],["black","preto"],["white","branco"],["big","grande"],["small","pequeno"],["new","novo"],["old","velho"],["tall","alto","a1/u2_tall"],["short","baixo","a1/u2_short"],["young","jovem","a1/u2_young"],["blonde","loiro","a1/u2_blonde"],["curly","cacheado","a1/u2_curly"],["straight","liso","a1/u2_straight"]],
  frases:[
    ["It's a red bag.","É uma bolsa vermelha.",["It is a red bag."]],
    ["My phone is black.","Meu celular é preto.",["My phone's black."]],
    ["What color is it?","De que cor é?"],
    ["It's blue.","É azul.",["It is blue."]],
    ["My grandfather is old.","Meu avô é velho.",["My grandfather's old."]],
    ["Her hair is long and curly.","O cabelo dela é longo e cacheado."],
    ["My brother is very tall.","Meu irmão é muito alto.",["My brother's very tall."]],
    ["These are white headphones.","Estes são fones de ouvido brancos."],
    ["Is your laptop new?","O seu notebook é novo?"],
    ["No, it isn't. It's old.","Não. Ele é velho.",["No, it is not. It is old.","No, it's not. It's old."]],
    ["She's young and blonde.","Ela é jovem e loira.",["She is young and blonde."]],
    ["That is a big umbrella.","Aquele é um guarda-chuva grande.",["That's a big umbrella."]]
  ],
  gram:[
    {s:"It's a ___ bag. (vermelha)", o:["red","blue","green"], a:0, pt:"É uma bolsa vermelha."},
    {s:"It's a ___. (bolsa azul)", o:["blue bag","bag blue","bag is blue"], a:0, pt:"É uma bolsa azul."},
    {s:"They are ___ pens. (pretas)", o:["black","white","red"], a:0, pt:"São canetas pretas."},
    {s:"My grandfather isn't young. He's ___.", o:["old","new","tall"], a:0, pt:"Meu avô não é jovem. Ele é velho."},
    {s:"My phone isn't old. It's ___.", o:["new","young","short"], a:0, pt:"Meu celular não é velho. Ele é novo."},
    {s:"He isn't short. He's ___.", o:["tall","small","long"], a:0, pt:"Ele não é baixo. Ele é alto."},
    {s:"What ___ is it? It's yellow.", o:["color","old","name"], a:0, pt:"De que cor é? É amarelo."},
    {s:"Her hair is ___. (cacheado)", o:["curly","straight","blonde"], a:0, pt:"O cabelo dela é cacheado."},
    {s:"My brother is ___ tall. (muito)", o:["very","big","good"], a:0, pt:"Meu irmão é muito alto."}
  ]
},

{ id:"u8", t:"Jobs", sub:"Profissões e lugares de trabalho",
  expl:[
    {h:"Profissões", ex:[["teacher","professor"],["doctor","médico"],["nurse","enfermeiro"],["dentist","dentista"],["engineer","engenheiro"],["lawyer","advogado"],["chef","chef de cozinha"],["server","garçom / garçonete"],["designer","designer"],["developer","programador"],["accountant","contador"],["police officer","policial"]]},
    {h:"a / an com profissões", p:"Em português a gente diz \"sou médico\", sem artigo. Em inglês, o <b>a</b> ou <b>an</b> é obrigatório.",
     ex:[["I'm a doctor.","Eu sou médico."],["She's an engineer.","Ela é engenheira."],["He's an accountant.","Ele é contador."]]},
    {dica:"No plural não tem a/an: <b>They're nurses.</b> (Elas são enfermeiras.)"},
    {h:"Perguntar a profissão", ex:[["What's your job?","Qual é a sua profissão?"],["I'm a teacher.","Eu sou professor."],["Is he a doctor?","Ele é médico?"],["No, he isn't. He's a dentist.","Não. Ele é dentista."]]},
    {h:"Onde a pessoa trabalha", p:"Use <b>at</b> + lugar: <b>at a hospital</b>, <b>at a school</b>, <b>at a restaurant</b>, <b>at a store</b>, <b>at a big company</b>. Para escritório, use <b>in an office</b>.",
     ex:[["He's a nurse at a hospital.","Ele é enfermeiro em um hospital."],["My sister is a chef at a restaurant.","Minha irmã é chef em um restaurante."],["I'm a designer in an office.","Eu sou designer em um escritório."]]}
  ],
  parecidas:[["doctor","nurse","dentist"],["designer","developer","accountant","lawyer"],["hospital","office","school","store","restaurant"]],
  vocab:[["doctor","médico","a1/u4_doctor"],["nurse","enfermeiro","a1/u4_nurse"],["dentist","dentista","a1/u4_dentist"],["engineer","engenheiro","a1/u4_engineer"],["lawyer","advogado","a1/u4_lawyer"],["chef","chef de cozinha","a1/u4_chef"],["server","garçom","a1/u4_server"],["developer","programador","a1/u4_developer"],["accountant","contador","a1/u4_accountant"],["police officer","policial","a1/u4_police"],["hospital","hospital","a1/u4_hospital"],["office","escritório","a1/u4_office"],["school","escola","a1/u4_school"],["restaurant","restaurante","a1/u4_restaurant"],["store","loja","a1/u4_store"],["company","empresa","a1/u4_company"]],
  frases:[
    ["What's your job?","Qual é a sua profissão?",["What is your job?"]],
    ["I'm a teacher.","Eu sou professor.",["I am a teacher."]],
    ["She's an engineer.","Ela é engenheira.",["She is an engineer."]],
    ["He's a nurse at a hospital.","Ele é enfermeiro em um hospital.",["He is a nurse at a hospital."]],
    ["My mother is a lawyer.","Minha mãe é advogada.",["My mother's a lawyer."]],
    ["Is he a doctor?","Ele é médico?"],
    ["No, he isn't. He's a dentist.","Não. Ele é dentista.",["No, he is not. He is a dentist.","No, he's not. He's a dentist."]],
    ["We're students.","Nós somos estudantes.",["We are students."]],
    ["My sister is a chef at a restaurant.","Minha irmã é chef em um restaurante."],
    ["They're police officers.","Eles são policiais.",["They are police officers."]],
    ["I'm an accountant at a big company.","Eu sou contador em uma empresa grande.",["I am an accountant at a big company."]],
    ["Are you a designer?","Você é designer?"]
  ],
  gram:[
    {s:"I'm ___ teacher.", o:["a","an","are"], a:0, pt:"Eu sou professor."},
    {s:"She's ___ engineer.", o:["an","a","two"], a:0, pt:"Ela é engenheira."},
    {s:"My sister is ___ accountant.", o:["an","a","is"], a:0, pt:"Minha irmã é contadora."},
    {s:"What's your ___? I'm a nurse.", o:["job","name","color"], a:0, pt:"Qual é a sua profissão? Sou enfermeira."},
    {s:"He's a chef ___ a restaurant.", o:["at","from","is"], a:0, pt:"Ele é chef em um restaurante."},
    {s:"They're ___. (policiais)", o:["police officers","police officer","a police officer"], a:0, pt:"Eles são policiais."},
    {s:"We ___ students.", o:["are","is","am"], a:0, pt:"Nós somos estudantes."},
    {s:"Is he a lawyer? No, he ___. He's a server.", o:["isn't","aren't","not"], a:0, pt:"Ele é advogado? Não. Ele é garçom."},
    {s:"I'm a designer ___ an office.", o:["in","from","is"], a:0, pt:"Eu sou designer em um escritório."}
  ]
},

{ id:"u9", t:"Days and time", sub:"Dias da semana e horas",
  expl:[
    {h:"Dias da semana", p:"<b>Monday</b> segunda · <b>Tuesday</b> terça · <b>Wednesday</b> quarta · <b>Thursday</b> quinta · <b>Friday</b> sexta · <b>Saturday</b> sábado · <b>Sunday</b> domingo. Sábado e domingo são o <b>weekend</b> (fim de semana). <b>today</b> = hoje.",
     ex:[["Today is Friday.","Hoje é sexta-feira."],["Saturday and Sunday are the weekend.","Sábado e domingo são o fim de semana."]]},
    {dica:"Em inglês, os dias da semana sempre começam com letra maiúscula: <b>Monday</b>, <b>Friday</b>."},
    {h:"Que horas são?", p:"Para hora cheia, use <b>o'clock</b>. Para os minutos, fale a hora e depois os minutos. <b>noon</b> = meio-dia.",
     ex:[["What time is it?","Que horas são?"],["It's nine o'clock.","São nove horas."],["It's seven fifteen.","São sete e quinze."],["It's seven thirty.","São sete e meia."],["It's noon.","É meio-dia."]]},
    {h:"Partes do dia", ex:[["in the morning","de manhã"],["in the afternoon","à tarde"],["in the evening","à noite (começo da noite)"],["at night","à noite (mais tarde)"],["It's eight o'clock in the morning.","São oito horas da manhã."]]},
    {h:"on + dia, at + hora", p:"Use <b>on</b> com dias e <b>at</b> com horas.",
     ex:[["My English class is on Monday.","Minha aula de inglês é na segunda-feira."],["My class is at ten fifteen.","Minha aula é às dez e quinze."],["The class is on Wednesday at six o'clock.","A aula é na quarta às seis horas."]]},
    {dica:"Errado: \"in Monday\". Certo: <b>on Monday</b>. Errado: \"in nine o'clock\". Certo: <b>at nine o'clock</b>."}
  ],
  vocab:[["Monday","segunda-feira"],["Tuesday","terça-feira"],["Wednesday","quarta-feira"],["Thursday","quinta-feira"],["Friday","sexta-feira"],["Saturday","sábado"],["Sunday","domingo"],["weekend","fim de semana"],["today","hoje"],["o'clock","em ponto (hora cheia)"],["noon","meio-dia"],["class","aula"]],
  frases:[
    ["What time is it?","Que horas são?"],
    ["It's nine o'clock.","São nove horas.",["It is nine o'clock.","It's nine."]],
    ["It's seven thirty.","São sete e meia.",["It is seven thirty."]],
    ["My English class is on Monday.","Minha aula de inglês é na segunda-feira."],
    ["Today is Friday.","Hoje é sexta-feira.",["Today's Friday."]],
    ["My class is at ten fifteen.","Minha aula é às dez e quinze."],
    ["Is the class on Tuesday?","A aula é na terça?"],
    ["No, it isn't. It's on Thursday.","Não. É na quinta.",["No, it is not. It is on Thursday.","No, it's not. It's on Thursday."]],
    ["It's noon.","É meio-dia.",["It is noon."]],
    ["The class is on Wednesday at six o'clock.","A aula é na quarta às seis horas.",["The class is on Wednesday at six."]],
    ["Saturday and Sunday are the weekend.","Sábado e domingo são o fim de semana."],
    ["It's eight o'clock in the morning.","São oito horas da manhã.",["It is eight o'clock in the morning.","It's eight in the morning."]]
  ],
  gram:[
    {s:"My class is ___ Monday.", o:["on","at","in"], a:0, pt:"Minha aula é na segunda."},
    {s:"My class is ___ nine o'clock.", o:["at","on","in"], a:0, pt:"Minha aula é às nove horas."},
    {s:"What ___ is it?", o:["time","color","old"], a:0, pt:"Que horas são?"},
    {s:"It's seven ___. (7h)", o:["o'clock","thirty","fifteen"], a:0, pt:"São sete horas."},
    {s:"It's seven ___. (7h30)", o:["thirty","thirteen","fifteen"], a:0, pt:"São sete e meia."},
    {s:"Today is ___. (sábado)", o:["Saturday","Sunday","Thursday"], a:0, pt:"Hoje é sábado."},
    {s:"Today is ___. (terça)", o:["Tuesday","Thursday","Wednesday"], a:0, pt:"Hoje é terça."},
    {s:"Saturday and Sunday are the ___.", o:["weekend","Monday","time"], a:0, pt:"Sábado e domingo são o fim de semana."},
    {s:"It's eight o'clock in the ___. (manhã)", o:["morning","night","noon"], a:0, pt:"São oito horas da manhã."}
  ]
},

{ id:"u10", t:"My routine", sub:"Present simple: I, you, we, they",
  expl:[
    {h:"A rotina", ex:[["wake up","acordar"],["get up","levantar"],["take a shower","tomar banho"],["have breakfast","tomar café da manhã"],["go to work","ir trabalhar"],["have lunch","almoçar"],["study","estudar"],["have dinner","jantar"],["watch TV","assistir TV"],["go to the gym","ir à academia"],["walk the dog","passear com o cachorro"],["go to bed","ir dormir"]]},
    {h:"Afirmativa", p:"Para falar de rotina e hábitos, use o <b>present simple</b>. Com <b>I, you, we, they</b>, o verbo fica igual.",
     ex:[["I wake up at seven.","Eu acordo às sete."],["We have lunch at noon.","Nós almoçamos ao meio-dia."],["They have dinner at eight.","Eles jantam às oito."]]},
    {dica:"Para refeições, use <b>have</b>: <b>have breakfast</b>, <b>have lunch</b>, <b>have dinner</b>. Nunca \"take breakfast\"."},
    {h:"Negativa", p:"Coloque <b>don't</b> (= do not) antes do verbo.",
     ex:[["I don't watch TV.","Eu não assisto TV."],["We don't go to the gym on Sunday.","Nós não vamos à academia no domingo."]]},
    {h:"Perguntas", p:"Comece com <b>Do</b>. A resposta curta é <b>Yes, I do</b> ou <b>No, I don't</b>.",
     ex:[["Do you go to the gym?","Você vai à academia?"],["Yes, I do. / No, I don't.","Sim, vou. / Não, não vou."],["What time do you get up?","Que horas você se levanta?"]]}
  ],
  parecidas:[["wake up","get up","go to bed"],["have breakfast","have lunch","have dinner"]],
  vocab:[["wake up","acordar","a1/u5_wakeup"],["get up","levantar","a1/u5_getup"],["take a shower","tomar banho","a1/u5_shower"],["have breakfast","tomar café da manhã","a1/u5_breakfast"],["go to work","ir trabalhar","a1/u5_gowork"],["have lunch","almoçar","a1/u5_lunch"],["study","estudar","a1/u5_study"],["have dinner","jantar","a1/u5_dinner"],["watch TV","assistir TV","a1/u5_tv"],["go to the gym","ir à academia","a1/u5_gym"],["walk the dog","passear com o cachorro","a1/u5_walkdog"],["go to bed","ir dormir","a1/u5_bed"]],
  frases:[
    ["I wake up at seven.","Eu acordo às sete.",["I wake up at seven o'clock."]],
    ["I take a shower in the morning.","Eu tomo banho de manhã."],
    ["We have lunch at noon.","Nós almoçamos ao meio-dia."],
    ["I don't watch TV.","Eu não assisto TV.",["I do not watch TV."]],
    ["Do you go to the gym?","Você vai à academia?"],
    ["Yes, I do.","Sim, vou."],
    ["What time do you get up?","Que horas você se levanta?"],
    ["They have dinner at eight.","Eles jantam às oito.",["They have dinner at eight o'clock."]],
    ["I go to bed at eleven o'clock.","Eu vou dormir às onze horas.",["I go to bed at eleven."]],
    ["I don't have breakfast on Sunday.","Eu não tomo café da manhã no domingo.",["I do not have breakfast on Sunday."]],
    ["We walk the dog in the evening.","Nós passeamos com o cachorro à noite."],
    ["Do you study English on Saturday?","Você estuda inglês no sábado?"]
  ],
  gram:[
    {s:"I ___ up at seven.", o:["wake","go","am"], a:0, pt:"Eu acordo às sete."},
    {s:"I ___ watch TV.", o:["don't","not","am"], a:0, pt:"Eu não assisto TV."},
    {s:"___ you go to the gym?", o:["Do","Are","Is"], a:0, pt:"Você vai à academia?"},
    {s:"Do you study English? Yes, I ___.", o:["do","am","are"], a:0, pt:"Você estuda inglês? Sim, estudo."},
    {s:"Do you walk the dog? No, I ___.", o:["don't","am not","not"], a:0, pt:"Você passeia com o cachorro? Não."},
    {s:"We ___ lunch at noon.", o:["have","take","go"], a:0, pt:"Nós almoçamos ao meio-dia."},
    {s:"I ___ a shower in the morning.", o:["take","go","watch"], a:0, pt:"Eu tomo banho de manhã."},
    {s:"I go to ___ at eleven. (dormir)", o:["bed","breakfast","TV"], a:0, pt:"Eu vou dormir às onze."},
    {s:"What time ___ you get up?", o:["do","are","is"], a:0, pt:"Que horas você se levanta?"}
  ]
},

{ id:"u11", t:"His and her routine", sub:"Present simple: he, she, it",
  expl:[
    {h:"he, she, it: o verbo ganha -s", p:"Com <b>he</b>, <b>she</b> e <b>it</b>, o verbo do present simple ganha <b>-s</b>.",
     ex:[["I wake up → she wakes up","eu acordo → ela acorda"],["I work → he works","eu trabalho → ele trabalha"],["I walk the dog → Tom walks the dog","Tom passeia com o cachorro"]]},
    {h:"Regras de escrita", p:"Verbos terminados em -ch, -sh, -s, -o ganham <b>-es</b>: <b>watches</b>, <b>goes</b>. Consoante + y vira <b>-ies</b>: <b>studies</b>. E <b>have</b> vira <b>has</b>.",
     ex:[["He watches TV.","Ele assiste TV."],["She goes to work at eight.","Ela vai trabalhar às oito."],["My sister studies in the evening.","Minha irmã estuda à noite."],["He has breakfast at seven thirty.","Ele toma café da manhã às sete e meia."]]},
    {h:"Negativa", p:"Use <b>doesn't</b> (= does not) e o verbo volta ao normal, sem -s.",
     ex:[["She doesn't watch TV.","Ela não assiste TV."],["He doesn't have dinner on Friday.","Ele não janta na sexta."]]},
    {dica:"Errado: \"She doesn't watches\". Com <b>doesn't</b> e <b>does</b>, o -s some: <b>She doesn't watch</b>."},
    {h:"Perguntas", p:"Comece com <b>Does</b>, e o verbo fica sem -s. Responda com <b>Yes, he does</b> ou <b>No, he doesn't</b>.",
     ex:[["Does he go to the gym?","Ele vai à academia?"],["Yes, he does. / No, he doesn't.","Sim, vai. / Não, não vai."],["What time does she go to bed?","Que horas ela vai dormir?"]]}
  ],
  parecidas:[["wakes up","goes to bed"],["has breakfast","has lunch","has dinner"]],
  vocab:[["wakes up","acorda","a1/u5_wakeup"],["takes a shower","toma banho","a1/u5_shower"],["has breakfast","toma café da manhã","a1/u5_breakfast"],["goes to work","vai trabalhar","a1/u5_gowork"],["has lunch","almoça","a1/u5_lunch"],["studies","estuda","a1/u5_study"],["has dinner","janta","a1/u5_dinner"],["watches TV","assiste TV","a1/u5_tv"],["goes to the gym","vai à academia","a1/u5_gym"],["walks the dog","passeia com o cachorro","a1/u5_walkdog"],["goes to bed","vai dormir","a1/u5_bed"],["works","trabalha"]],
  frases:[
    ["She wakes up at six.","Ela acorda às seis.",["She wakes up at six o'clock."]],
    ["He has breakfast at seven thirty.","Ele toma café da manhã às sete e meia."],
    ["My father goes to work at eight.","Meu pai vai trabalhar às oito.",["My father goes to work at eight o'clock."]],
    ["She doesn't watch TV.","Ela não assiste TV.",["She does not watch TV."]],
    ["Does he go to the gym?","Ele vai à academia?"],
    ["No, he doesn't.","Não, ele não vai.",["No, he does not."]],
    ["My sister studies in the evening.","Minha irmã estuda à noite."],
    ["What time does she go to bed?","Que horas ela vai dormir?"],
    ["Tom walks the dog on Saturday.","Tom passeia com o cachorro no sábado."],
    ["My mother has lunch at noon.","Minha mãe almoça ao meio-dia."],
    ["He doesn't have dinner on Friday.","Ele não janta na sexta.",["He does not have dinner on Friday."]],
    ["Does your brother work on Sunday?","Seu irmão trabalha no domingo?"]
  ],
  gram:[
    {s:"She ___ up at six.", o:["wakes","wake","is"], a:0, pt:"Ela acorda às seis."},
    {s:"He ___ breakfast at seven.", o:["has","have","is"], a:0, pt:"Ele toma café da manhã às sete."},
    {s:"My sister ___ in the evening. (estuda)", o:["studies","study","is"], a:0, pt:"Minha irmã estuda à noite."},
    {s:"He ___ TV at night. (assiste)", o:["watches","watch","is"], a:0, pt:"Ele assiste TV à noite."},
    {s:"She ___ watch TV.", o:["doesn't","don't","isn't"], a:0, pt:"Ela não assiste TV."},
    {s:"___ he go to the gym?", o:["Does","Do","Is"], a:0, pt:"Ele vai à academia?"},
    {s:"Does she study English? Yes, she ___.", o:["does","do","is"], a:0, pt:"Ela estuda inglês? Sim, estuda."},
    {s:"Does he work on Sunday? No, he ___.", o:["doesn't","don't","isn't"], a:0, pt:"Ele trabalha no domingo? Não."},
    {s:"What time does she ___ to bed?", o:["go","goes","is"], a:0, pt:"Que horas ela vai dormir?"},
    {s:"My father ___ to work at eight.", o:["goes","go","is"], a:0, pt:"Meu pai vai trabalhar às oito."}
  ]
},

{ id:"u12", t:"Food and drinks", sub:"Comidas, bebidas e o verbo like",
  expl:[
    {h:"Comidas e bebidas", ex:[["bread / cheese / egg","pão / queijo / ovo"],["rice / pasta / chicken","arroz / macarrão / frango"],["pizza / burger / french fries","pizza / hambúrguer / batata frita"],["apple / banana","maçã / banana"],["cake / ice cream","bolo / sorvete"],["milk / soda / coffee / water","leite / refrigerante / café / água"]]},
    {h:"like: gostar", p:"Em inglês não tem \"de\": <b>I like pizza</b> (eu gosto de pizza). Com he/she, vira <b>likes</b>. <b>love</b> = amar.",
     ex:[["I like pizza.","Eu gosto de pizza."],["I don't like cheese.","Eu não gosto de queijo."],["She likes ice cream.","Ela gosta de sorvete."],["He doesn't like milk.","Ele não gosta de leite."],["My son loves cake.","Meu filho ama bolo."]]},
    {h:"Perguntas", ex:[["Do you like chicken?","Você gosta de frango?"],["Yes, I do. I love chicken.","Sim. Eu amo frango."],["Does she like bananas?","Ela gosta de banana?"]]},
    {dica:"Para falar de coisas que se contam em geral, use o plural: <b>I like apples</b>, <b>She likes bananas</b>. Para o que não se conta, sem plural: <b>I like rice</b>, <b>I like milk</b>."},
    {h:"Pedindo com educação", p:"<b>I'd like</b> (= I would like) é \"eu gostaria\". <b>please</b> = por favor. <b>for lunch</b> = no almoço.",
     ex:[["I'd like a soda, please.","Eu gostaria de um refrigerante, por favor."],["I'd like a burger and french fries, please.","Eu gostaria de um hambúrguer e batata frita, por favor."],["We have rice and chicken for lunch.","Nós comemos arroz e frango no almoço."],["I have eggs and bread for breakfast.","Eu como ovos e pão no café da manhã."]]}
  ],
  parecidas:[["burger","french fries","pizza"],["cake","ice cream"]],
  vocab:[["apple","maçã","a1/u11_apple"],["banana","banana","a1/u11_banana"],["bread","pão","a1/u11_bread"],["burger","hambúrguer","a1/u11_burger"],["cake","bolo","a1/u11_cake"],["cheese","queijo","a1/u11_cheese"],["chicken","frango","a1/u11_chicken"],["egg","ovo","a1/u11_egg"],["french fries","batata frita","a1/u11_french-fries"],["ice cream","sorvete","a1/u11_ice-cream"],["milk","leite","a1/u11_milk"],["pasta","macarrão","a1/u11_pasta"],["pizza","pizza","a1/u11_pizza"],["rice","arroz","a1/u11_rice"],["soda","refrigerante","a1/u11_soda"]],
  frases:[
    ["I like pizza.","Eu gosto de pizza."],
    ["I don't like cheese.","Eu não gosto de queijo.",["I do not like cheese."]],
    ["Do you like chicken?","Você gosta de frango?"],
    ["Yes, I do. I love chicken.","Sim. Eu amo frango."],
    ["She likes ice cream.","Ela gosta de sorvete."],
    ["He doesn't like milk.","Ele não gosta de leite.",["He does not like milk."]],
    ["Does she like bananas?","Ela gosta de banana?"],
    ["I'd like a burger and french fries, please.","Eu gostaria de um hambúrguer e batata frita, por favor.",["I would like a burger and french fries, please.","I'd like a burger and fries, please."]],
    ["We have rice and chicken for lunch.","Nós comemos arroz e frango no almoço."],
    ["I have eggs and bread for breakfast.","Eu como ovos e pão no café da manhã."],
    ["My son loves cake.","Meu filho ama bolo."],
    ["I'd like a soda, please.","Eu gostaria de um refrigerante, por favor.",["I would like a soda, please."]]
  ],
  gram:[
    {s:"I ___ pizza.", o:["like","likes","am"], a:0, pt:"Eu gosto de pizza."},
    {s:"She ___ ice cream.", o:["likes","like","are"], a:0, pt:"Ela gosta de sorvete."},
    {s:"He ___ like milk.", o:["doesn't","don't","isn't"], a:0, pt:"Ele não gosta de leite."},
    {s:"___ you like chicken?", o:["Do","Does","Are"], a:0, pt:"Você gosta de frango?"},
    {s:"___ she like bananas?", o:["Does","Do","Is"], a:0, pt:"Ela gosta de banana?"},
    {s:"I'd ___ a soda, please.", o:["like","likes","am"], a:0, pt:"Eu gostaria de um refrigerante, por favor."},
    {s:"I like ___. (maçãs)", o:["apples","apple","a apple"], a:0, pt:"Eu gosto de maçãs."},
    {s:"We have rice ___ lunch.", o:["for","in","on"], a:0, pt:"Nós comemos arroz no almoço."},
    {s:"Do you like cake? No, I ___.", o:["don't","doesn't","am not"], a:0, pt:"Você gosta de bolo? Não."}
  ]
},

{ id:"u13", t:"My house", sub:"There is e there are",
  expl:[
    {h:"Os cômodos", ex:[["house","casa"],["kitchen","cozinha"],["bedroom","quarto"],["bathroom","banheiro"],["living room","sala"],["balcony","varanda"],["yard","quintal"]]},
    {h:"Os móveis", ex:[["bed","cama"],["table / chair","mesa / cadeira"],["couch","sofá"],["fridge","geladeira"],["stove","fogão"],["lamp","abajur / luminária"],["mirror","espelho"]]},
    {h:"There is / There are", p:"É o nosso \"tem\" (de existir). <b>There is</b> (<b>There's</b>) para uma coisa, <b>There are</b> para várias.",
     ex:[["There's a lamp in the bedroom.","Tem um abajur no quarto."],["There are two chairs in the kitchen.","Tem duas cadeiras na cozinha."],["There are three bedrooms.","Tem três quartos."]]},
    {h:"Negativa", p:"<b>There isn't</b> + uma coisa. <b>There aren't any</b> + várias.",
     ex:[["There isn't a balcony.","Não tem varanda."],["There aren't any lamps in my bedroom.","Não tem abajures no meu quarto."]]},
    {h:"Perguntas", ex:[["Is there a mirror in the bathroom?","Tem um espelho no banheiro?"],["Yes, there is. / No, there isn't.","Sim, tem. / Não, não tem."],["Are there any chairs in the living room?","Tem cadeiras na sala?"],["Yes, there are. / No, there aren't.","Sim, tem. / Não, não tem."]]},
    {dica:"Para dizer que algo \"tem\" no sentido de existir em um lugar, use <b>there is/are</b>. Para posse, use <b>have</b>: <b>My house has a yard.</b> (Minha casa tem um quintal.)"}
  ],
  parecidas:[["bedroom","bed"],["kitchen","stove","fridge"],["living room","couch"]],
  vocab:[["kitchen","cozinha","a1/u9_kitchen"],["bedroom","quarto","a1/u9_bedroom"],["bathroom","banheiro","a1/u9_bathroom"],["living room","sala","a1/u9_living"],["balcony","varanda","a1/u9_balcony"],["yard","quintal","a1/u9_yard"],["bed","cama","a1/u9_bed"],["table","mesa","a1/u9_table"],["chair","cadeira","a1/u9_chair"],["couch","sofá","a1/u9_couch"],["fridge","geladeira","a1/u9_fridge"],["stove","fogão","a1/u9_stove"],["lamp","abajur","a1/u9_lamp"],["mirror","espelho","a1/u9_mirror"]],
  frases:[
    ["There's a lamp in the bedroom.","Tem um abajur no quarto.",["There is a lamp in the bedroom."]],
    ["There are two chairs in the kitchen.","Tem duas cadeiras na cozinha."],
    ["Is there a mirror in the bathroom?","Tem um espelho no banheiro?"],
    ["Yes, there is.","Sim, tem."],
    ["There isn't a balcony.","Não tem varanda.",["There is not a balcony.","There's no balcony."]],
    ["Are there any chairs in the living room?","Tem cadeiras na sala?"],
    ["No, there aren't.","Não, não tem.",["No, there are not."]],
    ["There's a big couch in the living room.","Tem um sofá grande na sala.",["There is a big couch in the living room."]],
    ["My house has a yard.","Minha casa tem um quintal."],
    ["There are three bedrooms.","Tem três quartos."],
    ["The fridge is in the kitchen.","A geladeira fica na cozinha."],
    ["There aren't any lamps in my bedroom.","Não tem abajures no meu quarto.",["There are not any lamps in my bedroom.","There are no lamps in my bedroom."]]
  ],
  gram:[
    {s:"There ___ a lamp in the bedroom.", o:["is","are","am"], a:0, pt:"Tem um abajur no quarto."},
    {s:"There ___ two chairs.", o:["are","is","am"], a:0, pt:"Tem duas cadeiras."},
    {s:"___ there a mirror?", o:["Is","Are","Do"], a:0, pt:"Tem um espelho?"},
    {s:"Are there any chairs? No, there ___.", o:["aren't","isn't","don't"], a:0, pt:"Tem cadeiras? Não, não tem."},
    {s:"There ___ a balcony. (não tem)", o:["isn't","aren't","don't"], a:0, pt:"Não tem varanda."},
    {s:"The stove is in the ___.", o:["kitchen","bedroom","bathroom"], a:0, pt:"O fogão fica na cozinha."},
    {s:"The bed is in the ___.", o:["bedroom","kitchen","yard"], a:0, pt:"A cama fica no quarto."},
    {s:"There are two ___. (sofás)", o:["couches","couch","a couch"], a:0, pt:"Tem dois sofás."},
    {s:"Is there a fridge? Yes, there ___.", o:["is","are","has"], a:0, pt:"Tem geladeira? Sim, tem."}
  ]
},

{ id:"u14", t:"Where is it?", sub:"Preposições de lugar",
  expl:[
    {h:"Onde está?", p:"<b>Where is</b> (<b>Where's</b>) para uma coisa, <b>Where are</b> para várias.",
     ex:[["Where is my phone?","Onde está o meu celular?"],["It's on the table.","Está em cima da mesa."],["Where are my sunglasses?","Onde estão os meus óculos de sol?"],["They're next to the laptop.","Estão ao lado do notebook."]]},
    {h:"Preposições de lugar", ex:[["in","dentro de / em"],["on","em cima de / sobre"],["under","embaixo de"],["next to","ao lado de"],["behind","atrás de"],["in front of","na frente de"],["between … and …","entre … e …"]]},
    {h:"Em casa", ex:[["My keys are in my bag.","Minhas chaves estão na minha bolsa."],["The dog is under the bed.","O cachorro está embaixo da cama."],["My backpack is behind the couch.","Minha mochila está atrás do sofá."]]},
    {h:"Na cidade", p:"<b>bank</b> banco · <b>park</b> parque · <b>supermarket</b> supermercado · <b>pharmacy</b> farmácia · <b>hotel</b> hotel · <b>museum</b> museu · <b>bus stop</b> ponto de ônibus",
     ex:[["The bank is next to the park.","O banco fica ao lado do parque."],["The pharmacy is between the hotel and the bank.","A farmácia fica entre o hotel e o banco."],["The bus stop is in front of the museum.","O ponto de ônibus fica na frente do museu."]]},
    {dica:"Em português, \"na mesa\" pode ser em cima ou dentro. Em inglês, separe: <b>on the table</b> (em cima) e <b>in the bag</b> (dentro)."}
  ],
  parecidas:[["bank","hotel","museum"]],
  vocab:[["in","dentro de"],["on","em cima de"],["under","embaixo de"],["next to","ao lado de"],["behind","atrás de"],["in front of","na frente de"],["between","entre"],["bank","banco","a1/u10_bank"],["park","parque","a1/u10_park"],["supermarket","supermercado","a1/u10_supermarket"],["pharmacy","farmácia","a1/u10_pharmacy"],["hotel","hotel","a1/u10_hotel"],["museum","museu","a1/u10_museum"],["bus stop","ponto de ônibus","a1/u10_busstop"]],
  frases:[
    ["Where is my phone?","Onde está o meu celular?",["Where's my phone?"]],
    ["It's on the table.","Está em cima da mesa.",["It is on the table."]],
    ["My keys are in my bag.","Minhas chaves estão na minha bolsa."],
    ["The dog is under the bed.","O cachorro está embaixo da cama.",["The dog's under the bed."]],
    ["Where are my sunglasses?","Onde estão os meus óculos de sol?"],
    ["They're next to the laptop.","Estão ao lado do notebook.",["They are next to the laptop."]],
    ["The bank is next to the park.","O banco fica ao lado do parque."],
    ["The pharmacy is between the hotel and the bank.","A farmácia fica entre o hotel e o banco."],
    ["Is there a supermarket next to the hotel?","Tem um supermercado ao lado do hotel?"],
    ["The bus stop is in front of the museum.","O ponto de ônibus fica na frente do museu."],
    ["My backpack is behind the couch.","Minha mochila está atrás do sofá."],
    ["Where's the bathroom?","Onde fica o banheiro?",["Where is the bathroom?"]]
  ],
  gram:[
    {s:"My phone is ___ the table. (em cima)", o:["on","in","under"], a:0, pt:"Meu celular está em cima da mesa."},
    {s:"My keys are ___ my bag. (dentro)", o:["in","on","behind"], a:0, pt:"Minhas chaves estão na minha bolsa."},
    {s:"The dog is ___ the bed. (embaixo)", o:["under","on","between"], a:0, pt:"O cachorro está embaixo da cama."},
    {s:"The bank is ___ the park. (ao lado)", o:["next to","in front","between"], a:0, pt:"O banco fica ao lado do parque."},
    {s:"The pharmacy is ___ the hotel and the bank.", o:["between","behind","on"], a:0, pt:"A farmácia fica entre o hotel e o banco."},
    {s:"The bus stop is in ___ of the museum.", o:["front","next","behind"], a:0, pt:"O ponto de ônibus fica na frente do museu."},
    {s:"___ are my sunglasses?", o:["Where","What","How"], a:0, pt:"Onde estão os meus óculos de sol?"},
    {s:"___ is the bathroom?", o:["Where","What","How"], a:0, pt:"Onde fica o banheiro?"},
    {s:"My backpack is ___ the couch. (atrás)", o:["behind","under","in"], a:0, pt:"Minha mochila está atrás do sofá."}
  ]
},

{ id:"u15", t:"I can / I can't", sub:"Habilidades com can",
  expl:[
    {h:"can: saber, conseguir, poder", p:"<b>can</b> + verbo mostra o que a pessoa sabe ou consegue fazer. É igual para todos os pronomes, sem -s e sem \"to\".",
     ex:[["I can swim.","Eu sei nadar."],["My brother can play chess.","Meu irmão sabe jogar xadrez."],["We can ride a bike.","Nós sabemos andar de bicicleta."]]},
    {dica:"Errado: \"He cans swim\" ou \"I can to swim\". Certo: <b>He can swim</b>, <b>I can swim</b>."},
    {h:"Negativa", p:"<b>can't</b> = cannot.",
     ex:[["She can't drive.","Ela não sabe dirigir."],["I can't sing, but I can dance.","Eu não sei cantar, mas sei dançar."]]},
    {h:"Perguntas", ex:[["Can you cook?","Você sabe cozinhar?"],["Yes, I can. / No, I can't.","Sim, sei. / Não, não sei."],["Can he speak English?","Ele sabe falar inglês?"]]},
    {h:"Habilidades", ex:[["swim / cook / drive","nadar / cozinhar / dirigir"],["sing / dance / draw","cantar / dançar / desenhar"],["ride a bike","andar de bicicleta"],["play chess","jogar xadrez"],["skate / surf","andar de skate / surfar"],["fix things","consertar coisas"],["speak English","falar inglês"]]},
    {h:"Muito bem", p:"<b>very well</b> = muito bem. Vem depois do verbo.",
     ex:[["She can draw very well.","Ela desenha muito bem."],["My father can fix things.","Meu pai sabe consertar coisas."]]}
  ],
  parecidas:[["skate","surf"],["sing","dance"]],
  vocab:[["swim","nadar","a1/u8_swim"],["cook","cozinhar","a1/u8_cook"],["drive","dirigir","a1/u8_drive"],["sing","cantar","a1/u8_sing"],["dance","dançar","a1/u7_dancing"],["draw","desenhar","a1/u8_draw"],["ride a bike","andar de bicicleta","a1/u8_bike"],["play chess","jogar xadrez","a1/u8_chess"],["skate","andar de skate","a1/u8_skate"],["surf","surfar","a1/u8_surf"],["fix things","consertar coisas","a1/u8_fix"],["speak English","falar inglês","a1/u8_speak"]],
  frases:[
    ["I can swim.","Eu sei nadar."],
    ["She can't drive.","Ela não sabe dirigir.",["She cannot drive.","She can not drive."]],
    ["Can you cook?","Você sabe cozinhar?"],
    ["Yes, I can.","Sim, sei."],
    ["No, I can't.","Não, não sei.",["No, I cannot."]],
    ["My brother can play chess.","Meu irmão sabe jogar xadrez."],
    ["Can he speak English?","Ele sabe falar inglês?"],
    ["I can't sing, but I can dance.","Eu não sei cantar, mas sei dançar.",["I cannot sing, but I can dance."]],
    ["We can ride a bike.","Nós sabemos andar de bicicleta."],
    ["My father can fix things.","Meu pai sabe consertar coisas."],
    ["Can your sister surf?","Sua irmã sabe surfar?"],
    ["She can draw very well.","Ela desenha muito bem."]
  ],
  gram:[
    {s:"I ___ swim.", o:["can","am","do"], a:0, pt:"Eu sei nadar."},
    {s:"She ___ drive. (não sabe)", o:["can't","isn't","don't"], a:0, pt:"Ela não sabe dirigir."},
    {s:"___ you cook? (sabe)", o:["Can","Are","Is"], a:0, pt:"Você sabe cozinhar?"},
    {s:"Can you sing? Yes, I ___.", o:["can","do","am"], a:0, pt:"Você sabe cantar? Sim, sei."},
    {s:"Can he surf? No, he ___.", o:["can't","doesn't","isn't"], a:0, pt:"Ele sabe surfar? Não."},
    {s:"He can ___ chess.", o:["play","plays","to play"], a:0, pt:"Ele sabe jogar xadrez."},
    {s:"My father can ___ things.", o:["fix","fixes","to fix"], a:0, pt:"Meu pai sabe consertar coisas."},
    {s:"I can't sing, ___ I can dance.", o:["but","the","a"], a:0, pt:"Eu não sei cantar, mas sei dançar."},
    {s:"She can draw very ___.", o:["well","good","big"], a:0, pt:"Ela desenha muito bem."}
  ]
},

{ id:"u16", t:"Clothes and right now", sub:"Roupas e present continuous",
  expl:[
    {h:"Roupas", ex:[["shirt / T-shirt","camisa / camiseta"],["pants / jeans","calça / calça jeans"],["dress / skirt","vestido / saia"],["jacket / sweater","jaqueta / suéter"],["shoes / sneakers / socks","sapatos / tênis / meias"],["hat / cap","chapéu / boné"]]},
    {h:"Present continuous: o que está acontecendo agora", p:"<b>am / is / are</b> + verbo com <b>-ing</b>. <b>right now</b> = agora mesmo.",
     ex:[["I'm wearing jeans and a T-shirt.","Estou usando calça jeans e camiseta."],["She's wearing a red dress.","Ela está usando um vestido vermelho."],["My son is sleeping right now.","Meu filho está dormindo agora."],["We're having lunch right now.","Nós estamos almoçando agora."]]},
    {h:"Como escrever o -ing", p:"Na maioria, é só somar <b>-ing</b>: <b>wearing</b>, <b>sleeping</b>, <b>waiting</b>, <b>texting</b>, <b>working</b>, <b>doing</b>. Se termina em -e, tira o e: <b>having</b>, <b>dancing</b>."},
    {h:"Negativa e perguntas", ex:[["He isn't working today.","Ele não está trabalhando hoje."],["What are you doing?","O que você está fazendo?"],["I'm waiting for the bus.","Estou esperando o ônibus."],["Are you texting your mother?","Você está mandando mensagem para sua mãe?"],["Yes, I am. / No, I'm not.","Sim, estou. / Não, não estou."]]},
    {dica:"Rotina usa o present simple: <b>I wear jeans on Friday</b>. O que está acontecendo agora usa o present continuous: <b>I'm wearing jeans right now</b>."}
  ],
  parecidas:[["shirt","T-shirt","sweater","jacket"],["shoes","sneakers","socks"],["pants","jeans"],["dress","skirt"],["hat","cap"]],
  vocab:[["shirt","camisa","a1/u12_shirt"],["T-shirt","camiseta","a1/u12_t-shirt"],["pants","calça","a1/u12_pants"],["jeans","calça jeans","a1/u12_jeans"],["dress","vestido","a1/u12_dress"],["skirt","saia","a1/u12_skirt"],["jacket","jaqueta","a1/u12_jacket"],["sweater","suéter","a1/u12_sweater"],["shoes","sapatos","a1/u12_shoes"],["sneakers","tênis","a1/u12_sneakers"],["socks","meias","a1/u12_socks"],["hat","chapéu","a1/u12_hat"],["cap","boné","a1/u12_cap"],["wearing","usando (roupa)","a1/u14_wear"],["sleeping","dormindo","a1/u14_sleep"],["waiting","esperando","a1/u14_wait"]],
  frases:[
    ["I'm wearing jeans and a T-shirt.","Estou usando calça jeans e camiseta.",["I am wearing jeans and a T-shirt."]],
    ["She's wearing a red dress.","Ela está usando um vestido vermelho.",["She is wearing a red dress."]],
    ["What are you doing?","O que você está fazendo?"],
    ["I'm waiting for the bus.","Estou esperando o ônibus.",["I am waiting for the bus."]],
    ["My son is sleeping right now.","Meu filho está dormindo agora.",["My son's sleeping right now.","My son is sleeping now."]],
    ["He isn't working today.","Ele não está trabalhando hoje.",["He is not working today.","He's not working today."]],
    ["Are you texting your mother?","Você está mandando mensagem para sua mãe?"],
    ["Yes, I am.","Sim, estou."],
    ["They're wearing black sneakers.","Eles estão usando tênis pretos.",["They are wearing black sneakers."]],
    ["Is she wearing a hat?","Ela está usando um chapéu?"],
    ["No, she isn't. She's wearing a cap.","Não. Ela está usando um boné.",["No, she is not. She is wearing a cap.","No, she's not. She's wearing a cap."]],
    ["We're having lunch right now.","Nós estamos almoçando agora.",["We are having lunch right now.","We're having lunch now."]]
  ],
  gram:[
    {s:"I'm ___ jeans.", o:["wearing","wear","wears"], a:0, pt:"Estou usando calça jeans."},
    {s:"She ___ sleeping.", o:["is","are","am"], a:0, pt:"Ela está dormindo."},
    {s:"They ___ waiting for the bus.", o:["are","is","am"], a:0, pt:"Eles estão esperando o ônibus."},
    {s:"What are you ___?", o:["doing","do","does"], a:0, pt:"O que você está fazendo?"},
    {s:"He ___ working today. (não está)", o:["isn't","doesn't","don't"], a:0, pt:"Ele não está trabalhando hoje."},
    {s:"___ you texting your mother?", o:["Are","Do","Is"], a:0, pt:"Você está mandando mensagem para sua mãe?"},
    {s:"Is she wearing a hat? No, she ___.", o:["isn't","doesn't","aren't"], a:0, pt:"Ela está usando chapéu? Não."},
    {s:"We're ___ lunch right now.", o:["having","have","has"], a:0, pt:"Nós estamos almoçando agora."},
    {s:"I'm wearing black ___. (tênis)", o:["sneakers","socks","hat"], a:0, pt:"Estou usando tênis pretos."}
  ]
},

{ id:"u17", t:"Weather and seasons", sub:"O tempo e as estações",
  expl:[
    {h:"Como está o tempo?", ex:[["What's the weather like?","Como está o tempo?"],["It's sunny.","Está ensolarado."],["It's cloudy.","Está nublado."],["It's rainy. / It's raining.","Está chuvoso. / Está chovendo."],["It's windy.","Está ventando."],["It's stormy.","Está com tempestade."],["It's hot. / It's cold.","Está quente. / Está frio."]]},
    {dica:"O tempo sempre começa com <b>It</b>: <b>It's hot</b>. Nunca \"Is hot\", porque em inglês a frase precisa de sujeito."},
    {h:"Neve", ex:[["snow","neve"],["It snows in Canada.","Neva no Canadá."]]},
    {h:"As estações", p:"<b>spring</b> primavera · <b>summer</b> verão · <b>fall</b> outono (no inglês britânico, autumn) · <b>winter</b> inverno. Use <b>in the</b>: <b>in the summer</b>. <b>season</b> = estação, <b>favorite</b> = favorito.",
     ex:[["I like summer.","Eu gosto do verão."],["It's very cold in the winter.","Faz muito frio no inverno."],["My favorite season is spring.","Minha estação favorita é a primavera."],["It isn't hot in the fall.","Não faz calor no outono."]]}
  ],
  parecidas:[["sunny","hot","summer"],["cold","winter","snow"],["rainy","stormy","cloudy"]],
  vocab:[["sunny","ensolarado","a1/u15_sunny"],["cloudy","nublado","a1/u15_cloudy"],["rainy","chuvoso","a1/u15_rainy"],["windy","ventando","a1/u15_windy"],["stormy","com tempestade","a1/u15_stormy"],["snow","neve","a1/u15_snow"],["hot","quente","a1/u15_hot"],["cold","frio","a1/u15_cold"],["spring","primavera","a1/u15_spring"],["summer","verão","a1/u15_summer"],["fall","outono","a1/u15_autumn-fall"],["winter","inverno","a1/u15_winter"]],
  frases:[
    ["What's the weather like?","Como está o tempo?",["What is the weather like?"]],
    ["It's sunny and hot.","Está ensolarado e quente.",["It is sunny and hot."]],
    ["It's cold today.","Está frio hoje.",["It is cold today."]],
    ["It's raining.","Está chovendo.",["It is raining."]],
    ["Is it windy?","Está ventando?"],
    ["No, it isn't. It's cloudy.","Não. Está nublado.",["No, it is not. It is cloudy.","No, it's not. It's cloudy."]],
    ["I like summer.","Eu gosto do verão.",["I like the summer."]],
    ["It's very cold in the winter.","Faz muito frio no inverno.",["It is very cold in the winter.","It's very cold in winter."]],
    ["It snows in Canada.","Neva no Canadá."],
    ["My favorite season is spring.","Minha estação favorita é a primavera.",["My favourite season is spring."]],
    ["It's stormy today.","Está com tempestade hoje.",["It is stormy today."]],
    ["It isn't hot in the fall.","Não faz calor no outono.",["It is not hot in the fall.","It's not hot in the fall."]]
  ],
  gram:[
    {s:"___ hot today.", o:["It's","Is","They're"], a:0, pt:"Está quente hoje."},
    {s:"What's the ___ like?", o:["weather","time","color"], a:0, pt:"Como está o tempo?"},
    {s:"It's ___. (chovendo)", o:["raining","snows","hot"], a:0, pt:"Está chovendo."},
    {s:"It's ___ today. (ensolarado)", o:["sunny","cloudy","cold"], a:0, pt:"Está ensolarado hoje."},
    {s:"It's very cold ___ the winter.", o:["in","on","at"], a:0, pt:"Faz muito frio no inverno."},
    {s:"Is it windy? No, it ___.", o:["isn't","doesn't","aren't"], a:0, pt:"Está ventando? Não."},
    {s:"My favorite ___ is summer.", o:["season","weather","time"], a:0, pt:"Minha estação favorita é o verão."},
    {s:"It ___ in Canada. (neva)", o:["snows","snow","is"], a:0, pt:"Neva no Canadá."},
    {s:"___ is very cold. (inverno)", o:["Winter","Summer","Spring"], a:0, pt:"O inverno é muito frio."}
  ]
},

{ id:"u18", t:"How often?", sub:"Advérbios de frequência",
  expl:[
    {h:"Com que frequência?", ex:[["always","sempre (100%)"],["usually","geralmente"],["often","com frequência"],["sometimes","às vezes"],["never","nunca (0%)"]]},
    {h:"Onde colocar", p:"O advérbio vem <b>antes</b> do verbo, mas <b>depois</b> de am / is / are.",
     ex:[["I always have breakfast.","Eu sempre tomo café da manhã."],["She never drinks coffee.","Ela nunca bebe café."],["He usually plays video games at night.","Ele geralmente joga videogame à noite."],["I'm always tired on Friday.","Eu sempre estou cansado na sexta."]]},
    {dica:"Errado: \"She drinks never coffee\". Certo: <b>She never drinks coffee</b>. Com o be, o advérbio vem depois: <b>He is never tired</b>."},
    {h:"How often…?", p:"<b>once</b> = uma vez · <b>twice</b> = duas vezes · <b>three times</b> = três vezes · <b>a week</b> = por semana · <b>every day</b> = todo dia · <b>every weekend</b> = todo fim de semana.",
     ex:[["How often do you exercise?","Com que frequência você faz exercício?"],["I exercise three times a week.","Eu faço exercício três vezes por semana."],["I go shopping once a week.","Eu faço compras uma vez por semana."],["My sister reads every day.","Minha irmã lê todo dia."]]},
    {h:"Atividades", ex:[["read / cook / exercise","ler / cozinhar / fazer exercício"],["eat out / go out","comer fora / sair"],["go shopping / travel","fazer compras / viajar"],["play video games","jogar videogame"],["do homework","fazer lição de casa"],["clean the house","limpar a casa"],["sleep late","dormir até tarde"],["drink coffee","beber café"]]}
  ],
  parecidas:[["eat out","go out"],["cook","clean the house"]],
  vocab:[["always","sempre"],["usually","geralmente"],["sometimes","às vezes"],["never","nunca"],["read","ler","a1/u6_read"],["cook","cozinhar","a1/u6_cook"],["exercise","fazer exercício","a1/u6_exercise"],["eat out","comer fora","a1/u6_eatout"],["go shopping","fazer compras","a1/u6_shopping"],["travel","viajar","a1/u6_travel"],["play video games","jogar videogame","a1/u6_videogames"],["do homework","fazer lição de casa","a1/u6_homework"],["clean the house","limpar a casa","a1/u6_clean"],["sleep late","dormir até tarde","a1/u6_sleeplate"],["drink coffee","beber café","a1/u6_coffee"]],
  frases:[
    ["I always have breakfast.","Eu sempre tomo café da manhã."],
    ["She never drinks coffee.","Ela nunca bebe café."],
    ["How often do you exercise?","Com que frequência você faz exercício?"],
    ["I exercise three times a week.","Eu faço exercício três vezes por semana."],
    ["We sometimes eat out on Friday.","Nós às vezes comemos fora na sexta.",["Sometimes we eat out on Friday."]],
    ["He usually plays video games at night.","Ele geralmente joga videogame à noite."],
    ["I go shopping once a week.","Eu faço compras uma vez por semana."],
    ["Do you often travel?","Você viaja com frequência?",["Do you travel often?"]],
    ["My sister reads every day.","Minha irmã lê todo dia."],
    ["I never sleep late on Monday.","Eu nunca durmo até tarde na segunda."],
    ["They clean the house every weekend.","Eles limpam a casa todo fim de semana."],
    ["I'm always tired on Friday.","Eu sempre estou cansado na sexta.",["I am always tired on Friday."]]
  ],
  gram:[
    {s:"I ___ have breakfast. (sempre)", o:["always","never","sometimes"], a:0, pt:"Eu sempre tomo café da manhã."},
    {s:"She ___ drinks coffee. (nunca)", o:["never","always","usually"], a:0, pt:"Ela nunca bebe café."},
    {s:"How ___ do you exercise?", o:["often","old","color"], a:0, pt:"Com que frequência você faz exercício?"},
    {s:"I go shopping ___ a week. (uma vez)", o:["once","one","twice"], a:0, pt:"Eu faço compras uma vez por semana."},
    {s:"I'm ___ tired on Friday. (sempre)", o:["always","often","never"], a:0, pt:"Eu sempre estou cansado na sexta."},
    {s:"She ___ on Sunday. (sempre cozinha)", o:["always cooks","cooks always","always cook"], a:0, pt:"Ela sempre cozinha no domingo."},
    {s:"He ___ tired. (nunca está)", o:["is never","never is","never"], a:0, pt:"Ele nunca está cansado."},
    {s:"They clean the house ___ weekend.", o:["every","once","always"], a:0, pt:"Eles limpam a casa todo fim de semana."},
    {s:"Do you ___ travel? (com frequência)", o:["often","every","once"], a:0, pt:"Você viaja com frequência?"}
  ]
},

{ id:"u19", t:"Shopping", sub:"Preços, números até 100 e compras",
  parecidas:[["cheap", "expensive", "size"]],
  expl:[
    {h:"Números de 21 a 99", p:"Junte a dezena e o número com hífen: <b>twenty-one</b> 21 · <b>twenty-five</b> 25 · <b>thirty-five</b> 35 · <b>forty-nine</b> 49 · <b>fifty-two</b> 52 · <b>seventy-eight</b> 78 · <b>ninety-nine</b> 99 · <b>one hundred</b> 100"},
    {h:"Quanto custa?", p:"<b>How much is</b> para uma coisa, <b>How much are</b> para várias. O preço é em <b>dollars</b>.",
     ex:[["How much is this T-shirt?","Quanto custa esta camiseta?"],["It's twenty dollars.","Custa vinte dólares."],["How much are these shoes?","Quanto custam estes sapatos?"],["They're forty-nine dollars.","Custam quarenta e nove dólares."]]},
    {h:"Barato ou caro?", ex:[["These sneakers are cheap.","Estes tênis são baratos."],["It's very expensive!","É muito caro!"]]},
    {h:"Na loja", ex:[["Can I help you?","Posso ajudar?"],["I'm looking for a jacket.","Estou procurando uma jaqueta."],["What size are you?","Qual é o seu tamanho?"],["Small, medium or large?","Pequeno, médio ou grande?"],["Medium, please.","Médio, por favor."],["Can I try it on?","Posso experimentar?"],["The fitting room is behind you.","O provador fica atrás de você."],["I'd like this dress, please.","Eu gostaria deste vestido, por favor."]]},
    {dica:"Para preço, use <b>How much</b>, nunca \"How many\". E fale o número antes de <b>dollars</b>: <b>twenty dollars</b>, mesmo escrevendo $20."}
  ],
  vocab:[["how much","quanto custa"],["dollars","dólares"],["cheap","barato","x/a1_cheap"],["expensive","caro","x/a1_expensive"],["size","tamanho","x/a1_size"],["medium","médio"],["large","grande (tamanho)"],["fitting room","provador","a1/u12_fitting"],["twenty-five","vinte e cinco"],["forty-nine","quarenta e nove"],["ninety-nine","noventa e nove"],["one hundred","cem"]],
  frases:[
    ["How much is this T-shirt?","Quanto custa esta camiseta?"],
    ["It's twenty dollars.","Custa vinte dólares.",["It is twenty dollars.","It's 20 dollars."]],
    ["How much are these shoes?","Quanto custam estes sapatos?"],
    ["They're forty-nine dollars.","Custam quarenta e nove dólares.",["They are forty-nine dollars.","They're 49 dollars.","They're forty nine dollars."]],
    ["Can I help you?","Posso ajudar?"],
    ["I'm looking for a jacket.","Estou procurando uma jaqueta.",["I am looking for a jacket."]],
    ["What size are you?","Qual é o seu tamanho?"],
    ["Medium, please.","Médio, por favor."],
    ["Can I try it on?","Posso experimentar?"],
    ["These sneakers are cheap.","Estes tênis são baratos."],
    ["It's very expensive!","É muito caro!",["It is very expensive!"]],
    ["I'd like this dress, please.","Eu gostaria deste vestido, por favor.",["I would like this dress, please."]]
  ],
  gram:[
    {s:"How ___ is this T-shirt?", o:["much","often","color"], a:0, pt:"Quanto custa esta camiseta?"},
    {s:"How much ___ these shoes?", o:["are","is","am"], a:0, pt:"Quanto custam estes sapatos?"},
    {s:"How much is this cap? ___ fifteen dollars.", o:["It's","They're","These"], a:0, pt:"Quanto custa este boné? Custa quinze dólares."},
    {s:"How much are these socks? ___ ten dollars.", o:["They're","It's","This"], a:0, pt:"Quanto custam estas meias? Custam dez dólares."},
    {s:"25 = ___", o:["twenty-five","fifty-two","twelve"], a:0, pt:"vinte e cinco"},
    {s:"99 = ___", o:["ninety-nine","nineteen","nine"], a:0, pt:"noventa e nove"},
    {s:"It's very ___. (caro)", o:["expensive","cheap","big"], a:0, pt:"É muito caro."},
    {s:"I'm looking ___ a jacket.", o:["for","at","on"], a:0, pt:"Estou procurando uma jaqueta."},
    {s:"Can I ___ it on?", o:["try","wear","have"], a:0, pt:"Posso experimentar?"}
  ]
},

{ id:"u20", t:"Was and were", sub:"O passado do verbo to be",
  expl:[
    {h:"was e were", p:"O passado de am e is é <b>was</b>. O passado de are é <b>were</b>.",
     ex:[["I was / he was / she was / it was","eu estava / ele estava / ela estava / estava"],["you were / we were / they were","você estava / nós estávamos / eles estavam"]]},
    {h:"Quando?", p:"<b>yesterday</b> ontem · <b>last night</b> ontem à noite · <b>last week</b> semana passada · <b>last weekend</b> fim de semana passado",
     ex:[["I was at home yesterday.","Eu estava em casa ontem."],["We were at the park last weekend.","Nós estávamos no parque no fim de semana passado."],["It was cold yesterday.","Estava frio ontem."]]},
    {h:"Onde?", p:"<b>at home</b> em casa · <b>at work</b> no trabalho · <b>at school</b> na escola · <b>at the park</b> no parque · <b>at the hospital</b> no hospital"},
    {h:"Negativa", p:"<b>wasn't</b> = was not · <b>weren't</b> = were not",
     ex:[["She wasn't at work on Monday.","Ela não estava no trabalho na segunda."],["They weren't tired.","Eles não estavam cansados."]]},
    {h:"Perguntas", ex:[["Were you at the museum?","Você estava no museu?"],["Yes, I was. / No, I wasn't.","Sim, estava. / Não, não estava."],["Was he at the hospital?","Ele estava no hospital?"],["Where were you last night?","Onde você estava ontem à noite?"]]},
    {h:"Nascer", p:"Para dizer onde nasceu, use <b>was born</b>.", ex:[["I was born in Brazil.","Eu nasci no Brasil."]]},
    {dica:"Errado: \"I were\" ou \"they was\". Certo: <b>I was</b>, <b>they were</b>."}
  ],
  parecidas:[["at the park","at the museum","at the hotel"]],
  vocab:[["was","era / estava (I, he, she, it)"],["were","eram / estavam (you, we, they)"],["yesterday","ontem"],["last night","ontem à noite"],["last weekend","fim de semana passado"],["at home","em casa"],["at work","no trabalho"],["at school","na escola","a1/u4_school"],["at the park","no parque","a1/u10_park"],["at the museum","no museu","a1/u10_museum"],["at the hospital","no hospital","a1/u4_hospital"],["at the hotel","no hotel","a1/u10_hotel"],["born","nascido"]],
  frases:[
    ["I was at home yesterday.","Eu estava em casa ontem."],
    ["We were at the park last weekend.","Nós estávamos no parque no fim de semana passado."],
    ["She wasn't at work on Monday.","Ela não estava no trabalho na segunda.",["She was not at work on Monday."]],
    ["Were you at the museum?","Você estava no museu?"],
    ["Yes, I was.","Sim, estava."],
    ["No, they weren't.","Não, eles não estavam.",["No, they were not."]],
    ["Where were you last night?","Onde você estava ontem à noite?"],
    ["I was born in Brazil.","Eu nasci no Brasil."],
    ["My mother and father were tired.","Minha mãe e meu pai estavam cansados."],
    ["It was cold yesterday.","Estava frio ontem."],
    ["Was he at the hospital?","Ele estava no hospital?"],
    ["The hotel was very expensive.","O hotel era muito caro."]
  ],
  gram:[
    {s:"I ___ at home yesterday.", o:["was","were","am"], a:0, pt:"Eu estava em casa ontem."},
    {s:"We ___ at the park last weekend.", o:["were","was","are"], a:0, pt:"Nós estávamos no parque no fim de semana passado."},
    {s:"She ___ at work on Monday. (não estava)", o:["wasn't","weren't","isn't"], a:0, pt:"Ela não estava no trabalho na segunda."},
    {s:"___ you at the museum yesterday?", o:["Were","Was","Are"], a:0, pt:"Você estava no museu ontem?"},
    {s:"Was he at home? Yes, he ___.", o:["was","were","is"], a:0, pt:"Ele estava em casa? Sim, estava."},
    {s:"Were they tired? No, they ___.", o:["weren't","wasn't","aren't"], a:0, pt:"Eles estavam cansados? Não."},
    {s:"Where ___ you last night?", o:["were","was","are"], a:0, pt:"Onde você estava ontem à noite?"},
    {s:"I was ___ in Brazil.", o:["born","at","from"], a:0, pt:"Eu nasci no Brasil."},
    {s:"It ___ cold yesterday.", o:["was","were","is"], a:0, pt:"Estava frio ontem."}
  ]
},

{ id:"u21", t:"Past simple: regular verbs", sub:"O passado com -ed",
  expl:[
    {h:"Passado com -ed", p:"Para falar do que já aconteceu, a maioria dos verbos ganha <b>-ed</b>. É igual para todos os pronomes.",
     ex:[["work → worked","trabalhar → trabalhou"],["watch → watched","assistir → assistiu"],["visit → visited","visitar → visitou"],["clean → cleaned","limpar → limpou"],["cook → cooked","cozinhar → cozinhou"],["walk → walked","andar → andou"],["stay → stayed","ficar → ficou"],["travel → traveled","viajar → viajou"],["relax → relaxed","relaxar → relaxou"]]},
    {h:"Regras de escrita", p:"Terminou em -e, só põe <b>-d</b>: <b>like → liked</b>, <b>dance → danced</b>. Consoante + y vira <b>-ied</b>: <b>study → studied</b>."},
    {h:"Exemplos", ex:[["I watched TV last night.","Eu assisti TV ontem à noite."],["We visited my grandmother on Sunday.","Nós visitamos minha avó no domingo."],["They traveled to Spain last week.","Eles viajaram para a Espanha semana passada."],["We stayed home last weekend.","Nós ficamos em casa no fim de semana passado."]]},
    {h:"Negativa e perguntas", p:"Use <b>didn't</b> (= did not) e <b>Did</b>. Com eles, o verbo volta ao normal, sem -ed.",
     ex:[["I didn't work on Saturday.","Eu não trabalhei no sábado."],["Did you study English yesterday?","Você estudou inglês ontem?"],["Yes, I did. / No, I didn't.","Sim. / Não."],["Did she like the hotel?","Ela gostou do hotel?"]]},
    {dica:"Errado: \"Did you watched?\" ou \"I didn't worked\". Certo: <b>Did you watch?</b>, <b>I didn't work</b>."}
  ],
  parecidas:[["watched TV","played games"],["stayed home","relaxed"]],
  vocab:[["watched TV","assistiu TV","a1/u16_watch"],["cleaned","limpou","a1/u16_clean"],["visited","visitou","a1/u16_visit"],["walked","andou / caminhou","a1/u16_walk"],["traveled","viajou","a1/u16_travel"],["stayed home","ficou em casa","a1/u16_stay"],["relaxed","relaxou","a1/u16_relax"],["played games","jogou","a1/u16_games"],["cooked","cozinhou","a1/u8_cook"],["studied","estudou","a1/u5_study"],["danced","dançou","a1/u7_dancing"],["worked","trabalhou"]],
  frases:[
    ["I watched TV last night.","Eu assisti TV ontem à noite."],
    ["We visited my grandmother on Sunday.","Nós visitamos minha avó no domingo."],
    ["She cleaned the house yesterday.","Ela limpou a casa ontem."],
    ["They traveled to Spain last week.","Eles viajaram para a Espanha semana passada.",["They travelled to Spain last week."]],
    ["I didn't work on Saturday.","Eu não trabalhei no sábado.",["I did not work on Saturday."]],
    ["Did you study English yesterday?","Você estudou inglês ontem?"],
    ["Yes, I did.","Sim."],
    ["No, he didn't.","Não, ele não.",["No, he did not."]],
    ["My brother cooked dinner.","Meu irmão fez o jantar."],
    ["We stayed home last weekend.","Nós ficamos em casa no fim de semana passado."],
    ["Did she like the hotel?","Ela gostou do hotel?"],
    ["I walked the dog and relaxed.","Eu passeei com o cachorro e relaxei."]
  ],
  gram:[
    {s:"I ___ TV last night.", o:["watched","watch","watches"], a:0, pt:"Eu assisti TV ontem à noite."},
    {s:"She ___ the house yesterday.", o:["cleaned","cleans","clean"], a:0, pt:"Ela limpou a casa ontem."},
    {s:"I ___ my grandmother on Sunday. (visitei)", o:["visited","visit","visits"], a:0, pt:"Eu visitei minha avó no domingo."},
    {s:"My sister ___ English yesterday.", o:["studied","studies","study"], a:0, pt:"Minha irmã estudou inglês ontem."},
    {s:"I ___ work on Saturday. (não trabalhei)", o:["didn't","don't","wasn't"], a:0, pt:"Eu não trabalhei no sábado."},
    {s:"___ you cook dinner yesterday?", o:["Did","Do","Were"], a:0, pt:"Você fez o jantar ontem?"},
    {s:"Did you like it? Yes, I ___.", o:["did","do","was"], a:0, pt:"Você gostou? Sim."},
    {s:"Did he travel? No, he ___.", o:["didn't","doesn't","wasn't"], a:0, pt:"Ele viajou? Não."},
    {s:"Did you ___ English yesterday?", o:["study","studied","studies"], a:0, pt:"Você estudou inglês ontem?"}
  ]
},

{ id:"u22", t:"Past simple: irregular verbs", sub:"Os verbos irregulares mais usados",
  expl:[
    {h:"Verbos que não usam -ed", p:"Alguns verbos têm um passado próprio. Esses oito são os mais usados no dia a dia.",
     ex:[["go → went","ir → foi"],["have → had","ter / comer → teve / comeu"],["eat → ate","comer → comeu"],["see → saw","ver → viu"],["do → did","fazer → fez"],["get up → got up","levantar → levantou"],["make → made","fazer / preparar → fez"],["come home → came home","chegar em casa → chegou em casa"]]},
    {h:"Exemplos", ex:[["I went to the park yesterday.","Eu fui ao parque ontem."],["We had pizza for dinner.","Nós comemos pizza no jantar."],["She got up at six.","Ela se levantou às seis."],["I saw my friend at the supermarket.","Eu vi meu amigo no supermercado."],["He made dinner last night.","Ele fez o jantar ontem à noite."],["They came home at eleven.","Eles chegaram em casa às onze."],["I did my homework and ate cake.","Eu fiz minha lição e comi bolo."]]},
    {h:"Negativa e perguntas", p:"Igual aos regulares: <b>didn't</b> e <b>Did</b> + verbo normal.",
     ex:[["I didn't go out last weekend.","Eu não saí no fim de semana passado."],["Did you see Tom yesterday?","Você viu o Tom ontem?"],["What did you do on Saturday?","O que você fez no sábado?"]]},
    {dica:"Com <b>didn't</b> e <b>Did</b>, o verbo volta ao normal: <b>Did you go?</b> (nunca \"Did you went?\")."}
  ],
  parecidas:[["had breakfast","ate pizza"]],
  vocab:[["went","foi"],["went out","saiu","a1/u16_goout"],["had breakfast","tomou café da manhã","a1/u5_breakfast"],["ate pizza","comeu pizza","a1/u11_pizza"],["saw","viu"],["did homework","fez lição de casa","a1/u6_homework"],["got up","levantou","a1/u5_getup"],["made dinner","fez o jantar","a1/u6_cook"],["came home","chegou em casa"],["had","teve / comeu"],["ate","comeu"],["did","fez"]],
  frases:[
    ["I went to the park yesterday.","Eu fui ao parque ontem."],
    ["We had pizza for dinner.","Nós comemos pizza no jantar.",["We ate pizza for dinner."]],
    ["She got up at six.","Ela se levantou às seis.",["She got up at six o'clock."]],
    ["I saw my friend at the supermarket.","Eu vi meu amigo no supermercado."],
    ["He made dinner last night.","Ele fez o jantar ontem à noite."],
    ["They came home at eleven.","Eles chegaram em casa às onze.",["They came home at eleven o'clock."]],
    ["I didn't go out last weekend.","Eu não saí no fim de semana passado.",["I did not go out last weekend."]],
    ["Did you see Tom yesterday?","Você viu o Tom ontem?"],
    ["No, I didn't.","Não, não vi.",["No, I did not."]],
    ["What did you do on Saturday?","O que você fez no sábado?"],
    ["I did my homework and ate cake.","Eu fiz minha lição e comi bolo."],
    ["Did she have breakfast?","Ela tomou café da manhã?"]
  ],
  gram:[
    {s:"I ___ to the park yesterday.", o:["went","go","goes"], a:0, pt:"Eu fui ao parque ontem."},
    {s:"We ___ pizza for dinner. (comemos)", o:["had","have","has"], a:0, pt:"Nós comemos pizza no jantar."},
    {s:"She ___ up at six. (levantou)", o:["got","get","gets"], a:0, pt:"Ela se levantou às seis."},
    {s:"I ___ my friend. (vi)", o:["saw","see","sees"], a:0, pt:"Eu vi meu amigo."},
    {s:"He ___ dinner last night. (fez)", o:["made","make","makes"], a:0, pt:"Ele fez o jantar ontem à noite."},
    {s:"I didn't ___ out.", o:["go","went","goes"], a:0, pt:"Eu não saí."},
    {s:"Did you ___ Tom?", o:["see","saw","sees"], a:0, pt:"Você viu o Tom?"},
    {s:"What did you ___ on Saturday?", o:["do","did","does"], a:0, pt:"O que você fez no sábado?"},
    {s:"They ___ home at eleven. (chegaram)", o:["came","come","comes"], a:0, pt:"Eles chegaram em casa às onze."}
  ]
},

{ id:"u23", t:"My plans", sub:"Futuro com going to",
  expl:[
    {h:"be going to: planos", p:"Para falar de planos, use <b>am / is / are + going to</b> + verbo.",
     ex:[["I'm going to travel next week.","Eu vou viajar semana que vem."],["She's going to visit her grandmother.","Ela vai visitar a avó dela."],["We're going to go camping.","Nós vamos acampar."],["They're going to watch a movie.","Eles vão assistir a um filme."]]},
    {h:"Quando?", p:"<b>tonight</b> hoje à noite · <b>tomorrow</b> amanhã · <b>this weekend</b> neste fim de semana · <b>next week</b> semana que vem · <b>next year</b> ano que vem"},
    {h:"Negativa", ex:[["I'm not going to work tomorrow.","Eu não vou trabalhar amanhã."],["He isn't going to go out.","Ele não vai sair."]]},
    {h:"Perguntas", ex:[["What are you going to do this weekend?","O que você vai fazer neste fim de semana?"],["Are you going to stay home tonight?","Você vai ficar em casa hoje à noite?"],["Yes, I am. / No, I'm not.","Sim, vou. / Não, não vou."],["Is she going to study tonight?","Ela vai estudar hoje à noite?"]]},
    {dica:"Não esqueça o be: errado \"I going to travel\". Certo: <b>I'm going to travel</b>."}
  ],
  parecidas:[["stay home","relax"],["go out","go camping"]],
  vocab:[["tonight","hoje à noite"],["tomorrow","amanhã"],["this weekend","neste fim de semana"],["next week","semana que vem"],["next year","ano que vem"],["travel","viajar","a1/u16_travel"],["visit","visitar","a1/u16_visit"],["go camping","acampar","a1/u16_camping"],["stay home","ficar em casa","a1/u16_stay"],["relax","relaxar","a1/u16_relax"],["go out","sair","a1/u16_goout"],["watch a movie","assistir a um filme","a1/u16_watch"]],
  frases:[
    ["I'm going to travel next week.","Eu vou viajar semana que vem.",["I am going to travel next week."]],
    ["She's going to visit her grandmother.","Ela vai visitar a avó dela.",["She is going to visit her grandmother."]],
    ["What are you going to do this weekend?","O que você vai fazer neste fim de semana?"],
    ["We're going to go camping.","Nós vamos acampar.",["We are going to go camping."]],
    ["I'm not going to work tomorrow.","Eu não vou trabalhar amanhã.",["I am not going to work tomorrow."]],
    ["Are you going to stay home tonight?","Você vai ficar em casa hoje à noite?"],
    ["Yes, I am.","Sim, vou."],
    ["They're going to watch a movie.","Eles vão assistir a um filme.",["They are going to watch a movie."]],
    ["He isn't going to go out.","Ele não vai sair.",["He is not going to go out.","He's not going to go out."]],
    ["Is she going to study tonight?","Ela vai estudar hoje à noite?"],
    ["I'm going to relax this weekend.","Eu vou relaxar neste fim de semana.",["I am going to relax this weekend."]],
    ["Next year, I'm going to speak English very well.","Ano que vem, eu vou falar inglês muito bem.",["Next year I'm going to speak English very well.","I'm going to speak English very well next year."]]
  ],
  gram:[
    {s:"I'm going ___ travel.", o:["to","for","at"], a:0, pt:"Eu vou viajar."},
    {s:"She's ___ to visit her grandmother.", o:["going","go","goes"], a:0, pt:"Ela vai visitar a avó dela."},
    {s:"We ___ going to go camping.", o:["are","is","am"], a:0, pt:"Nós vamos acampar."},
    {s:"What are you going to ___ this weekend?", o:["do","did","doing"], a:0, pt:"O que você vai fazer neste fim de semana?"},
    {s:"I'm ___ going to work tomorrow.", o:["not","don't","didn't"], a:0, pt:"Eu não vou trabalhar amanhã."},
    {s:"___ you going to stay home?", o:["Are","Do","Did"], a:0, pt:"Você vai ficar em casa?"},
    {s:"Is she going to study? Yes, she ___.", o:["is","does","did"], a:0, pt:"Ela vai estudar? Sim, vai."},
    {s:"I'm going to travel ___ week. (que vem)", o:["next","last","every"], a:0, pt:"Eu vou viajar semana que vem."},
    {s:"They're going to watch a ___. (filme)", o:["movie","weekend","season"], a:0, pt:"Eles vão assistir a um filme."}
  ]
}

]};
