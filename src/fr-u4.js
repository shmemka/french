/* =========================================================
   FRANÇAIS — Livre, Unité 4 « C’est où ? » (с. 59–72)
   Двуязычная сборка: FR_U4("ru") / FR_U4("en").
   Использует FRL, TF, FT, PG, CMP2 из fr-u3.js.
   ========================================================= */
function FR_U4(L){
  const keepHL = HL, keepFRL = FRL; FRL = L; HL = L;
  try { return FR_U4_PARTS(); } finally { HL = keepHL; FRL = keepFRL; }
}
function FR_U4_PARTS(){ return [

/* ---------- 1. La ville et le quartier ---------- */
{
id:"u4-ville", sec:"book", unit:"4", kind:TF("Vocabulaire + communication","Vocabulaire + communication"),
title:"La ville et le quartier", ru:TF("Город, район, улицы, здания и как о них рассказать","The city, neighbourhood, streets, buildings and how to present them"), page:PG("60–61, 63, 65"),
theory:`
${LEAD(TF(`Чтобы рассказать о своём городе или районе, нужны три группы слов: части города, улицы и места вокруг. Род слова сразу видно по артиклю: синий — мужской, розовый — женский.`, `To talk about your city or neighbourhood, you need three groups of words: parts of the city, streets, and places around you. Gender shows in the article: blue is masculine, pink is feminine.`))}
${SEC(TF("Части города и жители","Parts of the city and people"))}
${PAIRS([TF("Место / человек","Place / person"), TF("Что это","Meaning")],[
[F(GART("le centre-ville")), TF("центр города","city centre")],
[F(GART("le quartier")), TF("район, квартал","neighbourhood, district")],
[F(GART("la banlieue")), TF("пригород (вокруг центра)","suburbs")],
[F(GART("les habitants")), TF("жители (они живут в городе)","residents (they live in the city)")],
[F(GART("les touristes")), TF("туристы (они приезжают посмотреть город)","tourists (visiting the city)")]
])}
${SEC(TF("Улицы и дороги","Streets and ways"))}
${PAIRS([TF("Слово","Word"), TF("Сокращение на карте","Map abbreviation"), TF("Перевод","Meaning")],[
[F(GART("la rue")), F("r."), TF("улица","street")],
[F(`${GART("l’avenue","f")} <small class="g-f">${TF("ж.","f.")}</small>`), F("av."), TF("проспект, авеню","avenue")],
[F(GART("le boulevard")), F("bd / boul."), TF("бульвар","boulevard")],
[F(GART("la place")), "—", TF("площадь","square")],
[F(GART("le pont")), "—", TF("мост","bridge")],
[F(GART("le quai")), "—", TF("набережная","quay, embankment")],
[F(GART("le fleuve")), "—", TF("река (впадающая в море)","river (flowing to the sea)")]
], {cols:"minmax(0,1.2fr) minmax(0,.8fr) minmax(0,1.1fr)"})}
${KCAP(TF(`На карте в Канаде пишут ${F("boul.")}, а во Франции — ${F("bd")}.`, `On Canadian maps you’ll see ${F("boul.")}, in France — ${F("bd")}.`))}
${SEC(TF("Места и здания в городе","Places and buildings in the city"))}
${PAIRS([TF("Мужской род (le)","Masculine (le)"), TF("Женский род (la / l’)","Feminine (la / l’)")],[
[`${F(GART("le bâtiment"))} <small>${TF("здание","building")}</small>`, `${F(GART("la banque"))} <small>${TF("банк","bank")}</small>`],
[`${F(GART("le commissariat"))} <small>${TF("полицейский участок","police station")}</small>`, `${F(GART("la bibliothèque"))} <small>${TF("библиотека","library")}</small>`],
[`${F(GART("le jardin"))} <small>${TF("сад, сквер","garden")}</small>`, `${F(GART("l’école","f"))} <small>${TF("школа (ж. р.)","school (f.)")}</small>`],
[`${F(GART("le musée"))} <small>${TF("музей","museum")}</small>`, `${F(GART("l’église","f"))} <small>${TF("церковь (ж. р.)","church (f.)")}</small>`],
[`${F(GART("le parc"))} <small>${TF("парк","park")}</small>`, `${F(GART("la fontaine"))} <small>${TF("фонтан","fountain")}</small>`],
[`${F(GART("le théâtre"))} <small>${TF("театр","theatre")}</small>`, `${F(GART("la gare"))} <small>${TF("вокзал","station")}</small>`],
["", `${F(GART("la mairie"))} <small>${TF("мэрия","town hall")}</small>`],
["", `${F(GART("la poste"))} <small>${TF("почта","post office")}</small>`]
])}
${SEC(TF("Как представить город и район","How to present a city and neighbourhood"))}
${CHOOSE([
{lab:TF("Показать","Point out"), hint:TF("вот / здесь","here / over there"), key:"Voilà… / Là, c’est…", ex:[[F("Voilà mon quartier."), TF("Вот мой район.","Here is my neighbourhood.")],[F("Ici, c’est le centre-ville."), TF("Здесь центр города.","Here is the city centre.")],[F("Là, c’est la place du Capitole."), TF("Там площадь Капитолия.","Over there is Place du Capitole.")]]},
{lab:TF("Рядом или далеко","Near or far"), hint:TF("расстояние","distance"), key:"près de ≠ loin de", acc:true, ex:[[F("Il y a des commerces près de chez moi."), TF("Рядом со мной есть магазины.","There are shops near my place.")],[F("Le jardin n’est pas loin du centre."), TF("Сад недалеко от центра.","The garden isn’t far from the centre.")],[F("La gare est loin de l’école."), TF("Вокзал далеко от школы.","The station is far from the school.")]]}
])}
${ASIDE(TF(`Тулузу называют ${F("« la ville rose »")} — «розовый город», потому что её здания построены из красного кирпича (${F("en briques")}). А в Гренобле каждый год в июне проходит фестиваль уличного искусства — художники рисуют фрески прямо на зданиях в центре и в пригородах.`, `Toulouse is nicknamed ${F("« la ville rose »")} — the pink city — because its buildings are made of brick (${F("en briques")}). In Grenoble, the Street Art Fest happens every June, with murals painted on buildings in both the centre and the suburbs.`), "info")}
${SEC(TF("Не путай","Don’t mix up"))}
${TRAPS([
["le poste (почта)", "la poste", TF("la poste — почта; le poste — должность или аппарат.","la poste is the post office; le poste means a job or a set.")],
["loin le centre", "loin du centre", TF("После loin и près всегда идёт предлог de (de + le = du).","After loin and près you always need de (de + le = du).")],
["le avenue / le école", "l’avenue (f.) / l’école (f.)", TF("Перед гласной — l’, но род остаётся женским: une belle avenue.","Before a vowel use l’, while gender stays feminine: une belle avenue.")]
])}
${SEC(TF("Проверь себя","Check yourself"))}
${QUIZ([
[TF("Как сказать «недалеко от вокзала»?","How do you say «not far from the station»?"), F("pas loin de la gare")],
[TF("Что означает «bd» на карте города?","What does «bd» mean on a city map?"), F("boulevard")],
[TF("Как называют людей, которые живут в городе?","What do you call the people who live in a city?"), F("les habitants")],
[TF("Куда идти за книгами: à la bibliothèque или à la mairie?","Where do you go for books: à la bibliothèque or à la mairie?"), F("à la bibliothèque")]
])}
`,
ex:[
{t:"sort", h:TF("Дорога / улица или место / здание?","A street / way or a place / building?"), cats:[TF("дорога / улица","way / street"), TF("место / здание","place / building")], w:[
"Улицы и водные пути: rue, avenue, boulevard, place, pont, quai, fleuve. Места и здания: banque, bibliothèque, commissariat, école, église, gare, mairie, musée, parc, poste, théâtre.",
"Streets and waterways: rue, avenue, boulevard, place, pont, quai, fleuve. Places and buildings: banque, bibliothèque, commissariat, école, église, gare, mairie, musée, parc, poste, théâtre."], items:[["la rue",0],["l’avenue",0],["le boulevard",0],["le pont",0],["le quai",0],["le fleuve",0],["la bibliothèque",1],["la mairie",1],["le commissariat",1],["l’église",1],["la gare",1],["le musée",1]]},
{t:"mc", h:TF("Какое слово подходит? (лишнее в ряду и смысл)","Which word fits? (odd one out and meaning)"), w:[
"Смотри на смысл: здания (mairie, poste, banque), дороги (rue, pont, boulevard), культурные места (musée, théâtre) и части города (quartier, centre-ville, banlieue).",
"Look at the meaning: buildings (mairie, poste, banque), ways (rue, pont, boulevard), cultural venues (musée, théâtre) and parts of the city (quartier, centre-ville, banlieue)."], items:[
{q:TF("Кто живёт в этом городе?","Who lives in this city?"), o:["les habitants","les touristes","les bâtiments"], a:0},
{q:TF("Район за пределами центра города — это…","The area outside the city centre is…"), o:["la banlieue","le centre-ville","la place"], a:0},
{q:TF("Найди лишнее слово: la rue – l’avenue – la mairie – le boulevard","Find the odd one out: la rue – l’avenue – la mairie – le boulevard"), o:["la mairie","l’avenue","le boulevard"], a:0, e:TF("Остальные слова — улицы и проспекты.","The others are streets and avenues.")},
{q:TF("Найди лишнее слово: les habitants – le fleuve – le pont – le quai","Find the odd one out: les habitants – le fleuve – le pont – le quai"), o:["les habitants","le pont","le quai"], a:0, e:TF("fleuve, pont, quai связаны с рекой; habitants — люди.","fleuve, pont, quai belong to the river; habitants are people.")},
{q:TF("Где можно посмотреть спектакль?","Where can you see a play?"), o:["au théâtre","au commissariat","à la banque"], a:0},
{q:TF("Что значит сокращение «av.» на плане?","What does «av.» stand for on a map?"), o:["avenue","arrivée","avant"], a:0}
]},
{t:"match", h:TF("Соедини место и то, что с ним связано","Match the place and what goes with it"), w:[
"gare — поезда, bibliothèque — книги, poste — письма, banque — деньги, jardin — прогулки среди деревьев, école — ученики.",
"gare — trains, bibliothèque — books, poste — letters, banque — money, jardin — trees and walks, école — pupils."], pairs:[
["la gare", TF("поезда","trains")],
["la bibliothèque", TF("книги","books")],
["la poste", TF("письма и посылки","letters and parcels")],
["la banque", TF("деньги и карта","money and cards")],
["l’école", TF("учёба детей","school lessons")],
["la fontaine", TF("вода на площади","water on a square")]
]},
{t:"fill", h:TF("Допиши слово или предлог","Complete the word or preposition"), w:[
"Après près / loin всегда ставится de (de + le = du). Род: le musée, la place, la poste, l’école (f.).",
"After près / loin always use de (de + le = du). Gender: le musée, la place, la poste, l’école (f.)."], items:[
{q:TF("Он не живёт в центре, он живёт в пригороде → en ___","He doesn’t live in the centre, he lives in the suburbs → en ___"), a:["banlieue"]},
{q:TF("Вокзал рядом с площадью → près ___ la place","The station is near the square → près ___ la place"), a:["de"]},
{q:TF("Парк далеко от центра → loin ___ centre","The park is far from the centre → loin ___ centre"), a:["du"], e:"de + le = du."},
{q:TF("На карте написано r. Victor-Hugo → ___ Victor-Hugo","The map says r. Victor-Hugo → ___ Victor-Hugo"), a:["rue","Rue"]},
{q:TF("В городе течёт большая река → un grand ___","A big river runs through the city → un grand ___"), a:["fleuve"]}
]},
{t:"cards", h:TF("Карточки: слова о городе","Flashcards: city words"), w:[
"Проверяй слово сразу с артиклем — так род запоминается автоматически.",
"Practise each noun together with its article so the gender sticks automatically."], items:[
["le centre-ville", TF("центр города","city centre")],["la banlieue", TF("пригород","suburbs")],["le quartier", TF("район, квартал","neighbourhood")],["la rue", TF("улица","street")],["l’avenue (f.)", TF("проспект","avenue")],["le boulevard", TF("бульвар","boulevard")],["la place", TF("площадь","square")],["le pont", TF("мост","bridge")],["le quai", TF("набережная","quay")],["le fleuve", TF("река","river")],["la mairie", TF("мэрия","town hall")],["le bâtiment", TF("здание","building")],["la bibliothèque", TF("библиотека","library")],["le commissariat", TF("полицейский участок","police station")],["l’église (f.)", TF("церковь","church")],["la fontaine", TF("фонтан","fountain")],["les habitants", TF("жители","residents")]]}
]},

/* ---------- 2. C’est un(e) – Il / Elle est ---------- */
{
id:"u4-cest-il-est", sec:"book", unit:"4", kind:"Grammaire",
title:"C’est un(e) – Il / Elle est", ru:TF("Представить и описать: разница между C’est и Il / Elle est","Identifying and describing: C’est vs Il / Elle est"), page:PG("61, 64"),
theory:`
${LEAD(TF(`Обе конструкции переводятся «это / он / она есть», но отвечают на разные вопросы. Выбор зависит от первого слова после глагола: есть ли там артикль или сразу идёт прилагательное.`, `Both structures identify or describe something, and the choice depends strictly on what comes right after the verb: a noun with an article, or an adjective on its own.`))}
${SEC(TF("Спроси себя: называю предмет или описываю его?","Ask yourself: am I naming it or describing it?"))}
${CHOOSE([
{lab:TF("Называю предмет / место","Naming a thing / place"), hint:TF("+ артикль и существительное","+ article and noun"), key:"C’est / Ce sont", add:"+ un / une / des / le / la / les", acc:true, ex:[[F("C’est <b>un</b> quartier calme."), TF("Это спокойный район.","It’s a quiet neighbourhood.")],[F("C’est <b>une</b> place animée."), TF("Это оживлённая площадь.","It’s a lively square.")],[F("Ce sont <b>des</b> immeubles anciens."), TF("Это старые дома.","They’re old buildings.")]]},
{lab:TF("Описываю качество","Describing a quality"), hint:TF("+ прилагательное (без артикля)","+ adjective (no article)"), key:"Il est / Elle est", add:"+ grand(e), joli(e), sympa…", ex:[[F("Il est <b>grand</b>."), TF("Он большой (сад, парк).","It is big (garden, park).")],[F("Elle est <b>grande</b>."), TF("Она большая (улица, площадь).","It is big (street, square).")],[F("Ils / Elles sont <b>calmes</b>."), TF("Они спокойные.","They are quiet.")]]}
])}
${SEC(TF("Две фразы подряд","Two sentences in a row"))}
${PAIRS([TF("1. Представить (кто/что это)","1. Identify (what it is)"), TF("2. Описать (какое оно)","2. Describe (what it’s like)")],[
[F(`${KA("C’est")} <b>un</b> joli parc.`), F(`${KA("Il est")} calme et vert.`)],
[F(`${KA("C’est")} <b>une</b> grande avenue.`), F(`${KA("Elle est")} très animée.`)],
[F(`${KA("C’est")} <b>la</b> mairie de Toulouse.`), F(`${KA("Elle est")} en briques roses.`)],
[F(`${KA("Ce sont")} <b>des</b> rues piétonnes.`), F(`${KA("Elles sont")} agréables.`)]
])}
${KCAP(TF(`Обычно разговор так и строится: сначала называешь объект через ${F("C’est…")}, потом описываешь его через ${F("Il / Elle est…")}.`, `That’s the natural order in speech: first introduce the thing with ${F("C’est…")}, then describe it with ${F("Il / Elle est…")}.`))}
${SEC(TF("Когда с прилагательным всё-таки ставят C’est","When C’est takes an adjective"))}
${CHOOSE([
{lab:TF("Общее впечатление «вообще»","A general impression"), hint:TF("«это красиво / здорово»","«it’s nice / great»"), key:"C’est + прил. м. р.", ex:[F("Grenoble ? <b>C’est</b> joli !"), F("Le Street Art ? <b>C’est</b> génial !")]},
{lab:TF("Конкретный предмет / здание","A specific thing / building"), hint:TF("род совпадает со словом","matches the noun’s gender"), key:"Il / Elle est + прил.", ex:[F("Ma rue ? <b>Elle est</b> jolie."), F("Ce jardin ? <b>Il est</b> superbe.")]}
])}
${ASIDE(TF(`После ${F("Il est / Elle est")} существительное с артиклем не ставят: ${F("C’est un musée")}, а не ${KX("Il est un musée")}. И наоборот, во множественном числе для существительных: ${F("Ce sont des musées")}, а не ${KX("Ils sont des musées")}.`, `Never put a noun with an article after ${F("Il est / Elle est")}: say ${F("C’est un musée")}, not ${KX("Il est un musée")}. And in the plural for nouns: ${F("Ce sont des musées")}, not ${KX("Ils sont des musées")}.`))}
${SEC(TF("Не путай","Don’t mix up"))}
${TRAPS([
["Il est un beau jardin.", "C’est un beau jardin.", TF("Перед un / une / le / la всегда C’est.","Before un / une / le / la always use C’est.")],
["C’est calme, la rue.", "La rue ? Elle est calme.", TF("Конкретная улица (ж. р.) → Elle est.","A specific street (f.) → Elle est.")],
["Ce sont grands.", "Ils sont grands.", TF("С одним прилагательным во мн. ч. → Ils / Elles sont.","With an adjective alone in plural → Ils / Elles sont.")],
["Elle est joli.", "Elle est jolie.", TF("Прилагательное согласуется с elle (+ e).","The adjective agrees with elle (+ e).")]
])}
${SEC(TF("Проверь себя","Check yourself"))}
${QUIZ([
[TF("«Это большой музей.» — C’est или Il est?","«It’s a big museum.» — C’est or Il est?"), F("C’est un grand musée.")],
[TF("А как сказать «Он очень старый» (о музее)?","And «It is very old» (about the museum)?"), F("Il est très ancien.")],
[TF("«Это оживлённые улицы.» — Ce sont или Elles sont?","«They’re lively streets.» — Ce sont or Elles sont?"), F("Ce sont des rues animées.")],
[TF("Можно ли сказать «C’est une place tranquille» или «Elle est tranquille»?","Can you say «C’est une place tranquille» or «Elle est tranquille»?"), TF("Оба верны: с une place — C’est, без существительного — Elle est.","Both work: with une place use C’est; with the adjective alone use Elle est.")]
])}
`,
ex:[
{t:"sort", h:TF("После C’est / Ce sont или после Il / Elle est?","After C’est / Ce sont or after Il / Elle est?"), cats:[TF("после C’est / Ce sont","after C’est / Ce sont"), TF("после Il / Elle / Ils / Elles est/sont","after Il / Elle / Ils / Elles est/sont")], w:[
"C’est / Ce sont требует артикль + существительное (un parc, la place, des rues). Il / Elle est + просто прилагательное без артикля (grand, calme, jolie).",
"C’est / Ce sont takes an article + noun (un parc, la place, des rues). Il / Elle est takes a plain adjective with no article (grand, calme, jolie)."], items:[["un quartier calme",0],["une belle place",0],["des musées",0],["la gare",0],["grand et vert",1],["très animée",1],["tranquilles",1],["sympa",1]]},
{t:"mc", h:TF("Выбери правильное начало фразы","Choose the right start for the sentence"), w:[
"Есть артикль + существительное → C’est (ед.) / Ce sont (мн.). Только прилагательное → Il / Elle est (ед.) или Ils / Elles sont (мн.).",
"Article + noun → C’est (sg.) / Ce sont (pl.). Adjective alone → Il / Elle est (sg.) or Ils / Elles sont (pl.)."], items:[
{q:"___ la place du Capitole.", o:["C’est","Elle est","Il est"], a:0},
{q:"Le quartier ? ___ très dynamique.", o:["Il est","C’est un","Ce sont"], a:0},
{q:"___ un joli jardin public.", o:["C’est","Il est","Ils sont"], a:0},
{q:"Ma rue ? ___ petite et calme.", o:["Elle est","C’est une","Il est"], a:0},
{q:"___ des habitants très sympas.", o:["Ce sont","Ils sont","C’est"], a:0, e:TF("des habitants — множественное число с артиклем → Ce sont.","des habitants is plural with an article → Ce sont.")},
{q:"Les façades de Toulouse ? ___ roses.", o:["Elles sont","Ce sont","C’est"], a:0}
]},
{t:"fill", h:TF("Вставь C’est, Ce sont, Il est, Elle est, Ils sont или Elles sont","Fill in C’est, Ce sont, Il est, Elle est, Ils sont or Elles sont"), w:[
"Перед un / une / des / le / la пиши C’est или Ce sont. Перед чистым прилагательным — Il est / Elle est / Ils sont / Elles sont (смотри на род и число).",
"Before un / une / des / le / la write C’est or Ce sont. Before a bare adjective write Il est / Elle est / Ils sont / Elles sont matching gender and number."], items:[
{q:"Toulouse ? ___ une belle ville du sud.", a:["C’est","C'est"]},
{q:"Voici la bibliothèque. ___ grande et moderne.", a:["Elle est"]},
{q:"Regarde le parc ! ___ vert et très calme.", a:["Il est"]},
{q:"À Grenoble, ___ des fresques magnifiques.", a:["ce sont"]},
{q:"Les rues du centre ? ___ toujours animées.", a:["Elles sont"]},
{q:"Voici Paul. ___ un ami de Lyon.", a:["C’est","C'est"]}
]},
{t:"order", h:TF("Собери фразу","Build the sentence"), w:[
"Порядок: C’est + артикль + (прил.) + сущ. Или: подлежащее (Il / Elle) + est + прилагательное.",
"Order: C’est + article + (adj.) + noun. Or: subject (Il / Elle) + est + adjective."], items:[
{s:"C’est un quartier très animé.", ru:TF("Это очень оживлённый район.","It’s a very lively neighbourhood.")},
{s:"La place est jolie mais elle est petite.", ru:TF("Площадь красивая, но она маленькая.","The square is pretty, but it’s small.")},
{s:"Ce sont des immeubles en briques roses.", ru:TF("Это дома из розового кирпича.","They’re pink-brick buildings.")}
]}
]},
/* ---------- 3. La fréquence (1) ---------- */
{
id:"u4-frequence", sec:"book", unit:"4", kind:"Grammaire",
title:"La fréquence : toujours, souvent, jamais", ru:TF("Как часто: toujours, souvent, ne … jamais и их место в фразе","Frequency: toujours, souvent, ne … jamais and word order"), page:PG("62, 64"),
theory:`
${LEAD(TF(`Чтобы сказать, как часто ты что-то делаешь, в этом юните есть три слова: ${F("toujours")}, ${F("souvent")} и ${F("ne … jamais")}. Главное — поставить их сразу после глагола.`, `To say how often you do something, this unit introduces three words: ${F("toujours")}, ${F("souvent")} and ${F("ne … jamais")}. The key rule is where they go: right after the verb.`))}
${SEC(TF("Шкала частоты","Frequency scale"))}
${RATE([
["toujours", TF("всегда (100%)","always (100%)")],
["souvent", TF("часто","often")],
["ne … jamais", TF("никогда (0%, отрицание)","never (0%, negative)")]
])}
${SEC(TF("Куда ставить в предложении","Where to put it in the sentence"))}
${CHOOSE([
{lab:TF("Утверждение","Statement"), hint:TF("сразу после глагола","right after the verb"), key:"глагол + toujours / souvent", acc:true, ex:[[F("Je vais <b>souvent</b> au musée."), TF("Я часто хожу в музей.","I often go to the museum.")],[F("Il prend <b>toujours</b> le bus."), TF("Он всегда ездит на автобусе.","He always takes the bus.")]]},
{lab:TF("Отрицание","Negative"), hint:TF("вокруг глагола, без pas","around the verb, no pas"), key:"ne + глагол + jamais", ex:[[F("Je <b>ne</b> vais <b>jamais</b> au théâtre."), TF("Я никогда не хожу в театр.","I never go to the theatre.")],[F("Elle <b>n’</b>habite <b>jamais</b> loin du centre."), TF("Она никогда не живёт далеко от центра.","She never lives far from the centre.")]]}
])}
${SEC(TF("Одна фраза — три степени","One sentence — three frequencies"))}
${PAIRS([TF("Всегда","Always"), TF("Часто","Often"), TF("Никогда","Never")],[
[F(`Nous allons ${KA("toujours")} au parc.`), F(`Nous allons ${KA("souvent")} au parc.`), F(`Nous ${KA("n’")}allons ${KA("jamais")} au parc.`)],
[F(`Tu marches ${KA("toujours")} en ville.`), F(`Tu marches ${KA("souvent")} en ville.`), F(`Tu ${KA("ne")} marches ${KA("jamais")} en ville.`)],
[F(`Ils visitent ${KA("toujours")} la ville.`), F(`Ils visitent ${KA("souvent")} la ville.`), F(`Ils ${KA("ne")} visitent ${KA("jamais")} la ville.`)]
])}
${ASIDE(TF(`${F("ne … jamais")} уже само является отрицанием и заменяет ${F("pas")}. Ставить оба слова вместе нельзя: ${F("Je ne vais jamais au musée")}, а не ${KX("Je ne vais pas jamais au musée")}. Перед гласной ${F("ne")} становится ${F("n’")}.`, `${F("ne … jamais")} is already negative and replaces ${F("pas")}. Never use both together: say ${F("Je ne vais jamais au musée")}, not ${KX("Je ne vais pas jamais au musée")}. Before a vowel, ${F("ne")} becomes ${F("n’")}.`))}
${SEC(TF("Не путай","Don’t mix up"))}
${TRAPS([
["Je souvent vais au cinéma.", "Je vais souvent au cinéma.", TF("В настоящем времени наречие стоит после глагола.","In the present tense, the adverb goes after the verb.")],
["Je ne vais pas jamais au parc.", "Je ne vais jamais au parc.", TF("jamais заменяет pas — два отрицания не нужны.","jamais replaces pas — don’t use both.")],
["Je vais jamais au théâtre.", "Je ne vais jamais au théâtre.", TF("В полном предложении обязательно ставь ne / n’ перед глаголом.","In a full sentence keep ne / n’ before the verb.")]
])}
${SEC(TF("Проверь себя","Check yourself"))}
${QUIZ([
[TF("Куда поставить «souvent» во фразе «Nous allons au marché»?","Where does «souvent» go in «Nous allons au marché»?"), F("Nous allons souvent au marché.")],
[TF("Как сделать отрицание с «jamais» для «Il prend le métro»?","Make «Il prend le métro» negative with «jamais»."), F("Il ne prend jamais le métro.")],
[TF("Почему в «Tu n’aimes jamais…» пишется n’?","Why is it n’ in «Tu n’aimes jamais…»?"), TF("Глагол aimes начинается с гласной.","The verb aimes starts with a vowel.")],
[TF("Нужен ли «pas» рядом с «jamais»?","Do you add «pas» alongside «jamais»?"), TF("Нет: ne … jamais уже отрицание.","No: ne … jamais is already negative.")]
])}
`,
ex:[
{t:"mc", h:TF("Выбери правильный вариант","Choose the right option"), w:[
"toujours и souvent ставятся сразу после глагола. С jamais ставится ne / n’ перед глаголом и никогда не ставится pas.",
"toujours and souvent go right after the verb. With jamais put ne / n’ before the verb and never use pas."], items:[
{q:TF("Ты часто ходишь в театр?","Do you often go to the theatre?"), o:["Je vais souvent au théâtre.","Je souvent vais au théâtre.","Je vais au théâtre souvent pas."], a:0},
{q:"Vous prenez la voiture ? – Non, je ___ prends ___ la voiture.", o:["ne … jamais","ne … pas jamais","toujours … ne"], a:0},
{q:TF("Она всегда ездит на трамвае.","She always takes the tram."), o:["Elle prend toujours le tram.","Elle toujours prend le tram.","Elle ne prend toujours le tram."], a:0},
{q:"Ils ___ vont ___ au commissariat.", o:["ne / jamais","ne pas / jamais","jamais / ne"], a:0},
{q:"Tu ___ aimes ___ marcher ?", o:["n’ / jamais","ne / jamais","n’ / pas jamais"], a:0, e:TF("Перед гласной ne сокращается до n’.","Before a vowel ne shortens to n’.")}
]},
{t:"fill", h:TF("Ответь на вопрос со словом toujours, souvent или ne … jamais","Complete with toujours, souvent or ne … jamais"), w:[
"Глагол + toujours / souvent; ne (n’) + глагол + jamais (вместо pas).",
"Verb + toujours / souvent; ne (n’) + verb + jamais (replacing pas)."], items:[
{q:"(100%) Il travaille en centre-ville. → Il travaille ___ en centre-ville.", a:["toujours"]},
{q:"(часто / often) Nous visitons les musées. → Nous visitons ___ les musées.", a:["souvent"]},
{q:"(0%) Elle va au théâtre. → Elle ___ va ___ au théâtre. (впиши два слова через пробел / two words)", a:["ne jamais"]},
{q:"(0%) Tu prends le train ? → Non, je ___ prends ___ le train. (два слова / two words)", a:["ne jamais"]},
{q:"(0%) Vous allez en banlieue ? → Non, nous ___ allons ___ en banlieue. (два слова / two words)", a:["n’ jamais","n' jamais"]}
]},
{t:"order", h:TF("Поставь слова в правильном порядке","Put the words in the right order"), w:[
"Порядок: подлежащее + (ne) + глагол + toujours / souvent / jamais + место.",
"Order: subject + (ne) + verb + toujours / souvent / jamais + place."], items:[
{s:"Nous allons souvent au parc.", ru:TF("Мы часто ходим в парк.","We often go to the park.")},
{s:"Je ne vais jamais en banlieue.", ru:TF("Я никогда не езжу в пригород.","I never go to the suburbs.")},
{s:"Tu prends toujours le bus le matin.", ru:TF("Ты всегда ездишь на автобусе утром.","You always take the bus in the morning.")}
]},
{t:"tf", h:TF("Правильно или с ошибкой?","Right or wrong?"), w:[
"Проверяй две вещи: 1) место слова (сразу после глагола), 2) отсутствие pas в ne … jamais.",
"Check two things: 1) word position (right after the verb), 2) no pas in ne … jamais."], items:[
{q:"«Je travaille toujours ici.»", a:true},
{q:"«Je ne vais pas jamais au musée.»", a:false, e:TF("pas и jamais вместе не ставятся.","Never put pas and jamais together.")},
{q:"«Elle souvent prend le métro.»", a:false, e:TF("Правильно: Elle prend souvent le métro.","Correct: Elle prend souvent le métro.")},
{q:"«Nous n’allons jamais à la gare à pied.»", a:true}
]}
]},

/* ---------- 4. Prendre et les transports ---------- */
{
id:"u4-transports", sec:"book", unit:"4", kind:TF("Grammaire + vocabulaire","Grammaire + vocabulaire"),
title:"Prendre et les transports", ru:TF("Глагол prendre, виды транспорта (en / à) и слова для поездок","The verb prendre, transport (en / à) and getting around"), page:PG("66, 68–69"),
theory:`
${LEAD(TF(`Чтобы сказать, на чём ты едешь, во французском используют глагол ${F("prendre")} («брать / садиться на транспорт») и два предлога: ${F("en")} и ${F("à")}. Выбор предлога зависит от того, сидишь ты внутри транспорта или сверху / пешком.`, `To say how you travel, French uses the verb ${F("prendre")} («to take») and two prepositions: ${F("en")} and ${F("à")}. Which preposition you pick depends on whether you’re inside a vehicle or riding/walking on it.`))}
${SEC(TF("Глагол prendre — брать, ехать на чём-то","The verb prendre — to take"))}
${CONJ("prendre", TF("брать, ехать на","to take"), ["je prend<b>s</b>","tu prend<b>s</b>","il / elle / on pren<b>d</b>","nous pren<b>ons</b>","vous pren<b>ez</b>","ils / elles pre<b>nnent</b>"], [3,4,5], TF(`У je, tu, il основа ${F("prend-")}, буква d в конце не читается. У nous и vous буква d исчезает (${F("prenons, prenez")}), а у ils/elles буква n удваивается (${F("prennent")}).`, `In je, tu, il the stem is ${F("prend-")} and the final d is silent. In nous and vous the d drops (${F("prenons, prenez")}), and in ils/elles the n doubles (${F("prennent")}).`))}
${SEC(TF("Спроси себя: внутри или сверху / пешком?","Ask yourself: inside or on / on foot?"))}
${CHOOSE([
{lab:TF("Внутри транспорта","Inside a vehicle"), hint:TF("закрытый салон","enclosed vehicle"), key:"en", acc:true, ex:[[F("<b>en</b> bus"), TF("на автобусе","by bus")],[F("<b>en</b> métro"), TF("на метро","by metro")],[F("<b>en</b> train"), TF("на поезде","by train")],[F("<b>en</b> tramway (tram)"), TF("на трамвае","by tram")],[F("<b>en</b> voiture"), TF("на машине","by car")]]},
{lab:TF("Пешком или верхом","On foot or astride"), hint:TF("открытое движение","open / on foot"), key:"à", ex:[[F("<b>à</b> pied"), TF("пешком","on foot")],[F("<b>à</b> vélo"), TF("на велосипеде","by bike")],[F("<b>à</b> trottinette"), TF("на самокате","by scooter")]]}
])}
${KCAP(TF(`После ${F("prendre")} ставят артикль (${F("Je prends <b>le</b> métro")}), а после ${F("aller en / à")} артикль НЕ нужен (${F("Je vais au travail <b>en</b> métro / <b>à</b> vélo")}).`, `After ${F("prendre")} you keep the article (${F("Je prends <b>le</b> métro")}), while with ${F("aller en / à")} you drop the article (${F("Je vais au travail <b>en</b> métro / <b>à</b> vélo")}).`))}
${SEC(TF("Полезные слова в городе и на остановке","Useful words for getting around"))}
${PAIRS([TF("Слово","Word"), TF("Перевод","Meaning")],[
[F(GART("les transports en commun")), TF("общественный транспорт (м. р., мн. ч.)","public transport (m. pl.)")],
[F(GART("le covoiturage")), TF("совместная поездка на авто (карпулинг)","carpooling, rideshare")],
[F(`${GART("l’arrêt","m")} <small class="g-m">${TF("м.","m.")}</small>`), TF("остановка (автобуса, трамвая)","stop (bus, tram)")],
[F(GART("la station")), TF("станция (метро)","station (metro)")],
[F(GART("la ligne")), TF("линия, маршрут","line")],
[F(GART("le ticket")), TF("разовый билет","single ticket")],
[F(GART("la carte de transport")), TF("проездная карта","travel card, pass")],
[F(`${GART("l’itinéraire","m")} <small class="g-m">${TF("м.","m.")}</small>`), TF("маршрут","route")]
])}
${SEC(TF("Готовые фразы для маршрута","Ready phrases for a trip"))}
${PAIRS([TF("Французская фраза","French phrase"), TF("Перевод","Meaning")],[
[F("Pour aller du centre à la gare…"), TF("Чтобы доехать от центра до вокзала…","To get from the centre to the station…")],
[F("Prenez la ligne T1."), TF("Сядьте на линию T1.","Take line T1.")],
[F("Descendez à l’arrêt Philharmonie."), TF("Выходите на остановке «Филармония».","Get off at the Philharmonie stop.")]
])}
${ASIDE(TF(`В Люксембурге общественный транспорт бесплатный (${F("gratuit")}) для всех — это экологическая и социальная мера. Около 40% жителей пользуются им и экономят примерно 25 € в месяц.`, `In Luxembourg public transport is free (${F("gratuit")}) for everyone — both a green and a social policy. About 40% of residents use it and save around €25 a month.`), "info")}
${SEC(TF("Не путай","Don’t mix up"))}
${TRAPS([
["Je vais au travail en vélo / en pied.", "Je vais au travail à vélo / à pied.", TF("Велосипед, самокат и пешком — с предлогом à.","Bike, scooter and on foot take à.")],
["Je prends en métro.", "Je prends le métro.", TF("После prendre идёт le / la / l’, а не en.","After prendre use le / la / l’, not en.")],
["ils prendent / nous prendons", "ils prennent / nous prenons", TF("У nous и vous нет d, а у ils пишется -nn-.","nous and vous drop the d, and ils doubles the n.")]
])}
${SEC(TF("Проверь себя","Check yourself"))}
${QUIZ([
[TF("«Мы едем на метро» — через aller и через prendre.","«We go by metro» — with aller and with prendre."), TF(`${F("Nous allons en métro.")} / ${F("Nous prenons le métro.")}`, `${F("Nous allons en métro.")} / ${F("Nous prenons le métro.")}`)],
[TF("Предлог для vélo, trottinette и pied?","Preposition for vélo, trottinette and pied?"), F("à : à vélo, à trottinette, à pied")],
[TF("«Они берут автобус» — форма prendre?","«They take the bus» — form of prendre?"), F("Ils prennent le bus.")],
[TF("Где выходит пассажир метро: à la station или à l’arrêt?","Where do metro passengers get off: à la station or à l’arrêt?"), F("à la station (а у автобуса / трамвая — à l’arrêt)")]
])}
`,
ex:[
{t:"conj", h:TF("Проспрягай prendre","Conjugate prendre"), w:[
"prendre: je prends, tu prends, il prend (с d, но без s), nous prenons, vous prenez (без d), ils prennent (с nn).",
"prendre: je prends, tu prends, il prend (with d, no s), nous prenons, vous prenez (no d), ils prennent (with nn)."], items:[
{v:"prendre", p:P6, f:["prends","prends","prend","prenons","prenez","prennent"]}
]},
{t:"sort", h:TF("en или à?","en or à?"), cats:["en","à"], w:[
"Внутри транспорта (bus, métro, train, tramway, voiture) → en. Пешком или на велосипеде / самокате → à.",
"Inside a vehicle (bus, métro, train, tramway, voiture) → en. On foot, by bike or scooter → à."], items:[["bus",0],["métro",0],["train",0],["voiture",0],["tramway",0],["pied",1],["vélo",1],["trottinette",1]]},
{t:"mc", h:TF("Выбери правильный вариант","Choose the right option"), w:[
"После prendre — артикль le / la / l’. Для движения: en + закрытый транспорт, à + pied / vélo / trottinette.",
"After prendre use le / la / l’. For travel: en + enclosed transport, à + pied / vélo / trottinette."], items:[
{q:"Pour aller au musée, je vais ___ pied.", o:["à","en","le"], a:0},
{q:"Le matin, nous ___ le tramway.", o:["prenons","prendons","prennons"], a:0},
{q:"Tu préfères voyager ___ train ou ___ voiture ?", o:["en / en","à / à","en / à"], a:0},
{q:"Pour 2 à 5 km, je me déplace ___ vélo.", o:["à","en","par"], a:0},
{q:"___ à l’arrêt « Mairie » !", o:["Descendez","Descendre","Descendons à"], a:0},
{q:"Mes parents ___ toujours le bus pour aller au centre.", o:["prennent","prendent","prends"], a:0}
]},
{t:"fill", h:TF("Допиши форму prendre или предлог en / à / du","Fill in prendre or the preposition en / à / du"), w:[
"prendre: prends, prends, prend, prenons, prenez, prennent. Предлоги: en (bus, train, voiture), à (pied, vélo, trottinette).",
"prendre: prends, prends, prend, prenons, prenez, prennent. Prepositions: en (bus, train, voiture), à (pied, vélo, trottinette)."], items:[
{q:"Ils ___ le train à 8 heures. (prendre)", a:["prennent"]},
{q:"Vous ___ la ligne 2 ? (prendre)", a:["prenez"]},
{q:"On ___ le métro ensemble. (prendre)", a:["prend"]},
{q:"Il va à la gare ___ trottinette.", a:["à"]},
{q:"Pour aller ___ centre à la gare, prends le bus.", a:["du"]}
]},
{t:"match", h:TF("Соедини фразу и ситуацию","Match the phrase and the situation"), w:[
"Сопоставь транспорт и описание из урока (0–1 км — пешком, совместные поездки — covoiturage, билет — ticket).",
"Match the transport or word with its description from the lesson."], pairs:[
["à pied", TF("0–1 км, без транспорта","0–1 km, walking")],
["à vélo", TF("2–5 км, на двух колёсах","2–5 km, two wheels")],
["le covoiturage", TF("от 30 км с попутчиками","30+ km sharing a car")],
["le ticket", TF("билет на одну поездку","single-ride ticket")],
["l’arrêt", TF("остановка автобуса или трамвая","bus or tram stop")]
]},
{t:"cards", h:TF("Карточки: транспорт и поездки","Flashcards: transport words"), w:[
"Повторяй слова вместе с предлогом или артиклем.",
"Practise the words together with their preposition or article."], items:[
["en bus", TF("на автобусе","by bus")],["en métro", TF("на метро","by metro")],["en train", TF("на поезде","by train")],["en tramway", TF("на трамвае","by tram")],["en voiture", TF("на машине","by car")],["à pied", TF("пешком","on foot")],["à vélo", TF("на велосипеде","by bike")],["à trottinette", TF("на самокате","by scooter")],["le covoiturage", TF("карпулинг, совместная поездка","carpooling")],["les transports en commun", TF("общественный транспорт","public transport")],["la ligne", TF("линия, маршрут","line")],["la station", TF("станция метро","metro station")],["l’arrêt (m.)", TF("остановка","stop")],["la carte de transport", TF("проездной","travel pass")],["l’itinéraire (m.)", TF("маршрут","route")]]}
]},
/* ---------- 5. L’impératif et indiquer le chemin ---------- */
{
id:"u4-chemin", sec:"book", unit:"4", kind:TF("Grammaire + communication","Grammaire + communication"),
title:"L’impératif et indiquer le chemin", ru:TF("Повелительное наклонение и как спросить / объяснить дорогу","The imperative and asking / giving directions"), page:PG("67, 70"),
theory:`
${LEAD(TF(`Чтобы объяснить дорогу или дать инструкцию, используют повелительное наклонение (${F("l’impératif")}). Оно строится из обычных форм настоящего времени — просто убирается местоимение, а у глаголов на ${F("-er")} в форме ${F("tu")} отпадает конечная ${F("-s")}.`, `To give directions or instructions, you use the imperative (${F("l’impératif")}). It’s built from present-tense forms without a subject pronoun, and ${F("-er")} verbs drop their final ${F("-s")} in the ${F("tu")} form.`))}
${SEC(TF("Послушай диалог на улице","Listen to a street dialogue"))}
${CHAT("fr-u4-arles", TF("В Арле: как пройти к Арене?","In Arles: how to get to the Arena?"), [
["Touriste", "Excusez-moi, on cherche les Arènes, s’il vous plaît.", "Извините, мы ищем Арену, пожалуйста.", "Excuse me, we’re looking for the Arena, please."],
["Passant", "Continuez tout droit rue Jean-Jaurès, puis tournez à droite boulevard Georges-Clemenceau.", "Идите прямо по улице Жан-Жорес, затем поверните направо на бульвар Жоржа Клемансо.", "Go straight ahead along Rue Jean-Jaurès, then turn right onto Boulevard Georges-Clemenceau."],
["Touriste", "On prend la deuxième rue à gauche ?", "Нам повернуть на вторую улицу налево?", "Do we take the second street on the left?"],
["Passant", "Non, prenez la première rue à gauche après le boulevard, puis continuez tout droit !", "Нет, поверните на первую улицу налево после бульвара, затем идите прямо!", "No, take the first street on the left after the boulevard, then go straight on!"]
])}
${SEC(TF("Спросить и объяснить дорогу","Ask and give directions"))}
${PAIRS([TF("Спросить дорогу","Asking the way"), TF("Объяснить дорогу","Giving directions")],[
[FT("Excusez-moi, on cherche les Arènes.","Извините, мы ищем Арену.","Excuse me, we’re looking for the Arena."), FT("Continuez tout droit.","Идите прямо.","Continue straight ahead.")],
[FT("Où est l’arrêt de bus, s’il vous plaît ?","Где автобусная остановка, пожалуйста?","Where is the bus stop, please?"), FT("Tournez à droite / à gauche.","Поверните направо / налево.","Turn right / left.")],
[FT("Pour aller à la mairie ?","Как пройти к мэрии?","How do I get to the town hall?"), FT("Prenez la première (1<sup>re</sup>) rue à droite.","Поверните на первую улицу направо.","Take the first street on the right.")],
["", FT("Prenez la deuxième (2<sup>e</sup>) / troisième (3<sup>e</sup>) rue à gauche.","Поверните на вторую / третью улицу налево.","Take the second / third street on the left.")]
])}
${SEC(TF("Как строится повелительное наклонение","How to form the imperative"))}
${CHOOSE([
{lab:TF("Глаголы на -er и aller","Verbs in -er and aller"), hint:TF("у tu пропадает -s","tu drops the -s"), key:"Regarde ! · Va !", acc:true, ex:[`${F(`Tu regardes → Regard<b>e</b> !`)} <small>${TF("(без -s)","(no -s)")}</small>`,`${F(`Tu tournes → Tourn<b>e</b> ! · Tournons ! · Tournez !`)}`,`${F(`Tu vas → V<b>a</b> ! · Allons ! · Allez !`)}`]},
{lab:TF("Другие глаголы","Other verbs"), hint:TF("-s на tu остаётся","tu keeps the -s"), key:"Prends ! · Descends !", ex:[`${F(`Tu prends → Prend<b>s</b> ! · Prenons ! · Prenez !`)}`,`${F(`Tu descends → Descend<b>s</b> ! · Descendons ! · Descendez !`)}`]}
])}
${KCAP(TF(`У повелительного наклонения всего три лица (${F("tu, nous, vous")}), но местоимения не пишутся и не произносятся.`, `The imperative only has three forms (${F("tu, nous, vous")}), with no subject pronoun written or spoken.`))}
${SEC(TF("Два особых глагола и отрицание","Two irregular verbs and negatives"))}
${CONJS(
CONJ("être", TF("быть","to be"), ["<b>sois</b>","<b>soyons</b>","<b>soyez</b>"]),
CONJ("avoir", TF("иметь","to have"), ["<b>aie</b>","<b>ayons</b>","<b>ayez</b>"])
)}
${MERGE([
{f:["~−", "ne", "+", "~глагол / verb", "+", "pas"], r:TF("запрет","negative command"), hl:true, ex:`${F("<b>Ne</b> prends <b>pas</b> la voiture !")} · ${F("<b>N’</b>achetez <b>pas</b> ce ticket !")}`}
])}
${ASIDE(TF(`Не путай глаголы на ${F("-er")} с ${F("prendre")}: в обращении на «ты» у ${F("regarder, monter, acheter, aller")} на конце нет ${F("-s")} (${F("Regarde ! Monte ! Achète ! Va !")}), а у ${F("prendre")} буква ${F("-s")} сохраняется (${F("Prends !")}).`, `Watch the ${F("tu")} form: ${F("-er")} verbs and ${F("aller")} drop ${F("-s")} (${F("Regarde ! Monte ! Achète ! Va !")}), whereas ${F("prendre")} keeps it (${F("Prends !")}).`))}
${SEC(TF("Не путай","Don’t mix up"))}
${TRAPS([
["Tournes à gauche !", "Tourne à gauche !", TF("-er в форме tu теряет конечную -s.","-er verbs drop -s in the tu imperative.")],
["Vas tout droit !", "Va tout droit !", TF("У aller на tu тоже без -s: Va !","aller also drops -s in the tu form: Va !")],
["Tu prends le bus ! (инструкция)", "Prends le bus !", TF("В повелительном наклонении подлежащее убирается.","Drop the subject pronoun in the imperative.")],
["Prend la première rue !", "Prends la première rue !", TF("prendre — не на -er: на tu остаётся -s.","prendre isn’t an -er verb: keep -s on tu.")]
])}
${SEC(TF("Проверь себя","Check yourself"))}
${QUIZ([
[TF("«Поверни налево!» на ты и на вы?","«Turn left!» with tu and vous?"), F("Tourne à gauche ! / Tournez à gauche !")],
[TF("Как сказать «Не бери машину!» (tu)?","How do you say «Don’t take the car!» (tu)?"), F("Ne prends pas la voiture !")],
[TF("Три формы повелительного наклонения глагола être?","What are the three imperative forms of être?"), F("sois, soyons, soyez")],
[TF("«Первая улица направо» — как сокращают «первая»?","«The first street on the right» — how is «first» abbreviated?"), F("la 1<sup>re</sup> (première) rue à droite")]
])}
`,
ex:[
{t:"mc", h:TF("Выбери правильную форму повелительного наклонения","Choose the right imperative form"), w:[
"Для глаголов на -er и aller в форме tu конечное -s убирается (Tourne, Regarde, Achète, Va). У prendre остаётся -s (Prends). У être и avoir: sois/soyons/soyez, aie/ayons/ayez.",
"For -er verbs and aller in the tu imperative, drop -s (Tourne, Regarde, Achète, Va). prendre keeps -s (Prends). Irregular: sois/soyons/soyez and aie/ayons/ayez."], items:[
{q:TF("Ты объясняешь другу дорогу (tu): «___ tout droit !» (continuer)","Giving directions to a friend (tu): «___ tout droit !» (continuer)"), o:["Continue","Continues","Tu continues"], a:0},
{q:TF("Вежливый совет пассажиру (vous): «___ la ligne 3 !» (prendre)","Polite instruction (vous): «___ la ligne 3 !» (prendre)"), o:["Prenez","Prendez","Vous prenez"], a:0},
{q:TF("Предложение друзьям (nous): «___ à droite !» (aller)","Suggestion to friends (nous): «___ à droite !» (aller)"), o:["Allons","Allez","Aller"], a:0},
{q:TF("Совет другу (tu): «___ calme !» (être)","Advice to a friend (tu): «___ calme !» (être)"), o:["Sois","Es","Être"], a:0},
{q:TF("Инструкция (tu): «___ le plan !» (regarder)","Instruction (tu): «___ le plan !» (regarder)"), o:["Regarde","Regardes","Regardez"], a:0},
{q:TF("Вежливая просьба (vous): «___ confiance !» (avoir)","Polite encouragement (vous): «___ confiance !» (avoir)"), o:["Ayez","Avez","Aie"], a:0}
]},
{t:"fill", h:TF("Поставь глагол в повелительное наклонение","Put the verb in the imperative"), w:[
"Обращай внимание на подсказку в скобках (tu / nous / vous). У -er на tu без -s; у отрицания ne … pas вокруг глагола.",
"Check the clue in brackets (tu / nous / vous). Drop -s for -er in tu; wrap negatives with ne … pas."], items:[
{q:"(tu · regarder) ___ les bâtiments en briques !", a:["Regarde"]},
{q:"(vous · acheter) ___ une carte de transport !", a:["Achetez"]},
{q:"(nous · monter) ___ dans le bus maintenant !", a:["Montons"]},
{q:"(tu · ne pas prendre) ___ pas le train aujourd’hui ! (два первых слова: Ne + глагол / first two words)", a:["Ne prends"]},
{q:"(tu · avoir) ___ un bon itinéraire !", a:["Aie"]},
{q:"(vous · tourner) ___ à gauche au feu !", a:["Tournez"]}
]},
{t:"match", h:TF("Соедини фразу и её смысл","Match the phrase and its meaning"), w:[
"1re = première, 2e = deuxième, 3e = troisième. tout droit = прямо, à droite = направо, à gauche = налево.",
"1re = première, 2e = deuxième, 3e = troisième. tout droit = straight ahead, à droite = right, à gauche = left."], pairs:[
["Continuez tout droit.", TF("Идите прямо.","Go straight ahead.")],
["Tournez à droite.", TF("Поверните направо.","Turn right.")],
["Prenez la 1re rue à gauche.", TF("Сверните на 1-ю улицу налево.","Take the 1st street on the left.")],
["Prenez la 2e rue à droite.", TF("Сверните на 2-ю улицу направо.","Take the 2nd street on the right.")],
["Où est l’arrêt de bus ?", TF("Где остановка автобуса?","Where is the bus stop?")]
]},
{t:"order", h:TF("Собери фразу о дороге","Build the directions sentence"), w:[
"Начало — вежливое обращение или повелительный глагол (без местоимения).",
"Start with a polite opener or an imperative verb (with no subject pronoun)."], items:[
{s:"Excusez-moi, où est la gare, s’il vous plaît ?", ru:TF("Извините, где вокзал, пожалуйста?","Excuse me, where is the station, please?")},
{s:"Prenez la deuxième rue à gauche.", ru:TF("Поверните на вторую улицу налево.","Take the second street on the left.")},
{s:"Ne prenez pas la voiture en centre-ville !", ru:TF("Не ездите на машине в центр города!","Don’t take your car into the city centre!")}
]}
]},

/* ---------- 6. Les connecteurs : pour, parce que, mais, avec, sans ---------- */
{
id:"u4-connecteurs", sec:"book", unit:"4", kind:"Grammaire",
title:"Pour, parce que, mais, avec, sans", ru:TF("Связки в предложении: цель, причина, противопоставление","Connectors in a sentence: purpose, reason, contrast"), page:PG("68, 70"),
theory:`
${LEAD(TF(`Пять коротких слов связывают два действия или объясняют выбор транспорта: зачем (${F("pour")}), почему (${F("parce que")}), что мешает (${F("mais")}), с чем (${F("avec")}) или без чего (${F("sans")}). Главное — смотреть, что идёт после связки.`, `Five short words link ideas or explain your transport choices: goal (${F("pour")}), reason (${F("parce que")}), contrast (${F("mais")}), with (${F("avec")}), without (${F("sans")}). Watch what follows each connector.`))}
${SEC(TF("Каждая связка и что после неё стоит","Each connector and what follows it"))}
${PAIRS([TF("Связка","Connector"), TF("Значение","Meaning"), TF("Что ставится после","What follows"), TF("Пример","Example")],[
[F(KA("pour")), TF("чтобы (цель)","in order to (purpose)"), TF("инфинитив","infinitive"), FT("Je prends le vélo <b>pour</b> aller au travail.","Я беру велосипед, чтобы ехать на работу.","I take the bike to go to work.")],
[F(KA("parce que / qu’")), TF("потому что (причина)","because (reason)"), TF("целая фраза (подлежащее + глагол)","a full clause (subject + verb)"), FT("Je prends le bus <b>parce qu’</b>il pleut.","Я еду на автобусе, потому что идёт дождь.","I take the bus because it’s raining.")],
[F(KA("mais")), TF("но (противопоставление)","but (contrast)"), TF("фраза","a clause"), FT("J’aime marcher, <b>mais</b> c’est loin.","Я люблю гулять пешком, но это далеко.","I like walking, but it’s far.")],
[F(KA("avec")), TF("с (присутствие)","with (presence)"), TF("артикль + существительное","article + noun"), FT("Je voyage <b>avec</b> mon vélo.","Я путешествую со своим велосипедом.","I travel with my bike.")],
[F(KA("sans")), TF("без (отсутствие)","without (absence)"), TF("сущ. (часто без артикля) или инф.","noun (often no article) or infinitive"), FT("Je pars <b>sans</b> voiture.","Я выезжаю без машины.","I’m going out without a car.")]
], {cols:"minmax(0,.85fr) minmax(0,.9fr) minmax(0,1fr) minmax(0,1.4fr)"})}
${SEC(TF("Особое внимание: pour или parce que?","Watch out: pour or parce que?"))}
${CHOOSE([
{lab:TF("Цель: «зачем?»","Purpose: «what for?»"), hint:TF("+ глагол в нач. форме","+ infinitive verb"), key:"pour", acc:true, ex:[F("Je prends le tram <b>pour aller</b> en ville."), F("Je marche <b>pour faire</b> du sport.")]},
{lab:TF("Причина: «почему?»","Reason: «why?»"), hint:TF("+ подлежащее и глагол","+ subject and verb"), key:"parce que", ex:[F("Je prends le tram <b>parce que le centre</b> est loin."), F("Je marche <b>parce qu’il</b> fait beau.")]}
])}
${ASIDE(TF(`Перед словами на гласную (${F("il, elle, on, un, une…")}) ${F("parce que")} сокращается до ${F("parce qu’")}: ${F("parce qu’il y a du trafic")}. А после ${F("sans")} артикль обычно не нужен: ${F("sans ticket")}, ${F("sans voiture")}.`, `Before a vowel (${F("il, elle, on, un, une…")}), ${F("parce que")} shortens to ${F("parce qu’")}: ${F("parce qu’il y a du trafic")}. After ${F("sans")}, you normally drop the article: ${F("sans ticket")}, ${F("sans voiture")}.`))}
${SEC(TF("Не путай","Don’t mix up"))}
${TRAPS([
["Je prends le bus pour il pleut.", "Je prends le bus parce qu’il pleut.", TF("Целая фраза причины → parce que / qu’.","A full reason clause → parce que / qu’.")],
["parce que il fait beau", "parce qu’il fait beau", TF("que + гласная → qu’.","que + vowel → qu’.")],
["Je monte dans le bus avec mon ami, mais j’ai sans ticket.", "… sans ticket.", TF("После sans — сразу существительное или инфинитив, глагол не нужен.","After sans put a noun or infinitive directly.")],
["sans une voiture", "sans voiture", TF("После sans обычно без неопределённого артикля.","Usually drop un/une after sans.")]
])}
${SEC(TF("Проверь себя","Check yourself"))}
${QUIZ([
[TF("«Я беру такси, чтобы успеть на поезд» — pour или parce que?","«I take a taxi to catch the train» — pour or parce que?"), F("pour (prendre le train) — цель + инфинитив")],
[TF("«…потому что у меня нет машины» — как написать без ошибки?","«…because I don’t have a car» — how do you write it cleanly?"), F("parce que je n’ai pas de voiture (или parce qu’il n’y a pas de bus)")],
[TF("Что поставить: «Je voyage ___ mes enfants» — avec или sans?","Which one: «Je voyage ___ mes enfants» — avec or sans?"), F("avec (если с детьми) / sans (если без артикля: sans enfants)")],
[TF("Как сокращается «parce que» перед «elle»?","How does «parce que» shorten before «elle»?"), F("parce qu’elle")]
])}
`,
ex:[
{t:"mc", h:TF("Выбери нужную связку","Choose the right connector"), w:[
"Смотри на смысл и на то, что после пропуска: инфинитив цели → pour; фраза с причиной → parce que / qu’; контраст → mais; с кем/чем → avec; без → sans.",
"Check meaning and what follows the blank: infinitive of purpose → pour; clause of reason → parce que / qu’; contrast → mais; with → avec; without → sans."], items:[
{q:"Je prends le métro ___ aller à la gare.", o:["pour","parce que","sans"], a:0},
{q:"Elle utilise le covoiturage ___ c’est moins cher.", o:["parce que","pour","mais"], a:0},
{q:"J’aime la trottinette, ___ aujourd’hui il pleut.", o:["mais","pour","avec"], a:0},
{q:"On ne peut pas voyager ___ ticket !", o:["sans","avec","pour"], a:0},
{q:"Il visite le quartier ___ un guide.", o:["avec","sans","parce que"], a:0},
{q:"Je marche ___ faire du sport ___ c’est bon pour la santé.", o:["pour / parce que","parce que / pour","mais / sans"], a:0}
]},
{t:"fill", h:TF("Вставь pour, parce que, parce qu’, mais, avec или sans","Fill in pour, parce que, parce qu’, mais, avec or sans"), w:[
"Перед гласной (il, elle, on) вместо parce que пиши parce qu’. Инфинитив цели → pour. Противопоставление → mais.",
"Before a vowel (il, elle, on) write parce qu’. Purpose infinitive → pour. Contrast → mais."], items:[
{q:"Au Luxembourg, on voyage ___ payer : les transports sont gratuits !", a:["sans"]},
{q:"Je prends le vélo ___ il fait très beau aujourd’hui.", a:["parce qu’","parce qu'"], e:TF("Перед il связка сокращается до parce qu’.","Before il it shortens to parce qu’.")},
{q:"Il prend le tramway ___ aller au musée d’Art moderne.", a:["pour"]},
{q:"Tu vas au cinéma ___ tes amis ce soir ?", a:["avec"]},
{q:"La ville est grande, ___ le centre est très calme.", a:["mais"]},
{q:"Nous prenons le bus ___ nous habitons en banlieue.", a:["parce que"]}
]},
{t:"match", h:TF("Соедини две части предложения","Match the two halves of each sentence"), w:[
"Ищи логическую связь: цель (pour), причина (parce que), контраст (mais), наличие/отсутствие (avec / sans).",
"Look for the logical link: purpose (pour), reason (parce que), contrast (mais), with/without (avec / sans)."], pairs:[
["Je prends le train", "pour visiter Lyon."],
["Je ne prends pas la voiture", "parce qu’elle coûte cher."],
["J’habite en banlieue,", "mais je travaille au centre."],
["Je vais au parc", "avec mon chien."],
["Tu voyages en métro", "sans carte de transport ?"]
]},
{t:"order", h:TF("Собери фразу","Build the sentence"), w:[
"Порядок: главная фраза + связка + инфинитив / придаточное.",
"Order: main clause + connector + infinitive / second clause."], items:[
{s:"Je prends le tram pour aller au théâtre.", ru:TF("Я сажусь на трамвай, чтобы поехать в театр.","I take the tram to go to the theatre.")},
{s:"Il aime le vélo parce qu’il est rapide.", ru:TF("Он любит велосипед, потому что он быстрый.","He likes cycling because it’s fast.")},
{s:"La rue est petite mais elle est jolie.", ru:TF("Улица маленькая, но она красивая.","The street is small, but it’s pretty.")}
]}
]},
/* ---------- 7. Les nombres (3) : de 100 à 1 milliard ---------- */
{
id:"u4-nombres", sec:"book", unit:"4", kind:"Vocabulaire",
title:"Les nombres (3) : de 100 à 1 milliard", ru:TF("Числа от 100 до миллиарда: cent, mille, million, milliard","Numbers from 100 to 1 billion: cent, mille, million, milliard"), page:PG("69"),
theory:`
${LEAD(TF(`Большие числа во французском строятся как конструктор, но у каждого блока своё правило окончания ${F("-s")}: ${F("cent")} иногда получает ${F("-s")}, ${F("mille")} — никогда, а ${F("million")} и ${F("milliard")} — всегда во множественном числе.`, `Large French numbers build block by block, each with its own ${F("-s")} rule: ${F("cent")} sometimes takes ${F("-s")}, ${F("mille")} never does, and ${F("million")} / ${F("milliard")} always take it in the plural.`))}
${SEC(TF("Главные кирпичики","The main building blocks"))}
${PAIRS([TF("Число","Number"), TF("По-французски","In French"), TF("Правило","Rule")],[
["100", F("cent"), TF("без un (просто cent)","no un (just cent)")],
["200", F(`deux cent${KA("s")}`), TF("ровно сотни → с -s","exact hundreds → with -s")],
["352", F("trois cent cinquante-deux"), TF("после cent есть ещё число → без -s","followed by another number → no -s")],
["1 000", F("mille"), TF("без un (просто mille)","no un (just mille)")],
["2 000", F("deux mille"), TF("mille НИКОГДА не получает -s","mille NEVER takes -s")],
["1 000 000", F("un million"), TF("существительное: нужен артикль un","a noun: needs un")],
["2 000 000", F(`deux million${KA("s")}`), TF("во мн. ч. всегда + s","plural always takes -s")],
["1 000 000 000", F("un milliard"), TF("нужен артикль un","needs un")],
["2 000 000 000", F(`deux milliard${KA("s")}`), TF("во мн. ч. всегда + s","plural always takes -s")]
], {cols:"minmax(0,.85fr) minmax(0,1.25fr) minmax(0,1.25fr)"})}
${SEC(TF("Спроси себя: ставится ли -s?","Ask yourself: do I add -s?"))}
${CHOOSE([
{lab:TF("Никогда не меняется","Never changes"), hint:"1 000, 10 000…", key:"mille", ex:[F("deux <b>mille</b> habitants"), F("dix <b>mille</b> euros")]},
{lab:TF("Только на конце","Only at the very end"), hint:"200, 400…", key:"cent / cents", acc:true, ex:[F("deux cent<b>s</b>"), F("deux <b>cent</b> dix")]},
{lab:TF("Всегда + s во мн. ч.","Always + s in plural"), hint:TF("+ de перед сущ.","+ de before a noun"), key:"millions / milliards", ex:[F("deux <b>millions</b> d’habitants"), F("trois <b>milliards</b>")]}
])}
${ASIDE(TF(`После ${F("million")} и ${F("milliard")} перед существительным ставят ${F("de / d’")}: ${F("un million d’habitants")}. А после ${F("cent")} и ${F("mille")} предлог ${F("de")} не нужен: ${F("mille habitants")}. Дефисы ставят только внутри десятков и единиц (как ${F("cinquante-deux")}), либо между всеми словами в современной орфографии.`, `After ${F("million")} and ${F("milliard")}, put ${F("de / d’")} before a noun: ${F("un million d’habitants")}. After ${F("cent")} and ${F("mille")} there is no ${F("de")}: ${F("mille habitants")}.`))}
${SEC(TF("Не путай","Don’t mix up"))}
${TRAPS([
["un cent / un mille", "cent / mille", TF("Перед cent и mille слово un не ставится.","Never put un before cent or mille.")],
["deux milles euros", "deux mille euros", TF("mille всегда неизменяемо — без -s.","mille is invariable — never add -s.")],
["trois cents cinquante", "trois cent cinquante", TF("Если после сотен есть число, -s у cent пропадает.","When another number follows, cent drops -s.")],
["un million habitants", "un million d’habitants", TF("После million и milliard перед сущ. нужно de / d’.","million and milliard need de / d’ before a noun.")]
])}
${SEC(TF("Проверь себя","Check yourself"))}
${QUIZ([
[TF("Как написать 200 и 205 словами?","How do you write 200 and 205 in words?"), F("200 : deux cents · 205 : deux cent cinq")],
[TF("Нужна ли -s в «deux mille»?","Does «deux mille» take an -s?"), TF("Нет: mille никогда не принимает -s.","No: mille never takes -s.")],
[TF("Как сказать «два миллиона жителей»?","How do you say «two million inhabitants»?"), F("deux millions d’habitants")],
[TF("Ставится ли «un» перед 100 и 1 000?","Do you put «un» before 100 and 1,000?"), TF("Нет: просто cent и mille (а перед million — un million).","No: just cent and mille (while million takes un million).")]
])}
`,
ex:[
{t:"mc", h:TF("Выбери правильное написание числа","Choose the right spelling"), w:[
"Без un перед cent / mille. У mille не бывает -s. У cent буква -s только в конце числа (deux cents, но deux cent dix). После million(s) перед существительным — de / d’.",
"No un before cent / mille. mille never takes -s. cent only takes -s at the very end (deux cents, but deux cent dix). After million(s) before a noun — de / d’."], items:[
{q:"200", o:["deux cents","deux cent","deux milles"], a:0},
{q:"352", o:["trois cent cinquante-deux","trois cents cinquante-deux","un trois cent cinquante-deux"], a:0},
{q:"2 000", o:["deux mille","deux milles","deux cent"], a:0},
{q:"1 000", o:["mille","un mille","milles"], a:0},
{q:"1 000 000 d’habitants", o:["un million d’habitants","million d’habitants","un million habitants"], a:0},
{q:"2 000 000 000", o:["deux milliards","deux milliard","deux milles millions"], a:0}
]},
{t:"listen", h:TF("Послушай число и напиши цифрами","Listen to the number and type it in digits"), w:[
"Слушай по частям: сначала миллионы/тысячи (million / mille), затем сотни (cent) и десятки.",
"Listen chunk by chunk: millions/thousands (million / mille) first, then hundreds (cent) and tens."], items:[
{say:"cent", a:["100"]},{say:"deux cents", a:["200"]},{say:"trois cent cinquante-deux", a:["352"]},{say:"mille", a:["1000","1 000"]},{say:"deux mille cinq cents", a:["2500","2 500"]},{say:"dix mille", a:["10000","10 000"]},{say:"un million", a:["1000000","1 000 000"]},{say:"cinq cent vingt", a:["520"]}
]},
{t:"fill", h:TF("Напиши число словами","Write the number in words"), w:[
"Проверь правила -s: deux cents (в конце), quatre cent dix (без -s), trois mille (без -s), deux millions (с -s).",
"Check the -s rules: deux cents (at the end), quatre cent dix (no -s), trois mille (no -s), deux millions (with -s)."], items:[
{q:"100", a:["cent"]},
{q:"200", a:["deux cents"]},
{q:"410", a:["quatre cent dix"]},
{q:"3 000", a:["trois mille"]},
{q:"10 000", a:["dix mille"]},
{q:"2 000 000", a:["deux millions"]}
]},
{t:"tf", h:TF("Верно ли написано число?","Is the number spelt right?"), w:[
"Главные ловушки: mille никогда без -s; cent без -s, если дальше есть цифры; million во мн. ч. с -s.",
"Main traps: mille never has -s; cent drops -s when followed by digits; plural million takes -s."], items:[
{q:"«cinq milles euros»", a:false, e:TF("mille не принимает -s: cinq mille euros.","mille never takes -s: cinq mille euros.")},
{q:"«quatre cents»", a:true},
{q:"«six cents trente»", a:false, e:TF("После cent есть число → без -s: six cent trente.","Another number follows → no -s: six cent trente.")},
{q:"«deux millions d’habitants»", a:true}
]}
]},

/* ---------- 8. Phonétique : voyelles nasales [ɛ̃], [ɑ̃], [ɔ̃] ---------- */
{
id:"u4-phonetique", sec:"book", unit:"4", kind:"Phonétique",
title:"Les voyelles nasales [ɛ̃], [ɑ̃], [ɔ̃]", ru:TF("Носовые гласные [ɛ̃], [ɑ̃], [ɔ̃] и немое -ent у глаголов","Nasal vowels [ɛ̃], [ɑ̃], [ɔ̃] and silent -ent in verbs"), page:PG("64, 70"),
theory:`
${LEAD(TF(`Во французском три носовых звука из этого юнита: ${F("[ɛ̃]")}, ${F("[ɑ̃]")} и ${F("[ɔ̃]")}. Буква ${F("n")} (или ${F("m")} перед ${F("p, b")}) при этом отдельно не слышится — воздух идёт через нос. Главное исключение: окончание глаголов ${F("-ent")} не читается вообще.`, `French has three nasal vowels here: ${F("[ɛ̃]")}, ${F("[ɑ̃]")} and ${F("[ɔ̃]")}. You don’t pronounce the ${F("n")} (or ${F("m")} before ${F("p, b")}) separately — the air passes through the nose. One vital trap: the verb ending ${F("-ent")} is completely silent.`))}
${SEC(TF("Три носовых звука и как они пишутся","Three nasal sounds and how they are spelt"))}
${CHOOSE([
{lab:TF("Улыбка, «эн»","Lips spread"), hint:"in, un, ien, ain, ym", key:"[ɛ̃]", plain:true, acc:true, ex:["jard<b>in</b>","<b>un</b> · b<b>ien</b>","tr<b>ain</b> · s<b>ym</b>pa","<b>im</b>possible"]},
{lab:TF("Открытый «ан»","Open mouth"), hint:"an, en (am, em)", key:"[ɑ̃]", plain:true, ex:["b<b>an</b>lieue","c<b>en</b>tre · pr<b>en</b>dre","ch<b>am</b>bre","sept<b>em</b>bre"]},
{lab:TF("Округлённый «он»","Lips rounded"), hint:"on (om)", key:"[ɔ̃]", plain:true, ex:["p<b>on</b>t","stati<b>on</b>","m<b>on</b>ter","t<b>om</b>ber"]}
])}
${SEC(TF("Когда n превращается в m","When n turns into m"))}
${MERGE([
{f:["n","+","p / b","→"], r:"m", hl:true, ex:`${F("i<b>m</b>possible")} [ɛ̃] · ${F("cha<b>m</b>bre")} [ɑ̃] · ${F("to<b>m</b>ber")} [ɔ̃]`}
])}
${KCAP(TF(`Звук остаётся тем же самым носовым — просто перед ${F("p")} и ${F("b")} вместо ${F("n")} пишут ${F("m")}.`, `The nasal sound stays the same — you simply spell ${F("n")} as ${F("m")} before ${F("p")} and ${F("b")}.`))}
${SEC(TF("Ловушка: -ent на конце слов","Trap: -ent at the end of a word"))}
${PAIRS([TF("Слово","Word"), TF("Что слышим","What you hear"), TF("Почему","Why")],[
[F(`ils habit${KA("ent")}`), "[-]", TF("глагол во мн. ч.: -ent НЕ читается","plural verb: -ent is SILENT")],
[F(`ils utilis${KA("ent")}`), "[-]", TF("глагол во мн. ч.: -ent НЕ читается","plural verb: -ent is SILENT")],
[F(`elles prenn${KA("ent")}`), "[-]", TF("глагол во мн. ч.: слышно последнее n, -ent молчит","plural verb: you hear n, -ent is silent")],
[F(`souv${KA("ent")} / comm${KA("ent")}`), "[ɑ̃]", TF("это не глагол — en даёт [ɑ̃], t молчит","not a verb — en is [ɑ̃], t is silent")]
], {cols:"minmax(0,1fr) minmax(0,.5fr) minmax(0,1.4fr)"})}
${ASIDE(TF(`Если после носовой гласной сразу стоит ещё одна гласная (или удвоенная ${F("nn/mm")}), носовой звук пропадает и буква ${F("n/m")} читается обычно: ${F("un")} [ɛ̃] ≠ ${F("une")} [yn], ${F("bon")} [ɔ̃] ≠ ${F("bonne")} [ɔn].`, `If a vowel or double ${F("nn/mm")} follows, there is no nasal vowel and ${F("n/m")} is pronounced normally: ${F("un")} [ɛ̃] ≠ ${F("une")} [yn], ${F("bon")} [ɔ̃] ≠ ${F("bonne")} [ɔn].`))}
${SEC(TF("Не путай","Don’t mix up"))}
${TRAPS([
["ils habitent [abitɑ̃]", "ils habitent [abit]", TF("У глаголов во мн. ч. окончание -ent не читается.","In plural verbs -ent is silent.")],
["inpossible / onbre", "impossible / ombre", TF("Перед p и b пишется m, а не n.","Write m instead of n before p and b.")],
["une [ɛ̃n]", "une [yn]", TF("После u стоит n + гласная e → нет носового звука.","n + vowel e follows u → no nasal vowel.")]
])}
${SEC(TF("Проверь себя","Check yourself"))}
${QUIZ([
[TF("Какой носовой звук в слове «train» и в слове «chambre»?","Which nasal sound is in «train» and «chambre»?"), TF("train → [ɛ̃] (ain) · chambre → [ɑ̃] (am перед b)", "train → [ɛ̃] (ain) · chambre → [ɑ̃] (am before b)")],
[TF("Как читается окончание -ent в «ils prennent»?","How is -ent read in «ils prennent»?"), TF("Не читается [-]: слышно только [pʁɛn].", "It’s silent [-]: you only hear [pʁɛn].")],
[TF("Почему в слове «tomber» пишется m, а не n?","Why is «tomber» spelt with m instead of n?"), TF("Перед b и p вместо n пишется m (звучит всё равно [ɔ̃]).", "Before b and p write m instead of n (still pronounced [ɔ̃]).")],
[TF("Назови три варианта написания звука [ɛ̃].","Name three ways to spell [ɛ̃]."), F("in (jardin), ain (train), ien (bien) / un / ym")]
])}
`,
ex:[
{t:"sort", h:TF("Какой носовой звук: [ɛ̃], [ɑ̃] или [ɔ̃]?","Which nasal sound: [ɛ̃], [ɑ̃] or [ɔ̃]?"), cats:["[ɛ̃]","[ɑ̃]","[ɔ̃]"], w:[
"in / un / ien / ain / ym / im → [ɛ̃]; an / en / am / em → [ɑ̃]; on / om → [ɔ̃].",
"in / un / ien / ain / ym / im → [ɛ̃]; an / en / am / em → [ɑ̃]; on / om → [ɔ̃]."], items:[["le jardin",0],["le train",0],["sympa",0],["impossible",0],["le centre",1],["la banlieue",1],["la chambre",1],["septembre",1],["le pont",2],["la station",2],["tomber",2],["bonjour",2]]},
{t:"mc", h:TF("Где какой звук (или молчащее -ent)?","Which sound (or silent -ent)?"), w:[
"in/ain/ien = [ɛ̃], an/en = [ɑ̃], on = [ɔ̃]. У глаголов на -ent (ils habitent, ils utilisent) окончание не читается.",
"in/ain/ien = [ɛ̃], an/en = [ɑ̃], on = [ɔ̃]. Plural verb endings in -ent are silent."], items:[
{q:TF("В каком слове звук [ɛ̃]?","Which word has the sound [ɛ̃]?"), o:["le train","le tram","le pont"], a:0},
{q:TF("В каком слове звук [ɑ̃]?","Which word has the sound [ɑ̃]?"), o:["prendre","jardin","sympa"], a:0},
{q:TF("В каком слове звук [ɔ̃]?","Which word has the sound [ɔ̃]?"), o:["monter","banlieue","bien"], a:0},
{q:TF("В каком слове -ent НЕ читается как [ɑ̃]?","In which word is -ent NOT read as [ɑ̃]?"), o:["ils habitent","souvent","comment"], a:0, e:TF("habitent — глагол 3-го лица мн. ч.","habitent is a 3rd-person plural verb.")}
]},
{t:"tf", h:TF("Верно или нет?","True or false?"), w:[
"Носовые: [ɛ̃] (in/ain/ien/im), [ɑ̃] (an/en/am/em), [ɔ̃] (on/om). Перед b/p ставится m. У глаголов -ent немое.",
"Nasals: [ɛ̃] (in/ain/ien/im), [ɑ̃] (an/en/am/em), [ɔ̃] (on/om). Before b/p write m. Verb -ent is silent."], items:[
{q:TF("В слове «ils utilisent» концовка -ent читается как [ɑ̃].","In «ils utilisent» the ending -ent is read [ɑ̃]."), a:false, e:TF("Это глагол во мн. ч. — -ent не читается.","It’s a plural verb — -ent is silent.")},
{q:TF("Перед буквами p и b вместо n пишется m.","Before p and b you write m instead of n."), a:true},
{q:TF("Слова «jardin» и «train» содержат звук [ɛ̃].","«jardin» and «train» both have the sound [ɛ̃]."), a:true},
{q:TF("В слове «une» звук [ɛ̃].","«une» has the sound [ɛ̃]."), a:false, e:TF("После u стоит n + e — звук [yn], не носовой.","n + e follows u — [yn], not nasal.")}
]},
{t:"drill", h:TF("Читаем вслух","Read aloud"), w:[
"Следи за носовыми и не произноси -ent в глаголах во множественном числе.",
"Watch the nasal vowels and keep -ent silent in plural verbs."], items:[
["Impossible de prendre le train en septembre sans carte.", TF("Невозможно сесть на поезд в сентябре без карты.","Impossible to take the train in September without a card.")],
["Les habitants utilisent souvent le tramway en centre-ville.", TF("Жители часто пользуются трамваем в центре города.","Residents often use the tram in the city centre.")],
["Tu vas bien ? Mon quartier est loin du grand pont.", TF("Как дела? Мой район далеко от большого моста.","How are you? My neighbourhood is far from the big bridge.")],
["Ils prennent le bus pour visiter la fontaine de la place.", TF("Они садятся на автобус, чтобы посмотреть фонтан на площади.","They take the bus to see the fountain on the square.")]
]}
]}

]; }

