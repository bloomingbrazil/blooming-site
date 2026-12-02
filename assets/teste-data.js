const LEVELS = ["A1","A2","B1","B2","C1"];
const BANK = {
 A1:{gv:[
  {q:"She ___ a teacher.",o:["is","are","am","be"],t:"Verb to be"},
  {q:"I ___ from Brazil.",o:["am","is","are","be"],t:"Verb to be"},
  {q:"They ___ two cats and a dog.",o:["have","has","having","haves"],t:"Have / has"},
  {q:"___ you like pizza?",o:["Do","Does","Are","Is"],t:"Present simple (perguntas)"},
  {q:"There ___ three books on the table.",o:["are","is","am","be"],t:"There is / there are"},
  {q:"The opposite of 'big' is ___.",o:["small","tall","long","old"],t:"Vocabulário: adjetivos básicos"}],
  read:{text:"My name is Ana. I live in Recife with my brother. I work in a hospital and I get up at 6 a.m. every day. On Saturdays, I play volleyball on the beach with my friends.",
   qs:[{q:"Where does Ana work?",o:["In a hospital","In a school","In a bank","On the beach"]},
       {q:"Who does Ana live with?",o:["Her brother","Her mother","Her friends","Alone"]},
       {q:"When does Ana play volleyball?",o:["On Saturdays","Every day","At 6 a.m.","On Sundays"]}]}},
 A2:{gv:[
  {q:"Yesterday I ___ to the supermarket.",o:["went","go","goes","going"],t:"Past simple (irregulares)"},
  {q:"She ___ TV when I called her.",o:["was watching","watched","is watching","watches"],t:"Past continuous"},
  {q:"This book is ___ than that one.",o:["more interesting","most interesting","interestinger","the more interesting"],t:"Comparativos"},
  {q:"We ___ visit my grandma next weekend.",o:["are going to","going to","will to","go to"],t:"Futuro com going to"},
  {q:"I don't have ___ money right now.",o:["much","many","a few","few"],t:"Much / many (contáveis e incontáveis)"},
  {q:"I usually ___ the bus to work.",o:["take","make","do","bring"],t:"Vocabulário: collocations do dia a dia"}],
  read:{text:"Last summer, Marcos travelled to Chile with two friends. They stayed in a small hotel in Santiago for five days. On the third day, they took a bus to the mountains, but it was very cold and Marcos didn't have a good jacket, so he bought one at a local market. He says it was the best trip of his life.",
   qs:[{q:"How long did they stay in Santiago?",o:["Five days","Three days","Two days","One week"]},
       {q:"Why did Marcos buy a jacket?",o:["Because it was very cold","Because he lost his jacket","Because it was a gift","Because it was cheap"]},
       {q:"How did they get to the mountains?",o:["By bus","By car","By train","On foot"]}]}},
 B1:{gv:[
  {q:"I ___ in Fortaleza since 2018.",o:["have lived","live","lived","am living"],t:"Present perfect (since / for)"},
  {q:"If it rains tomorrow, we ___ at home.",o:["will stay","would stay","stayed","would have stayed"],t:"First conditional"},
  {q:"The museum ___ in 1890.",o:["was built","built","is built","has built"],t:"Voz passiva"},
  {q:"She asked me where I ___.",o:["lived","do live","did I live","do I live"],t:"Reported speech"},
  {q:"I'm not used to ___ up so early.",o:["getting","get","got","have got"],t:"Be used to + -ing"},
  {q:"Can you ___ my dog while I'm away?",o:["look after","look for","look up","look into"],t:"Phrasal verbs comuns"}],
  read:{text:"Since 2020, many companies have allowed their employees to work from home. Some workers say they are more productive because they no longer waste time in traffic. However, others feel lonely and miss chatting with colleagues. As a result, a growing number of companies now offer a 'hybrid' model, in which employees spend part of the week at the office and the rest at home.",
   qs:[{q:"Why do some workers feel more productive at home?",o:["They don't waste time in traffic","They work longer hours","Their colleagues help them more","Their bosses pay them more"]},
       {q:"What disadvantage of working from home is mentioned?",o:["Feeling lonely","Earning less money","Having slower internet","Working at night"]},
       {q:"What is the 'hybrid' model?",o:["Part of the week at the office, part at home","Working only from home","Working only at the office","Working for two companies"]}]}},
 B2:{gv:[
  {q:"If I had known about the party, I ___.",o:["would have gone","would go","will go","had gone"],t:"Third conditional"},
  {q:"By the time we arrived, the film ___.",o:["had already started","already started","has already started","was already starting"],t:"Past perfect"},
  {q:"I wish I ___ more time to travel.",o:["had","have","will have","am having"],t:"Wish + past"},
  {q:"He denied ___ the money.",o:["taking","to take","take","that take"],t:"Verb patterns (-ing / to)"},
  {q:"___ the rain, the match went ahead.",o:["Despite","Although","Even though","However"],t:"Conectivos de contraste"},
  {q:"We've ___ out of milk. Can you buy some?",o:["run","got","gone","made"],t:"Phrasal verbs intermediários"}],
  read:{text:"Although social media was originally designed to bring people closer, a number of studies suggest that heavy users are more likely to report feelings of isolation. Researchers point out, however, that the relationship is not necessarily causal: people who already feel lonely may simply spend more time online. What seems clearer is that passive scrolling, rather than active interaction, is associated with lower well-being.",
   qs:[{q:"What do researchers warn about?",o:["Social media may not be the cause of loneliness","Social media always causes loneliness","Lonely people never use social media","Studies about social media are useless"]},
       {q:"Which kind of use is linked to lower well-being?",o:["Passively scrolling","Chatting with friends","Posting photos","Using it for work"]},
       {q:"What was social media originally designed for?",o:["To bring people closer","To sell products","To share news","To help researchers"]}]}},
 C1:{gv:[
  {q:"The more you practise, ___ you'll become.",o:["the more confident","more confident","the most confident","most confident"],t:"Comparativo duplo (the more… the more)"},
  {q:"Had I known, I ___ differently.",o:["would have acted","would act","had acted","will act"],t:"Condicional com inversão"},
  {q:"It's high time we ___ a decision.",o:["made","make","will make","have made"],t:"It's (high) time + past"},
  {q:"The proposal, ___ was rejected, had taken months to prepare.",o:["which","that","what","whom"],t:"Relative clauses (non-defining)"},
  {q:"Hardly ___ the house when it started to rain.",o:["had we left","we had left","did we leave","we left"],t:"Inversão (hardly / no sooner)"},
  {q:"Her argument didn't hold ___ under close examination.",o:["water","ground","fire","air"],t:"Vocabulário: idioms"}],
  read:{text:"The notion that multitasking boosts productivity has been largely debunked. What we perceive as doing several things at once is, in most cases, rapid task-switching, and each switch carries a cognitive cost. Paradoxically, those who multitask most frequently tend to be the worst at it, as they are more easily distracted by irrelevant information. This is not to say that every form of simultaneous activity is harmful: listening to music while doing a routine task may even enhance performance.",
   qs:[{q:"According to the text, what is 'multitasking' really?",o:["Switching quickly between tasks","Doing several tasks perfectly at once","A way to save energy","A skill that improves with practice"]},
       {q:"What is the paradox mentioned?",o:["Frequent multitaskers are the worst at it","Music always reduces performance","Productive people never multitask","Switching tasks has no cost"]},
       {q:"What is the author's view on listening to music while working?",o:["It can help with routine tasks","It is always harmful","It only helps creative work","It has no effect at all"]}]}}
};
const LISTEN = {
 A1:{intro:"Two neighbours meet for the first time.",qs:[
  {q:"Where is Lisa from?",o:["Canada","Brazil","Italy","The USA"]},
  {q:"How old is Lisa's son?",o:["Seven","Eleven","Twelve","Two"]},
  {q:"What's Tom's job?",o:["He's a cook","He's a waiter","He's a teacher","He's a driver"]}]},
 A2:{intro:"Listen to a voice message from Mike to Julia.",qs:[
  {q:"When is the party now?",o:["Saturday at 7:30","Friday at 7:30","Saturday at 7:00","Friday at 8:30"]},
  {q:"Where is the party?",o:["At Anna's sister's flat","At a restaurant","At Mike's house","At Anna's office"]},
  {q:"What does Mike ask Julia to bring?",o:["Drinks","A cake","A present","Some food"]}]},
 B1:{intro:"Kate and Dan are talking about their weekend plans.",qs:[
  {q:"Why can't they stay at the hotel?",o:["It's fully booked because of a festival","It's too expensive","It's closed for repairs","It's too far from the mountains"]},
  {q:"What is Kate worried about?",o:["The weather","The cost of the trip","Cooking","Going to the festival"]},
  {q:"What will they do if it rains?",o:["Stay at Dan's aunt's house","Go back home","Sleep in the car","Book another hotel"]}]},
 B2:{intro:"Listen to part of a radio interview with Mark Ellis.",qs:[
  {q:"How did Mark start baking?",o:["As a weekend hobby to relax from work","On a course paid for by the bank","In his parents' bakery","After he lost his job"]},
  {q:"How does Mark feel about his decision now?",o:["He doesn't regret it, despite the difficulties","He regrets it on bad days","He thinks his parents were right","He'd like to go back to finance"]},
  {q:"What is Mark's main advice?",o:["Test your idea before quitting your job","Ask your family for financial help","Open a shop as soon as possible","Be ready to work longer hours"]}]},
 C1:{intro:"Listen to part of a talk about memory.",qs:[
  {q:"According to Ebbinghaus's findings, what happens after the first day or so?",o:["We start forgetting more slowly","We start forgetting even faster","We stop forgetting completely","We remember most of it again"]},
  {q:"What does the speaker say makes the biggest difference?",o:["When we review the material","How many hours we study","Studying the night before","Reading the material slowly"]},
  {q:"Why does spaced review feel less productive?",o:["Because remembering requires more effort","Because it takes more time overall","Because it is boring","Because the results take years to appear"]}]}
};
const WRITING = {
  A1:"Write 3 to 5 sentences about you: your name, where you live, your family and what you like.",
  A2:"Write 50 to 70 words about your last weekend. Where did you go? What did you do?",
  B1:"Write 80 to 100 words: tell a friend about a trip you took. Where did you go, what happened, and would you go back?",
  B2:"Write 120 to 150 words: is working from home better than working at an office? Give your opinion with reasons.",
  C1:"Write 150 to 200 words: 'Social media does more harm than good.' To what extent do you agree?"
};
