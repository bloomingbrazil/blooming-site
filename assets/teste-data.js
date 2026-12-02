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

// Kids & Teens: mesmos pontos de gramática (pro diagnóstico ficar igual), com frases e textos do mundo deles.
// O listening continua o mesmo (os áudios já gravados).
const BANK_KIDS = {
 A1:{gv:[
  {q:"My mum ___ a doctor.",o:["is","are","am","be"],t:"Verb to be"},
  {q:"I ___ eleven years old.",o:["am","is","are","be"],t:"Verb to be"},
  {q:"My best friend ___ a big dog.",o:["has","have","having","haves"],t:"Have / has"},
  {q:"___ you like video games?",o:["Do","Does","Are","Is"],t:"Present simple (perguntas)"},
  {q:"There ___ twenty students in my class.",o:["are","is","am","be"],t:"There is / there are"},
  {q:"The opposite of 'happy' is ___.",o:["sad","fast","tall","new"],t:"Vocabulário: adjetivos básicos"}],
  read:{text:"Hi! I'm Leo and I'm ten. I live in Natal with my mum, my dad and my little sister, Bia. I go to school in the morning. My favourite subject is Science. In the afternoon, I play football with my friends in the park.",
   qs:[{q:"How old is Leo?",o:["Ten","Eleven","Nine","Twelve"]},
       {q:"What's Leo's favourite subject?",o:["Science","Maths","English","Art"]},
       {q:"What does Leo do in the afternoon?",o:["He plays football","He goes to school","He watches TV","He helps his mum"]}]}},
 A2:{gv:[
  {q:"Last Saturday we ___ to the beach.",o:["went","go","goes","going"],t:"Past simple (irregulares)"},
  {q:"I ___ a game when my mum called me for dinner.",o:["was playing","played","am playing","play"],t:"Past continuous"},
  {q:"Maths is ___ than History for me.",o:["more difficult","most difficult","difficulter","the more difficult"],t:"Comparativos"},
  {q:"We ___ watch the new film on Sunday.",o:["are going to","going to","will to","go to"],t:"Futuro com going to"},
  {q:"There aren't ___ students in the library today.",o:["many","much","a little","little"],t:"Much / many (contáveis e incontáveis)"},
  {q:"Can you ___ your homework before you play?",o:["do","make","take","bring"],t:"Vocabulário: collocations do dia a dia"}],
  read:{text:"Last month, Julia's class went on a school trip to a farm. They travelled by bus and the trip took two hours. At the farm, they fed the goats and picked strawberries. Julia's friend Pedro fell in the mud, and everybody laughed, even Pedro! Julia says it was the best day of the year.",
   qs:[{q:"How did the class get to the farm?",o:["By bus","By car","By train","On foot"]},
       {q:"What did the students pick?",o:["Strawberries","Apples","Flowers","Eggs"]},
       {q:"What happened to Pedro?",o:["He fell in the mud","He lost his bag","He got lost","He was sick"]}]}},
 B1:{gv:[
  {q:"I ___ English since I was seven.",o:["have studied","study","studied","am studying"],t:"Present perfect (since / for)"},
  {q:"If I finish my homework early, I ___ online with my friends.",o:["will play","would play","played","would have played"],t:"First conditional"},
  {q:"This school ___ in 1975.",o:["was built","built","is built","has built"],t:"Voz passiva"},
  {q:"My teacher asked me why I ___ late.",o:["was","am","was I","am I"],t:"Reported speech"},
  {q:"I'm not used to ___ in front of the whole class.",o:["speaking","speak","spoke","have spoken"],t:"Be used to + -ing"},
  {q:"I always ___ new words in the dictionary.",o:["look up","look after","look for","look into"],t:"Phrasal verbs comuns"}],
  read:{text:"More and more schools are using tablets in the classroom. Many students say lessons are more fun because they can watch videos and play learning games. However, some teachers worry that students get distracted easily and forget how to write by hand. Most schools now try to find a balance: tablets for some activities, and notebooks for others.",
   qs:[{q:"Why do many students like using tablets?",o:["Lessons are more fun","They don't have homework","They can talk to friends","Tablets are cheap"]},
       {q:"What are some teachers worried about?",o:["Students get distracted","Tablets break easily","Videos are too long","Students write too much"]},
       {q:"What do most schools try to do?",o:["Find a balance between tablets and notebooks","Use only tablets","Use only notebooks","Stop using technology"]}]}},
 B2:{gv:[
  {q:"If I had studied more, I ___ the test.",o:["would have passed","would pass","will pass","had passed"],t:"Third conditional"},
  {q:"By the time I got to school, the bell ___.",o:["had already rung","already rang","has already rung","was already ringing"],t:"Past perfect"},
  {q:"I wish I ___ play the guitar.",o:["could","can","will","am able"],t:"Wish + past"},
  {q:"My brother avoids ___ his room.",o:["tidying","to tidy","tidy","that tidies"],t:"Verb patterns (-ing / to)"},
  {q:"___ being tired, she finished the race.",o:["Despite","Although","Even though","However"],t:"Conectivos de contraste"},
  {q:"I can't ___ up with all this noise!",o:["put","make","get","take"],t:"Phrasal verbs intermediários"}],
  read:{text:"Many teenagers say they feel pressure to look perfect online. Filters and edited photos can make everyday life seem boring in comparison. Psychologists suggest that following accounts that make you feel bad is a choice you can change. They also recommend spending time on hobbies away from the screen, which, they say, builds confidence in a way that 'likes' never can.",
   qs:[{q:"What pressure do many teenagers feel?",o:["To look perfect online","To get good grades","To play sports","To have many friends at school"]},
       {q:"What do psychologists say about the accounts you follow?",o:["You can choose to change them","You should follow more of them","They don't affect you","Only adults should follow them"]},
       {q:"According to the text, what builds confidence?",o:["Hobbies away from the screen","Getting a lot of likes","Using filters","Posting every day"]}]}},
 C1:{gv:[
  {q:"The earlier you start revising, ___ you'll feel on exam day.",o:["the calmer","calmer","the calmest","calmest"],t:"Comparativo duplo (the more… the more)"},
  {q:"Had I known about the test, I ___ harder.",o:["would have studied","would study","had studied","will study"],t:"Condicional com inversão"},
  {q:"It's about time you ___ your room!",o:["cleaned","clean","will clean","have cleaned"],t:"It's (high) time + past"},
  {q:"My grandmother, ___ grew up in Portugal, still speaks with an accent.",o:["who","that","which","whom"],t:"Relative clauses (non-defining)"},
  {q:"No sooner ___ the exam than she realised her mistake.",o:["had she handed in","she had handed in","did she hand in","she handed in"],t:"Inversão (hardly / no sooner)"},
  {q:"Don't worry about the presentation. It'll be a piece of ___!",o:["cake","bread","pie","sugar"],t:"Vocabulário: idioms"}],
  read:{text:"Teenagers are often accused of being addicted to their phones, yet research paints a more nuanced picture. Much of what adults dismiss as wasted time, such as messaging friends or watching tutorials, actually helps young people maintain friendships and pick up new skills. The real issue, experts argue, is not screen time itself but what it replaces: sleep, physical activity and face-to-face conversation.",
   qs:[{q:"What does the research suggest about teenagers and phones?",o:["The picture is more complex than people think","All phone use is harmful","Teenagers use phones less than adults","Phones have no effect on teenagers"]},
       {q:"Which activity is mentioned as useful?",o:["Watching tutorials","Playing violent games","Scrolling without purpose","Buying things online"]},
       {q:"According to experts, what is the real problem?",o:["What screen time replaces","The amount of messages","The price of phones","Watching videos"]}]}}
};