/* ---------- подключение тем юнита 4 ---------- */
(function(){
  const reg = list => list.forEach(tp=>{
    const w = tp.ex.map(e=>e.w || ["",""]);
    if (!WHY[tp.id]) WHY[tp.id] = w;
  });
  const ru = FR_U4("ru"), en = FR_U4("en");
  reg(ru);
  TOPICS.push(...ru); TOPICS_EN.push(...en);
})();

/* ---------- вопросы для самопроверки (юнит 4) ---------- */
(function(){
  const Q = () => [
  {tp:"u4-ville", q:TF("Как сказать «жители города»?","How do you say «the city’s residents»?"), o:["les habitants","les touristes","les bâtiments"], a:0},
  {tp:"u4-ville", q:"Le jardin n’est pas loin ___ centre-ville.", o:["du","de","de la"], a:0, e:TF("de + le = du.","de + le = du.")},
  {tp:"u4-ville", q:TF("Что значит сокращение «bd» на плане города?","What does «bd» mean on a city map?"), o:["boulevard","banque","bibliothèque"], a:0},
  {tp:"u4-ville", q:TF("Где работают мэр и городская администрация?","Where do the mayor and city council work?"), o:["à la mairie","au commissariat","à la poste"], a:0},
  {tp:"u4-cest-il-est", q:"___ un joli quartier près du fleuve.", o:["C’est","Il est","Ce sont"], a:0},
  {tp:"u4-cest-il-est", q:"La place du Capitole ? ___ très animée.", o:["Elle est","C’est une","Il est"], a:0},
  {tp:"u4-cest-il-est", q:"___ des rues calmes et vertes.", o:["Ce sont","Elles sont","C’est"], a:0},
  {tp:"u4-cest-il-est", q:"Regarde le musée ! ___ moderne et grand.", o:["Il est","C’est un","Elle est"], a:0},
  {tp:"u4-frequence", q:"Je ___ prends ___ le bus : je préfère marcher.", o:["ne / jamais","ne / pas jamais","toujours / ne"], a:0},
  {tp:"u4-frequence", q:TF("Выбери правильный порядок слов:","Choose the right word order:"), o:["Elle va souvent au parc.","Elle souvent va au parc.","Elle ne va pas souvent jamais au parc."], a:0},
  {tp:"u4-frequence", q:"Nous ___ allons ___ au théâtre. (никогда)", o:["n’ / jamais","ne / pas jamais","ne / jamais"], a:0, e:TF("Перед гласной ne → n’.","Before a vowel ne → n’.")},
  {tp:"u4-frequence", q:"Ils visitent ___ les musées de la ville. (всегда)", a:["toujours"]},
  {tp:"u4-transports", q:"Nous ___ le tramway tous les matins. (prendre)", a:["prenons"]},
  {tp:"u4-transports", q:"Ils ___ le train de 8 heures. (prendre)", a:["prennent"]},
  {tp:"u4-transports", q:"Pour aller à la gare, je vais ___ vélo.", o:["à","en","le"], a:0},
  {tp:"u4-transports", q:"Mon frère va au travail ___ métro.", o:["en","à","au"], a:0},
  {tp:"u4-transports", q:"___ à l’arrêt « Philharmonie ».", o:["Descendez","Descendre","Prends à"], a:0},
  {tp:"u4-chemin", q:"(tu · tourner) ___ à droite après la place !", o:["Tourne","Tournes","Tournez"], a:0, e:TF("-er в форме tu без -s.","-er in the tu form drops -s.")},
  {tp:"u4-chemin", q:"(tu · prendre) ___ la première rue à gauche !", o:["Prends","Prend","Prendre"], a:0},
  {tp:"u4-chemin", q:"(nous · aller) ___ visiter les Arènes !", o:["Allons","Allez","Va"], a:0},
  {tp:"u4-chemin", q:"(vous · être) ___ prudents en trottinette !", o:["Soyez","Êtes","Soyons"], a:0},
  {tp:"u4-chemin", q:"(tu · ne pas prendre) ___ la voiture aujourd’hui !", o:["Ne prends pas","Ne prend pas","N’aie pas"], a:0},
  {tp:"u4-connecteurs", q:"Je prends le bus ___ aller à l’école.", o:["pour","parce que","mais"], a:0},
  {tp:"u4-connecteurs", q:"Il marche ___ il fait beau aujourd’hui.", o:["parce qu’","pour","sans"], a:0},
  {tp:"u4-connecteurs", q:"J’aime le vélo, ___ j’habite trop loin.", o:["mais","pour","parce que"], a:0},
  {tp:"u4-connecteurs", q:"Vous ne pouvez pas monter dans le train ___ ticket.", o:["sans","avec","pour"], a:0},
  {tp:"u4-nombres", q:"200", o:["deux cents","deux cent","deux milles"], a:0},
  {tp:"u4-nombres", q:"352", o:["trois cent cinquante-deux","trois cents cinquante-deux","un trois cent cinquante-deux"], a:0},
  {tp:"u4-nombres", q:"2 000", o:["deux mille","deux milles","deux cent mille"], a:0, e:TF("mille не принимает -s.","mille never takes -s.")},
  {tp:"u4-nombres", q:"2 000 000 d’habitants", o:["deux millions d’habitants","deux million d’habitants","deux milles millions"], a:0},
  {tp:"u4-phonetique", q:TF("В каком слове звук [ɛ̃]?","Which word has the sound [ɛ̃]?"), o:["le train","le pont","la banlieue"], a:0},
  {tp:"u4-phonetique", q:TF("В каком слове звук [ɔ̃]?","Which word has the sound [ɔ̃]?"), o:["la station","le jardin","la chambre"], a:0},
  {tp:"u4-phonetique", q:TF("Как читается -ent в «ils habitent»?","How is -ent read in «ils habitent»?"), o:[TF("не читается [-]","silent [-]"),"[ɑ̃]","[ɛ̃]"], a:0}
  ];
  FRL = "ru"; POOL.push(...Q());
  FRL = "en"; POOL_EN.push(...Q());
  FRL = "ru";
})();

