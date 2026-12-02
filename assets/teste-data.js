// Teste de nível Blooming — listening e redação (sorteados a cada teste).
// Gramática e leitura ficam em teste-banco-adults.js e teste-banco-kids.js.
// Os diálogos são lidos pela voz do aparelho (A e B com vozes diferentes quando der).
const LEVELS = ["A1","A2","B1","B2","C1"];

const LISTEN_POOL = {
 A1:[
  {intro:"Two people meet at a language school.", lines:[
    ["A","Hi! Are you new here?"],["B","Yes, I am. I'm Paula."],["A","Nice to meet you, Paula. I'm Sam. Where are you from?"],
    ["B","I'm from Peru. And you?"],["A","I'm from Australia. I'm a chef here in the city."],["B","Oh, cool! I'm a student. I study music."]],
   qs:[{q:"Where is Paula from?",o:["Peru","Australia","Brazil","Portugal"]},
       {q:"What is Sam's job?",o:["He's a chef","He's a teacher","He's a student","He's a musician"]},
       {q:"What does Paula study?",o:["Music","English","Cooking","Art"]}]},
  {intro:"A customer is in a café.", lines:[
    ["A","Good morning! What would you like?"],["B","Hi! A coffee with milk, please."],["A","Small or large?"],
    ["B","Large, please. And a cheese sandwich."],["A","Sure. That's eight reais."],["B","Here you are. Thank you!"]],
   qs:[{q:"What does the customer order to drink?",o:["A large coffee with milk","A small coffee","A tea","An orange juice"]},
       {q:"What does the customer order to eat?",o:["A cheese sandwich","A cake","A salad","Nothing"]},
       {q:"How much is it?",o:["Eight reais","Eighteen reais","Six reais","Nine reais"]}]},
  {intro:"Two friends talk about their families.", lines:[
    ["A","Have you got any brothers or sisters?"],["B","Yes, I've got one sister. Her name is Clara. She's twenty."],
    ["A","Does she live with you?"],["B","No, she lives in Lisbon. She's a nurse there."],["A","I've got two brothers. They're very funny!"]],
   qs:[{q:"How old is Clara?",o:["Twenty","Twelve","Twenty-two","Thirty"]},
       {q:"Where does Clara live?",o:["In Lisbon","With her family","In London","In Rio"]},
       {q:"How many brothers does the other friend have?",o:["Two","One","Three","None"]}]}],
 A2:[
  {intro:"Listen to a phone message.", lines:[
    ["A","Hi Leo, it's Marta. The dentist called. Your appointment is not on Tuesday any more. It's on Thursday at half past ten. Oh, and don't forget your health card. Call me back if you can't go. Bye!"]],
   qs:[{q:"When is the new appointment?",o:["Thursday at 10:30","Tuesday at 10:30","Thursday at 12:30","Tuesday at 12:00"]},
       {q:"What must Leo take?",o:["His health card","His passport","Some money","His glasses"]},
       {q:"Why should Leo call Marta?",o:["If he can't go","To say thank you","To book a table","To change the dentist"]}]},
  {intro:"Two friends talk about last weekend.", lines:[
    ["A","How was your weekend?"],["B","Great! I went to the mountains with my cousins."],["A","Nice! Did you stay in a hotel?"],
    ["B","No, we stayed in a small house near a lake. On Saturday we went fishing, but we didn't catch anything!"],
    ["A","Ha! And on Sunday?"],["B","It rained, so we stayed inside and played board games."]],
   qs:[{q:"Who did the speaker go with?",o:["Cousins","Parents","Friends from work","Nobody"]},
       {q:"Where did they stay?",o:["In a small house near a lake","In a hotel","In a tent","At a friend's flat"]},
       {q:"What did they do on Sunday?",o:["Played board games inside","Went fishing","Went to the lake","Went home early"]}]},
  {intro:"A tourist asks for directions.", lines:[
    ["A","Excuse me, how can I get to the museum?"],["B","It's easy. Go straight on and turn left at the bank. The museum is opposite the park."],
    ["A","Is it far?"],["B","No, it's about ten minutes on foot. But it closes at five, so you need to hurry!"]],
   qs:[{q:"Where must the tourist turn left?",o:["At the bank","At the park","At the museum","At the station"]},
       {q:"Where is the museum?",o:["Opposite the park","Next to the bank","Behind the station","In the park"]},
       {q:"What time does the museum close?",o:["At five","At four","At six","At seven"]}]}],
 B1:[
  {intro:"Two colleagues talk about a work trip.", lines:[
    ["A","So, are you ready for the trip to Chile next week?"],["B","Almost. I've booked the flight, but I haven't found a hotel yet. Everything near the conference is full."],
    ["A","Have you thought about renting an apartment? My sister did that last year and it was cheaper."],
    ["B","Good idea. The only problem is that I'd need to take a taxi every day."],["A","Actually, there's a really good metro there. It's faster than a taxi."]],
   qs:[{q:"What hasn't the speaker done yet?",o:["Found a place to stay","Booked the flight","Prepared the presentation","Bought a suitcase"]},
       {q:"Why is renting an apartment a good idea?",o:["It's cheaper","It's closer to the conference","It has a pool","It includes breakfast"]},
       {q:"What does the colleague recommend instead of taxis?",o:["The metro","Walking","Renting a car","A bus tour"]}]},
  {intro:"Listen to part of a podcast about habits.", lines:[
    ["A","A lot of people try to change everything on the first of January, and by February they've given up. My advice is to start small. If you want to read more, don't promise to read a book a week. Start with five pages before bed. If you've done it for a month, then you can increase it. The key isn't motivation, it's routine."]],
   qs:[{q:"What happens to many people's resolutions?",o:["They give up by February","They succeed easily","They start in March","They forget them in January"]},
       {q:"What does the speaker suggest?",o:["Starting with small goals","Reading a book a week","Waiting for motivation","Changing everything at once"]},
       {q:"According to the speaker, what is the key?",o:["Routine","Motivation","Money","Free time"]}]},
  {intro:"Two friends plan a birthday surprise.", lines:[
    ["A","Ana's birthday is on Saturday. Shall we organise a surprise party?"],["B","Great idea! But where? My flat is too small."],
    ["A","We could use my parents' garden. They're travelling that weekend."],["B","Perfect. I'll make a cake if you buy the drinks."],
    ["A","Deal. We just need someone to take Ana out for a few hours."],["B","I'll ask her sister. She's good at keeping secrets."]],
   qs:[{q:"Where will the party be?",o:["In the parents' garden","In a small flat","At a restaurant","At Ana's house"]},
       {q:"What will the second speaker make?",o:["A cake","The drinks","The decorations","The invitations"]},
       {q:"Who will take Ana out?",o:["Ana's sister","Ana's parents","The first speaker","Nobody"]}]}],
 B2:[
  {intro:"Listen to part of an interview with a nutritionist.", lines:[
    ["A","Is it true that skipping breakfast is bad for you?"],
    ["B","It's less simple than that. For years we were told it was the most important meal of the day, but recent studies show that what matters more is the overall quality of your diet. Some people feel great without breakfast; others get irritable and overeat later. My advice is to notice how your body responds, rather than following a rule blindly."]],
   qs:[{q:"What does the nutritionist say about breakfast?",o:["It depends on the person","Everyone must eat it","It is always bad","It should be the biggest meal"]},
       {q:"According to recent studies, what matters more?",o:["The overall quality of the diet","The time of breakfast","Eating very little","Drinking coffee"]},
       {q:"What is the nutritionist's advice?",o:["Notice how your body responds","Never skip breakfast","Follow strict rules","Eat only twice a day"]}]},
  {intro:"Two friends discuss a job offer.", lines:[
    ["A","So, are you going to take the job in Curitiba?"],["B","I honestly don't know. The salary is much better, but I'd have to leave everyone here."],
    ["A","Couldn't you ask to work remotely some of the time?"],["B","I did, but they want people in the office at least four days a week, at least for the first year."],
    ["A","Well, if I were you, I'd go. A year passes quickly, and you'd come back with a lot more experience."]],
   qs:[{q:"What is the main advantage of the job?",o:["A better salary","Working from home","Shorter hours","Being close to friends"]},
       {q:"What did the company say about remote work?",o:["Four days a week in the office in the first year","It's not allowed at all","It's allowed every day","Only on Fridays"]},
       {q:"What does the friend advise?",o:["Taking the job","Refusing the offer","Asking for more money","Waiting another year"]}]},
  {intro:"Listen to part of a talk about tourism.", lines:[
    ["A","Cities like Venice and Barcelona have become victims of their own success. Residents complain that rents have risen so much that they can no longer afford to live in the city centre. Some governments have introduced tourist taxes or limited the number of cruise ships. These measures haven't solved the problem, but they've opened an important debate about who cities are really for."]],
   qs:[{q:"What problem do residents complain about?",o:["Rents have become too high","There aren't enough hotels","Tourists don't visit anymore","Public transport is bad"]},
       {q:"Which measure is mentioned?",o:["Tourist taxes","Closing museums","Banning flights","Building more hotels"]},
       {q:"What does the speaker say these measures have done?",o:["Opened an important debate","Solved the problem","Made things worse","Increased tourism"]}]}],
 C1:[
  {intro:"Listen to part of a lecture about decision-making.", lines:[
    ["A","We like to think of ourselves as rational decision-makers, yet a growing body of research suggests that our choices are heavily shaped by how options are presented. Describe a medical treatment as having a ninety percent survival rate and most people will accept it; describe the very same treatment as having a ten percent mortality rate and many will refuse. This phenomenon, known as framing, has profound implications not only for medicine but for marketing and public policy."]],
   qs:[{q:"What does the research suggest about our decisions?",o:["They are influenced by how options are presented","They are always rational","They depend mainly on intelligence","They are random"]},
       {q:"What is the example used to explain framing?",o:["A medical treatment described in two ways","A marketing campaign","An election result","A financial investment"]},
       {q:"Where else does the speaker say framing matters?",o:["Marketing and public policy","Sports and music","Education and art","Only in hospitals"]}]},
  {intro:"Two people discuss artificial intelligence at work.", lines:[
    ["A","Do you genuinely think AI will replace translators?"],
    ["B","Replace is probably too strong a word. It's already taken over a lot of the routine work, admittedly. But the jobs that require cultural sensitivity, humour or legal precision still need a human, at least for the foreseeable future."],
    ["A","So the profession will shrink rather than disappear?"],
    ["B","I'd say it will change shape. Translators who learn to work alongside these tools will probably be in higher demand, not lower."]],
   qs:[{q:"What does the second speaker think about AI replacing translators?",o:["'Replace' is too strong a word","It will happen very soon","It will never affect them","It has already happened"]},
       {q:"Which kind of work still needs humans?",o:["Work requiring cultural sensitivity and precision","Routine translations","Short messages","All technical texts"]},
       {q:"What future does the speaker predict?",o:["Translators who use the tools will be in higher demand","The profession will disappear","Salaries will rise for everyone","Nobody will learn languages"]}]},
  {intro:"Listen to part of a radio programme about cities.", lines:[
    ["A","Urban planners increasingly speak of the 'fifteen-minute city': the idea that residents should be able to reach work, schools, shops and green spaces within a short walk or bike ride. Its supporters argue it reduces traffic and strengthens communities. Its critics, however, contend that it is difficult to apply in sprawling cities, and some fear that, without careful planning, it could simply push up property prices in the most desirable neighbourhoods."]],
   qs:[{q:"What is the 'fifteen-minute city'?",o:["Having daily needs within a short walk or ride","A city built in fifteen years","A city with fast trains","A limit on driving time"]},
       {q:"What do supporters say it achieves?",o:["Less traffic and stronger communities","Lower taxes","More tourists","Bigger houses"]},
       {q:"What is one concern of the critics?",o:["Property prices could rise","It is too cheap","People would walk too much","Shops would close"]}]}]
};