/* ---------- Quizlet: наборы юнита 4 ---------- */
QSETS.push(
{id:"ville", unit:"4", t:"La ville et le quartier", ru:"Город, улицы, здания", en:"City, streets, buildings", w:[
["le centre-ville","центр города","city centre"],["la banlieue","пригород","suburbs"],["le quartier","район, квартал","neighbourhood"],["la rue","улица","street"],["l’avenue","проспект, авеню","avenue"],["le boulevard","бульвар","boulevard"],["la place","площадь","square"],["le pont","мост","bridge"],["le quai","набережная","quay"],["le fleuve","река","river"],["le bâtiment","здание","building"],["la banque","банк","bank"],["la bibliothèque","библиотека","library"],["le commissariat","полицейский участок","police station"],["l’école","школа","school"],["l’église","церковь","church"],["la fontaine","фонтан","fountain"],["la gare","вокзал","railway station"],["le jardin","сад, сквер","garden"],["la mairie","мэрия","town hall"],["le musée","музей","museum"],["le parc","парк","park"],["la poste","почта","post office"],["le théâtre","театр","theatre"],["les habitants","жители","residents"],["les touristes","туристы","tourists"],["près de","рядом с","near"],["loin de","далеко от","far from"]]},
{id:"transports", unit:"4", t:"Les transports et la direction", ru:"Транспорт, маршрут, указания", en:"Transport and directions", w:[
["en bus","на автобусе","by bus"],["en métro","на метро","by metro"],["en train","на поезде","by train"],["en tramway","на трамвае","by tram"],["en voiture","на машине","by car"],["à pied","пешком","on foot"],["à vélo","на велосипеде","by bike"],["à trottinette","на самокате","by scooter"],["le covoiturage","совместная поездка, карпулинг","carpooling"],["les transports en commun","общественный транспорт","public transport"],["l’arrêt","остановка (автобуса / трамвая)","stop (bus / tram)"],["la station","станция метро","metro station"],["la ligne","линия","line"],["le ticket","разовый билет","single ticket"],["la carte de transport","проездная карта","travel card"],["l’itinéraire","маршрут","route"],["prendre","брать, садиться на транспорт","to take"],["descendre à","выходить на (остановке)","to get off at"],["tourner à droite","повернуть направо","to turn right"],["tourner à gauche","повернуть налево","to turn left"],["continuer tout droit","идти / ехать прямо","to go straight ahead"]]},
{id:"connecteurs-nombres", unit:"4", t:"Fréquence, connecteurs et nombres", ru:"Частота, связки и большие числа", en:"Frequency, connectors and large numbers", w:[
["toujours","всегда","always"],["souvent","часто","often"],["ne … jamais","никогда","never"],["pour (+ inf.)","чтобы (+ инф.)","in order to (+ inf.)"],["parce que","потому что","because"],["mais","но","but"],["avec","с","with"],["sans","без","without"],["cent","сто (100)","a hundred"],["deux cents","двести (200)","two hundred"],["mille","тысяча (1 000)","a thousand"],["un million","миллион (1 000 000)","a million"],["un milliard","миллиард (1 000 000 000)","a billion"]]}
);

/* ---------- «Почему так» v2 (WHY2 & WHYP) для юнита 4 ---------- */
WHY2_ADD({
"u4-ville": [
{r:["Улицы и водные пути: rue, avenue, boulevard, place, pont, quai, fleuve. Места и здания: banque, bibliothèque, commissariat, école, église, gare, mairie, musée, parc, poste, théâtre.",
    "Streets and waterways: rue, avenue, boulevard, place, pont, quai, fleuve. Places and buildings: banque, bibliothèque, commissariat, école, église, gare, mairie, musée, parc, poste, théâtre."],
 t:["Дороги и пути по воде — это rue, avenue, boulevard, pont, quai, fleuve; здания и учреждения — bibliothèque, mairie, commissariat, église, gare, musée.",
    "Routes and waterways include rue, avenue, boulevard, pont, quai, fleuve; buildings and venues include bibliothèque, mairie, commissariat, église, gare, musée."]},
{r:["Различай жителей (habitants), части города (quartier, centre-ville, banlieue), дороги и культурные места (théâtre, musée).",
    "Distinguish residents (habitants), parts of the city (quartier, centre-ville, banlieue), streets and cultural venues (théâtre, musée)."],
 i:[["habitants — люди, которые живут в городе; touristes — приезжают посмотреть.","habitants are the people who live in the city; touristes come to visit."],
    ["За пределами центра находится пригород — la banlieue.","Outside the city centre lies the suburbs — la banlieue."],
    ["rue, avenue, boulevard — дороги; la mairie — здание мэрии.","rue, avenue, boulevard are roads; la mairie is the town hall building."],
    ["fleuve, pont, quai связаны с рекой; habitants — люди.","fleuve, pont, quai relate to the river; habitants are people."],
    ["Спектакли идут в театре — au théâtre.","Plays are performed at the theatre — au théâtre."],
    ["На карте av. сокращает слово avenue (проспект).","On a map av. stands for avenue."]]},
{r:["Соотноси названия городских мест с тем, что там происходит или находится.",
    "Match city places with what happens or belongs there."],
 t:["gare — поезда, bibliothèque — книги, poste — письма и посылки, banque — деньги, école — уроки, fontaine — вода на площади.",
    "gare — trains, bibliothèque — books, poste — letters and parcels, banque — money, école — lessons, fontaine — water on a square."]},
{r:["После près и loin всегда ставится предлог de (de + le = du). Род и сокращения: r. = rue.",
    "After près and loin always use de (de + le = du). Check contractions and map abbreviations: r. = rue."],
 i:[["Пригород — la banlieue (в пригороде: en banlieue).","Suburbs = la banlieue (in the suburbs: en banlieue)."],
    ["près de + la place → de (женский род, не сливается).","près de + la place → de (feminine, no contraction)."],
    ["loin + de + le centre → loin du centre.","loin + de + le centre → loin du centre."],
    ["Сокращение r. на карте означает rue.","The map abbreviation r. stands for rue."],
    ["Большая река, текущая через город к морю, — un fleuve.","A major river flowing through a city to the sea is un fleuve."]]},
{r:["Запоминай существительные сразу с артиклем, чтобы уверенно выбирать род (l’avenue — ж. р., le boulevard — м. р.).",
    "Learn each noun with its article so gender comes naturally (l’avenue f., le boulevard m.)."],
 t:["Пролистай карточки: проверяй не только перевод, но и артикль le / la (и род у слов на l’).","Go through the cards checking both the meaning and the article le / la (plus gender for l’ words)."]}
],
"u4-cest-il-est": [
{r:["C’est / Ce sont + артикль + существительное; Il / Elle est, Ils / Elles sont + прилагательное без артикля.",
    "C’est / Ce sont + article + noun; Il / Elle est, Ils / Elles sont + bare adjective."],
 t:["Если в выражении есть артикль (un, une, des, la) и существительное — оно идёт после C’est / Ce sont. Если одно прилагательное (grand, animée, tranquilles, sympa) — после Il / Elle est / Ils / Elles sont.",
    "If there’s an article (un, une, des, la) and a noun, it goes after C’est / Ce sont. If there’s just an adjective (grand, animée, tranquilles, sympa), it goes after Il / Elle est / Ils / Elles sont."]},
{r:["Выбирай C’est / Ce sont перед артиклем и существительным, Il / Elle est / Ils / Elles sont перед прилагательным.",
    "Pick C’est / Ce sont before article + noun, and Il / Elle est / Ils / Elles sont before an adjective."],
 i:[["la place — с артиклем la → C’est la place du Capitole.","la place has the article la → C’est la place du Capitole."],
    ["dynamique — прилагательное без артикля, quartier (м. р.) → Il est.","dynamique is a bare adjective, quartier (m.) → Il est."],
    ["un joli jardin — артикль + существительное → C’est.","un joli jardin is article + noun → C’est."],
    ["petite et calme — прилагательные, rue (ж. р.) → Elle est.","petite et calme are adjectives, rue (f.) → Elle est."],
    ["des habitants — множественное число с артиклем → Ce sont.","des habitants is plural with an article → Ce sont."],
    ["roses — прилагательное ж. р. мн. ч. (les façades) → Elles sont.","roses is a feminine plural adjective (les façades) → Elles sont."]]},
{r:["Согласуй конструкцию с наличием артикля и родом/числом слова, о котором идёт речь.",
    "Match the structure to whether there’s an article and to the noun’s gender and number."],
 i:[["une belle ville — артикль + сущ. → C’est.","une belle ville is article + noun → C’est."],
    ["la bibliothèque (ж. р.) + прилагательные → Elle est.","la bibliothèque (f.) + adjectives → Elle est."],
    ["le parc (м. р.) + прилагательные → Il est.","le parc (m.) + adjectives → Il est."],
    ["des fresques — существительное во мн. ч. → Ce sont.","des fresques is a plural noun → Ce sont."],
    ["les rues (ж. р. мн. ч.) + прилагательное → Elles sont.","les rues (f. pl.) + adjective → Elles sont."],
    ["un ami — артикль + сущ. → C’est.","un ami is article + noun → C’est."]]},
{r:["Сначала ставим C’est / Ce sont (или подлежащее), затем глагол и существительное с артиклем или прилагательное.",
    "Put C’est / Ce sont (or the subject) first, then the verb and noun phrase or adjective."],
 t:["Помни порядок: C’est + артикль + сущ. + прил. (C’est un quartier très animé), а прилагательное обычно следует за существительным.","Keep the order: C’est + article + noun + adj. (C’est un quartier très animé), with most adjectives coming after the noun."]}
],
"u4-frequence": [
{r:["toujours и souvent ставятся сразу после глагола; в отрицании ne / n’ + глагол + jamais (без pas).",
    "toujours and souvent go right after the verb; negatives take ne / n’ + verb + jamais (no pas)."],
 i:[["Правильный порядок: глагол + souvent (Je vais souvent…).","Correct order: verb + souvent (Je vais souvent…)."],
    ["jamais заменяет pas: ne prends jamais.","jamais replaces pas: ne prends jamais."],
    ["После глагола без отрицания: Elle prend toujours.","After the verb without negation: Elle prend toujours."],
    ["ne перед глаголом, jamais сразу после: Ils ne vont jamais.","ne before verb, jamais right after: Ils ne vont jamais."],
    ["aimes начинается с гласной → n’ … jamais.","aimes starts with a vowel → n’ … jamais."]]},
{r:["Определи значение (100% — toujours, часто — souvent, 0% — ne / n’ … jamais) и не добавляй pas.",
    "Pick the meaning (100% — toujours, often — souvent, 0% — ne / n’ … jamais) and never add pas."],
 i:[["100% = toujours (после travaille).","100% = toujours (after travaille)."],
    ["часто = souvent (после visitons).","often = souvent (after visitons)."],
    ["0% с глаголом на согласную = ne … jamais.","0% with consonant-initial verb = ne … jamais."],
    ["0% с prends = ne … jamais (без pas).","0% with prends = ne … jamais (no pas)."],
    ["allons начинается с гласной → n’ … jamais.","allons starts with a vowel → n’ … jamais."]]},
{r:["Собери фразу по схеме: подлежащее + (ne) + глагол + слово частоты + дополнение.",
    "Build the sentence: subject + (ne) + verb + frequency word + rest."],
 t:["Наречия частоты в настоящем времени приклеены к позиции сразу после спрягаемого глагола: allons souvent, ne vais jamais, prends toujours.",
    "In the present tense these frequency adverbs sit directly after the conjugated verb: allons souvent, ne vais jamais, prends toujours."]},
{r:["Ищи две частые ошибки: слово частоты перед глаголом (*souvent prend) и лишнее pas рядом с jamais (*ne pas jamais).",
    "Watch for the two main errors: adverb before the verb (*souvent prend) and an extra pas with jamais (*ne pas jamais)."],
 i:[["Верный порядок: глагол + toujours.","Correct order: verb + toujours."],
    ["Нельзя ставить pas и jamais вместе.","Never combine pas and jamais."],
    ["Ошибка порядка слов: souvent должно стоять после prend.","Wrong word order: souvent must follow prend."],
    ["Всё верно: n’allons jamais + место.","All correct: n’allons jamais + place."]]}
],
"u4-transports": [
{r:["prendre: je prends, tu prends, il prend (с d, без s), nous prenons, vous prenez (одна n, без d), ils prennent (с nn).",
    "prendre: je prends, tu prends, il prend (with d, no s), nous prenons, vous prenez (single n, no d), ils prennent (double nn)."],
 t:["В ед. числе основа prend- (je prends, tu prends, il prend). В nous/vous буква d уходит (prenons, prenez), а в ils/elles буква n удваивается (prennent).",
    "Singular uses prend- (je prends, tu prends, il prend). In nous/vous the d drops (prenons, prenez), and in ils/elles n doubles (prennent)."]},
{r:["Внутри транспорта → en (bus, métro, train, voiture, tramway). Сверху или пешком → à (pied, vélo, trottinette).",
    "Inside a vehicle → en (bus, métro, train, voiture, tramway). On foot or astride → à (pied, vélo, trottinette)."],
 t:["Закрытый транспорт (bus, métro, train, voiture, tramway) сочетается с en; движение пешком (pied) и двухколёсный открытый транспорт (vélo, trottinette) — с à.",
    "Enclosed transport (bus, métro, train, voiture, tramway) goes with en; on foot (pied) and two-wheeled open rides (vélo, trottinette) go with à."]},
{r:["Выбирай форму глагола prendre и правильный предлог (en / à) по виду транспорта.",
    "Choose the right form of prendre and preposition (en / à) for the transport."],
 i:[["pied всегда требует предлога à (à pied).","pied always takes à (à pied)."],
    ["У nous глагол prendre теряет d → prenons.","nous drops the d in prendre → prenons."],
    ["train и voiture — внутри салона → en / en.","train and voiture are enclosed → en / en."],
    ["vélo — с предлогом à (à vélo).","vélo takes à (à vélo)."],
    ["Выход на остановке (vous): Descendez à l’arrêt…","Getting off at a stop (vous): Descendez à l’arrêt…"],
    ["ils + prendre → prennent (удвоенное n).","ils + prendre → prennent (double n)."]]},
{r:["Помни чередование основы в prendre (prend / pren / prenn) и слияние de + le = du.",
    "Remember the stem changes in prendre (prend / pren / prenn) and de + le = du."],
 i:[["ils + prendre → prennent.","ils + prendre → prennent."],
    ["vous + prendre → prenez.","vous + prendre → prenez."],
    ["on (= il/elle) + prendre → prend.","on (= il/elle) + prendre → prend."],
    ["trottinette → à trottinette.","trottinette → à trottinette."],
    ["от центра (le centre) → du centre.","from the centre (le centre) → du centre."]]},
{r:["Соотнеси виды транспорта и дорожные понятия с их ролью.",
    "Match transport options and travel terms with their description."],
 t:["0–1 км — à pied, 2–5 км — à vélo, 30+ км с попутчиками — covoiturage, разовый билет — ticket, остановка — arrêt.",
    "0–1 km — à pied, 2–5 km — à vélo, 30+ km ridesharing — covoiturage, single ticket — ticket, stop — arrêt."]},
{r:["Повторяй названия транспорта сразу с предлогом (en bus, à vélo) — так предлог не забудется в речи.",
    "Review transport words with their prepositions (en bus, à vélo) so they come naturally in speech."],
 t:["Обрати внимание на род l’arrêt (m.) и l’itinéraire (m.), а также на предлоги en и à.","Pay attention to the gender of l’arrêt (m.) and l’itinéraire (m.), plus en vs à."]}
],
"u4-chemin": [
{r:["Повелительное наклонение: только tu, nous, vous и без местоимения. У -er и aller в tu нет -s; у être (sois/soyons/soyez) и avoir (aie/ayons/ayez) особые формы.",
    "Imperative: only tu, nous, vous with no pronoun. -er verbs and aller drop -s on tu; être (sois/soyons/soyez) and avoir (aie/ayons/ayez) are irregular."],
 i:[["continuer (-er) в форме tu без -s → Continue !","continuer (-er) in tu drops -s → Continue !"],
    ["prendre с vous → Prenez ! (без d).","prendre with vous → Prenez ! (no d)."],
    ["aller с nous → Allons !","aller with nous → Allons !"],
    ["être с tu → Sois !","être with tu → Sois !"],
    ["regarder (-er) с tu без -s → Regarde !","regarder (-er) in tu drops -s → Regarde !"],
    ["avoir с vous → Ayez !","avoir with vous → Ayez !"]]},
{r:["Следи за лицом в скобках, исчезновением -s у глаголов на -er в tu и формой отрицания ne … pas.",
    "Watch the person in brackets, the dropped -s for -er verbs on tu, and ne … pas for negatives."],
 i:[["regarder (tu) → Regarde (без -s).","regarder (tu) → Regarde (no -s)."],
    ["acheter (vous) → Achetez.","acheter (vous) → Achetez."],
    ["monter (nous) → Montons.","monter (nous) → Montons."],
    ["prendre (tu) сохраняет -s, а ne… pas ставится вокруг глагола → Ne prends pas.","prendre (tu) keeps -s, wrapped in ne… pas → Ne prends pas."],
    ["avoir (tu) → Aie.","avoir (tu) → Aie."],
    ["tourner (vous) → Tournez.","tourner (vous) → Tournez."]]},
{r:["Выучи готовые блоки ориентации в городе: tout droit, à droite, à gauche, 1re / 2e rue.",
    "Learn the fixed direction chunks: tout droit, à droite, à gauche, 1re / 2e rue."],
 t:["Соотноси французские указания с переводом: tout droit = прямо, à droite = направо, à gauche = налево, 1re = первая, 2e = вторая.",
    "Match each French direction with its meaning: tout droit = straight on, à droite = right, à gauche = left, 1re = first, 2e = second."]},
{r:["В вопросе о дороге используют Excusez-moi / Où est…; в инструкции начинают с повелительного глагола.",
    "Direction questions use Excusez-moi / Où est…; instructions start with the imperative verb."],
 t:["Проверь отрицательный приказ (Ne prenez pas la voiture…) и порядковое числительное (la deuxième rue à gauche).",
    "Check the negative imperative (Ne prenez pas la voiture…) and ordinal number (la deuxième rue à gauche)."]}
],
"u4-connecteurs": [
{r:["pour + инфинитив = цель; parce que / qu’ + фраза = причина; mais = противопоставление; avec = с; sans = без.",
    "pour + infinitive = purpose; parce que / qu’ + clause = reason; mais = contrast; avec = with; sans = without."],
 i:[["aller — инфинитив цели → pour.","aller is an infinitive of purpose → pour."],
    ["c’est moins cher — целая фраза причины → parce que.","c’est moins cher is a full reason clause → parce que."],
    ["Противопоставление «люблю, но идёт дождь» → mais.","Contrast «I like it, but it’s raining» → mais."],
    ["«без билета» (отсутствие, без артикля) → sans.","«without a ticket» (absence, no article) → sans."],
    ["«с гидом» (сопровождение + артикль) → avec.","«with a guide» (accompaniment + article) → avec."],
    ["Первая часть — цель + инфинитив (pour faire), вторая — причина + фраза (parce que c’est).","First part: purpose + infinitive (pour faire); second part: reason + clause (parce que c’est)."]]},
{r:["Выбирай связку по грамматике после пропуска (инфинитив / целая фраза / существительное) и не забывай усечение parce qu’ перед гласной.",
    "Choose by what follows (infinitive / full clause / noun) and shorten parce que to parce qu’ before a vowel."],
 i:[["payer — инфинитив после «без» → sans payer.","payer is an infinitive after «without» → sans payer."],
    ["il начинается с гласной и объясняет причину → parce qu’.","il starts with a vowel and introduces a reason → parce qu’."],
    ["aller — инфинитив цели → pour.","aller is a purpose infinitive → pour."],
    ["tes amis — «со своими друзьями» → avec.","tes amis — «with your friends» → avec."],
    ["Противопоставление (большой город, но спокойный центр) → mais.","Contrast (big city, but quiet centre) → mais."],
    ["nous habitons — согласная в начале придаточного причины → parce que.","nous habitons starts with a consonant in a reason clause → parce que."]]},
{r:["Ищи пару по смыслу: pour завершается инфинитивом, parce que — причиной, mais — контрастом.",
    "Match by logic: pour takes an infinitive, parce que a reason, mais a contrast."],
 t:["pour visiter (цель), parce qu’elle coûte cher (причина), mais je travaille (контраст), avec mon chien (с кем), sans carte (без чего).",
    "pour visiter (purpose), parce qu’elle coûte cher (reason), mais je travaille (contrast), avec mon chien (with), sans carte (without)."]},
{r:["Соединяй две части предложения через pour, parce qu’ или mais в правильном порядке.",
    "Join the two parts cleanly using pour, parce qu’ or mais."],
 t:["Связка всегда стоит на границе двух частей фразы: перед инфинитивом (pour aller) или перед придаточным (parce qu’il est / mais elle est).",
    "The connector always sits at the boundary between the two halves: before the infinitive (pour aller) or before the second clause (parce qu’il est / mais elle est)."]}
],
"u4-nombres": [
{r:["Правило -s: mille — никогда без -s; cent — с -s только в самом конце числа (deux cents); million / milliard — всегда + s во мн. ч. и + de перед существительным.",
    "-s rules: mille never takes -s; cent takes -s only at the very end (deux cents); million / milliard always take -s in plural plus de before a noun."],
 i:[["200 — ровно сотни на конце → deux cents.","200 — exact round hundreds → deux cents."],
    ["После cent есть cinquante-deux → cent без -s.","cinquante-deux follows cent → cent drops -s."],
    ["mille никогда не получает -s → deux mille.","mille never takes -s → deux mille."],
    ["Перед 1 000 un не ставится → просто mille.","Do not put un before 1,000 → just mille."],
    ["Перед million нужен un, а перед существительным d’ → un million d’habitants.","million needs un before it and d’ before a noun → un million d’habitants."],
    ["milliard во мн. ч. получает -s → deux milliards.","milliard takes -s in plural → deux milliards."]]},
{r:["Слушай число по разрядам: сначала миллионы/тысячи, потом сотни, потом десятки и единицы.",
    "Listen block by block: millions/thousands first, then hundreds, then tens and units."],
 t:["Собирай запись слева направо: cent = 100, deux cents = 200, trois cent cinquante-deux = 352, deux mille cinq cents = 2500.",
    "Build digits left to right: cent = 100, deux cents = 200, trois cent cinquante-deux = 352, deux mille cinq cents = 2500."]},
{r:["Пиши числа словами, проверяя -s в cent, mille, millions и дефисы.",
    "Write the numbers in words, checking -s on cent, mille, millions and hyphens."],
 i:[["100 — просто cent, без un.","100 is simply cent, no un."],
    ["200 — на конце слова → deux cents (с -s).","200 ends on hundreds → deux cents (with -s)."],
    ["410 — за cent следует dix → quatre cent dix (без -s).","410 has dix after cent → quatre cent dix (no -s)."],
    ["3 000 — mille без -s → trois mille.","3,000 — mille takes no -s → trois mille."],
    ["10 000 — mille без -s → dix mille.","10,000 — mille takes no -s → dix mille."],
    ["2 000 000 — million во мн. ч. с -s → deux millions.","2,000,000 — plural million takes -s → deux millions."]]},
{r:["Проверь три ловушки правописания: *milles, лишнее -s в середине числа у cent, отсутствие -s у millions.",
    "Check the three spelling traps: *milles, -s in the middle on cent, missing -s on millions."],
 i:[["Ошибка: mille никогда не принимает -s.","Wrong: mille never takes -s."],
    ["Верно: 400 — ровные сотни в конце числа → quatre cents.","Right: 400 is an exact round hundred → quatre cents."],
    ["Ошибка: после cent идёт trente → пишем six cent trente.","Wrong: trente follows cent → write six cent trente."],
    ["Верно: deux millions (с -s) + d’habitants.","Right: deux millions (with -s) + d’habitants."]]}
],
"u4-phonetique": [
{r:["Носовые гласные: [ɛ̃] = in/un/ien/ain/ym/im; [ɑ̃] = an/en/am/em; [ɔ̃] = on/om.",
    "Nasal vowels: [ɛ̃] = in/un/ien/ain/ym/im; [ɑ̃] = an/en/am/em; [ɔ̃] = on/om."],
 t:["Ориентируйся по буквам: in/ain/ym/im → [ɛ̃]; an/en/am/em → [ɑ̃]; on/om → [ɔ̃] (помни: перед p и b пишется m).",
    "Use the spelling clues: in/ain/ym/im → [ɛ̃]; an/en/am/em → [ɑ̃]; on/om → [ɔ̃] (m replaces n before p and b)."]},
{r:["Различай три носовых звука и помни, что глагольное -ent на конце не читается.",
    "Tell the three nasal vowels apart and remember plural verb -ent is silent."],
 i:[["le train (ain) → [ɛ̃]; tram → [a], pont → [ɔ̃].","le train (ain) → [ɛ̃]; tram → [a], pont → [ɔ̃]."],
    ["prendre (en) → [ɑ̃]; jardin, sympa → [ɛ̃].","prendre (en) → [ɑ̃]; jardin, sympa → [ɛ̃]."],
    ["monter (on) → [ɔ̃]; banlieue → [ɑ̃], bien → [ɛ̃].","monter (on) → [ɔ̃]; banlieue → [ɑ̃], bien → [ɛ̃]."],
    ["ils habitent — глагол 3-го лица мн. ч., -ent не читается (в отличие от наречий souvent, comment).","ils habitent is a 3rd-person plural verb, so -ent is silent (unlike souvent, comment)."]]},
{r:["Проверь правила: m перед p/b и немое окончание -ent у глаголов.",
    "Check the rules: m before p/b and silent -ent on plural verbs."],
 i:[["utilisent — глагол во мн. ч., окончание -ent не читается.","utilisent is a plural verb, so -ent is silent."],
    ["Перед p и b вместо n пишется m (impossible, chambre, tomber).","Write m instead of n before p and b (impossible, chambre, tomber)."],
    ["in в jardin и ain в train дают звук [ɛ̃].","in in jardin and ain in train both produce [ɛ̃]."],
    ["В une после u идёт n + гласная e → звук [yn], носовой гласной нет.","In une, n + vowel e follows u → [yn], no nasal vowel."]]},
{r:["Произноси носовой звук единым выдохом через нос, не дочитывая n/m отдельно, а в глаголах отбрасывай -ent.",
    "Pronounce each nasal vowel smoothly without adding a separate n/m sound, and drop -ent on plural verbs."],
 t:["Следи за контрастом вслух: impossible [ɛ̃], septembre [ɑ̃], prennent (слышно [n], -ent молчит), habitent / utilisent (-ent молчит).",
    "Focus on the contrasts aloud: impossible [ɛ̃], septembre [ɑ̃], prennent (hear [n], -ent silent), habitent / utilisent (-ent silent)."]}
]
});