const WRITING_POOL = {
 adults:{
  A1:["Write 3 to 5 sentences about you: your name, where you live, your job and what you like.","Write 3 to 5 sentences about your best friend: name, age, job and what you do together.","Write 3 to 5 sentences about your house: how many rooms, your favourite room and why."],
  A2:["Write 50 to 70 words about your last weekend. Where did you go? What did you do?","Write 50 to 70 words about a special birthday you had. Where was it? Who was there?","Write 50 to 70 words about your daily routine on a typical weekday."],
  B1:["Write 80 to 100 words: tell a friend about a trip you took. Where did you go, what happened, and would you go back?","Write 80 to 100 words about a skill you would like to learn and why.","Write 80 to 100 words: describe a film or series you love and recommend it to a friend."],
  B2:["Write 120 to 150 words: is working from home better than working at an office? Give your opinion with reasons.","Write 120 to 150 words: should public transport be free in big cities? Give reasons and examples.","Write 120 to 150 words about a difficult decision you made and what you learned from it."],
  C1:["Write 150 to 200 words: 'Social media does more harm than good.' To what extent do you agree?","Write 150 to 200 words: 'Artificial intelligence will make most jobs disappear.' Discuss.","Write 150 to 200 words: should tourism be limited in popular cities? Consider both sides."]},
 kids:{
  A1:["Write 3 to 5 sentences about you: your name, your age, your family and what you like.","Write 3 to 5 sentences about your favourite animal: what it is, what it looks like and why you like it.","Write 3 to 5 sentences about your school: your class, your teacher and your favourite subject."],
  A2:["Write 50 to 70 words about your last weekend. Where did you go? What did you do?","Write 50 to 70 words about your best friend. What is he or she like? What do you do together?","Write 50 to 70 words about your last birthday. What did you do? What presents did you get?"],
  B1:["Write 80 to 100 words: tell a friend about the best day of your last holidays.","Write 80 to 100 words: if you could have any superpower, which would you choose and why?","Write 80 to 100 words about a game, book or series you love and recommend it to a friend."],
  B2:["Write 120 to 150 words: should students have homework every day? Give your opinion with reasons.","Write 120 to 150 words: should phones be allowed at school? Give reasons and examples.","Write 120 to 150 words about a challenge you faced and how you dealt with it."],
  C1:["Write 150 to 200 words: 'Teenagers spend too much time on their phones.' To what extent do you agree?","Write 150 to 200 words: should video games be considered a sport? Discuss.","Write 150 to 200 words: what would you change about the school system and why?"]}
};