WHYP_ADD("fr", {
"u4-ville": {
"Как сказать «жители города»?": [
  "habitants — люди, которые живут в городе; touristes — приезжают посмотреть.",
  "habitants are residents; touristes are visitors."
],
"Le jardin n’est pas loin ___ centre-ville.": [
  "После loin всегда идёт de: de + le = du.",
  "loin takes de: de + le = du."
],
"Что значит сокращение «bd» на плане города?": [
  "На французских планах bd (в Канаде boul.) сокращает boulevard.",
  "On French maps bd (boul. in Canada) stands for boulevard."
],
"Где работают мэр и городская администрация?": [
  "Мэрия — la mairie (à la mairie).",
  "Town hall = la mairie (à la mairie)."
]
},
"u4-cest-il-est": {
"___ un joli quartier près du fleuve.": [
  "un joli quartier — артикль + существительное → C’est.",
  "un joli quartier has an article + noun → C’est."
],
"La place du Capitole ? ___ très animée.": [
  "Только прилагательное animée о женском слове la place → Elle est.",
  "Bare adjective animée for feminine la place → Elle est."
],
"___ des rues calmes et vertes.": [
  "des rues — множественное число с артиклем → Ce sont.",
  "des rues is plural with an article → Ce sont."
],
"Regarde le musée ! ___ moderne et grand.": [
  "le musée — м. р., дальше прилагательные без артикля → Il est.",
  "le musée (m.) + bare adjectives → Il est."
]
},
"u4-frequence": {
"Je ___ prends ___ le bus : je préfère marcher.": [
  "Отрицание «никогда» — ne + глагол + jamais, без pas.",
  "Negative «never» = ne + verb + jamais, without pas."
],
"Выбери правильный порядок слов:": [
  "В настоящем времени souvent ставится сразу после глагола.",
  "In the present tense, souvent goes right after the verb."
],
"Nous ___ allons ___ au théâtre. (никогда)": [
  "allons начинается с гласной → n’ … jamais.",
  "allons starts with a vowel → n’ … jamais."
],
"Ils visitent ___ les musées de la ville. (всегда)": [
  "«всегда» = toujours.",
  "«always» = toujours."
]
},
"u4-transports": {
"Nous ___ le tramway tous les matins. (prendre)": [
  "nous + prendre → prenons (буква d исчезает).",
  "nous + prendre → prenons (the d drops)."
],
"Ils ___ le train de 8 heures. (prendre)": [
  "ils + prendre → prennent (удвоенное n).",
  "ils + prendre → prennent (double n)."
],
"Pour aller à la gare, je vais ___ vélo.": [
  "Велосипед, самокат и пешком употребляются с à: à vélo.",
  "Bike, scooter and on foot take à: à vélo."
],
"Mon frère va au travail ___ métro.": [
  "Закрытый транспорт (метро, автобус, поезд, машина) — с en: en métro.",
  "Enclosed transport (metro, bus, train, car) takes en: en métro."
],
"___ à l’arrêt « Philharmonie ».": [
  "Повелительное наклонение (вы): Descendez à l’arrêt…",
  "Imperative (vous): Descendez à l’arrêt…"
]
},
"u4-chemin": {
"(tu · tourner) ___ à droite après la place !": [
  "Глаголы на -er в форме tu теряют -s → Tourne !",
  "-er verbs in the tu imperative drop -s → Tourne !"
],
"(tu · prendre) ___ la première rue à gauche !": [
  "prendre — не на -er: в форме tu буква -s сохраняется → Prends !",
  "prendre isn’t an -er verb: keep -s in tu → Prends !"
],
"(nous · aller) ___ visiter les Arènes !": [
  "Форма nous у aller в повелительном наклонении → Allons !",
  "Imperative nous of aller → Allons !"
],
"(vous · être) ___ prudents en trottinette !": [
  "Особая форма повелительного наклонения être (vous) → Soyez !",
  "Irregular imperative of être (vous) → Soyez !"
],
"(tu · ne pas prendre) ___ la voiture aujourd’hui !": [
  "Отрицательный приказ: Ne + глагол (Prends) + pas → Ne prends pas.",
  "Negative imperative: Ne + verb (prends) + pas → Ne prends pas."
]
},
"u4-connecteurs": {
"Je prends le bus ___ aller à l’école.": [
  "Цель + инфинитив → pour (pour aller).",
  "Purpose + infinitive → pour (pour aller)."
],
"Il marche ___ il fait beau aujourd’hui.": [
  "Причина + фраза на гласную → parce qu’.",
  "Reason + vowel-initial clause → parce qu’."
],
"J’aime le vélo, ___ j’habite trop loin.": [
  "Противопоставление «люблю, но далеко» → mais.",
  "Contrast «I like it, but too far» → mais."
],
"Vous ne pouvez pas monter dans le train ___ ticket.": [
  "Отсутствие без артикля («без билета») → sans.",
  "Absence without an article («without a ticket») → sans."
]
},
"u4-nombres": {
"200": [
  "Ровные сотни в конце числа получают -s → deux cents.",
  "Exact round hundreds take -s → deux cents."
],
"352": [
  "Если после сотен есть ещё цифры, cent пишется без -s → trois cent cinquante-deux.",
  "When more digits follow, cent has no -s → trois cent cinquante-deux."
],
"2 000": [
  "mille никогда не принимает -s → deux mille.",
  "mille never takes -s → deux mille."
],
"2 000 000 d’habitants": [
  "million во множественном числе всегда принимает -s → deux millions d’habitants.",
  "Plural million always takes -s → deux millions d’habitants."
]
},
"u4-phonetique": {
"В каком слове звук [ɛ̃]?": [
  "Буквосочетание ain в слове train даёт носовой звук [ɛ̃].",
  "ain in train produces the nasal vowel [ɛ̃]."
],
"В каком слове звук [ɔ̃]?": [
  "Буквосочетание on в слове station даёт носовой звук [ɔ̃].",
  "on in station produces the nasal vowel [ɔ̃]."
],
"Как читается -ent в «ils habitent»?": [
  "У глаголов в 3-м лице мн. ч. окончание -ent никогда не читается.",
  "In 3rd-person plural verbs, -ent is always silent."
]
}
});
