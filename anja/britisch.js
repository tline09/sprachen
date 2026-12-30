// Macht aus dem amerikanischen Englisch der Hauptseite britisches Englisch. Läuft vor persona.js.
(function () {
  const N = window.INHALT.en;
  // 1. Ganze Themen, die es britisch anders braucht
  const thema = (id, t, w, q) => Object.assign(N.themen.find(x => x.id === id), { t, w, q });
  thema('alltagus', 'Locker reden wie in Grossbritannien', `
you all right?|wie gehts? (Gruss)|You all right? – Yeah, not bad, you?
how's it going?|wie läufts?|Hi there, how's it going?
no worries|kein Problem|Sorry I'm late. – No worries.
sounds good|klingt gut, einverstanden|Lunch at noon? – Sounds good.
I'm all right, thanks|nein danke, ich brauche nichts|More coffee? – I'm all right, thanks.
to fancy something|Lust haben auf|Do you fancy a cup of tea?
to pop in|kurz vorbeischauen|I'll pop in on my way home.
a bit|ein bisschen|I'm a bit tired.
I reckon|ich denke, ich schätze|I reckon you're right.
to sort something out|etwas regeln, in Ordnung bringen|Don't worry, we'll sort it out.
that makes sense|das leuchtet ein|Oh, that makes sense now.
definitely|auf jeden Fall|Are you coming? – Definitely!
sorry, my fault|sorry, mein Fehler|Sorry, my fault, I forgot to call you.
to be skint|pleite sein|I'm skint until Friday.
could we have the bill, please?|könnten wir bitte zahlen?|Excuse me, could we have the bill, please?
the loo|das WC (locker)|Where's the loo?
cheers|danke; prost; tschüss|Here's your coffee. – Cheers!
brilliant|super, grossartig|You got the job? That's brilliant!
to have a natter|plaudern|We had a natter over tea.`,
    ['What have you been up to lately?', 'What do you like doing at the weekend?', 'Have you ever been to the UK?', 'What\'s the best meal you\'ve had recently?']);
  thema('slang', 'Umgangssprache und Slang', `
gonna|«going to», werde (gesprochen)|I'm gonna call you later.
wanna|«want to», will (gesprochen)|Do you wanna come with us?
gotta|«have to», muss (gesprochen)|Sorry, I've gotta go.
innit|gell, nicht wahr (sehr locker)|Cold today, innit?
mate|Kumpel, Kollege|He's an old mate of mine.
a no-brainer|eine klare Sache|Free tickets? That's a no-brainer.
to kip|pennen|Can I kip on your sofa tonight?
to chill|sich entspannen|Let's just chill at home.
to mess up|Mist bauen|I totally messed up the interview.
to lose the plot|durchdrehen|He's completely lost the plot.
dodgy|zwielichtig, dubios|This website looks dodgy.
legit|echt, seriös|Is this offer legit?
to flake|kurzfristig absagen|He flaked on us at the last minute.
to be up for|dabei sein, Lust haben auf|I'm up for a pizza.
no big deal|keine grosse Sache|It's no big deal, really.
to ghost someone|sich nicht mehr melden|She ghosted him after two dates.
knackered|fix und fertig|I'm absolutely knackered.
gutted|am Boden zerstört, sehr enttäuscht|I was gutted when we lost.
chuffed|hocherfreut|She's chuffed with her results.
to smash it|es perfekt hinkriegen|Your presentation was great, you smashed it.`,
    ['Which slang words do you like?', 'When is slang not a good idea?', 'Tell me about a time you totally messed up.', 'What were you really chuffed about recently?']);
  thema('usa', 'Leben in Grossbritannien', `
flat|Wohnung|My flat is on the third floor.
lift|Lift|Take the lift to the fifth floor.
pavement|Trottoir|Stay on the pavement.
the Tube|U-Bahn in London|The Tube is packed at eight.
petrol station|Tankstelle|Is there a petrol station nearby?
lorry|Lastwagen|The lorry blocked the road.
motorway|Autobahn|Take the motorway north.
car park|Parkplatz, Parkhaus|The car park is full.
queue|Warteschlange|We stood in the queue for an hour.
rubbish|Abfall; Unsinn|Take out the rubbish, please.
biscuit|Guetzli, Keks|Would you like a biscuit with your tea?
chips|Pommes frites|Fish and chips, please.
crisps|Pommes Chips|A packet of crisps, please.
to take away|zum Mitnehmen|Two coffees to take away, please.
bank holiday|gesetzlicher Feiertag|The shops close early on bank holidays.
fortnight|zwei Wochen|We're away for a fortnight.
autumn|Herbst|Autumn is my favourite season.
return ticket|Hin- und Rückfahrkarte|A return ticket to Oxford, please.
postcode|Postleitzahl|What's your postcode?
ground floor|Erdgeschoss|Reception is on the ground floor.`,
    ['Where in the UK would you like to travel?', 'What surprises you about British culture?', 'Plan a two-week trip through Scotland.', 'What would British people find strange in Switzerland?']);
  Object.assign(N.dialoge.find(x => x.id === 'diner'), { t: 'Im Pub bestellen', z: [['i', 'Hi, do we order here or at the table?', 'Hallo, bestellen wir hier oder am Tisch?'], ['a', 'Here at the bar, love. What can I get you?', 'Hier an der Bar, meine Liebe. Was darf es sein?'], ['i', 'Half a pint of cider, please. Do you have anything vegetarian?', 'Einen kleinen Cider, bitte. Haben Sie etwas Vegetarisches?'], ['a', 'Yes, the mushroom pie is lovely. It comes with chips and peas.', 'Ja, die Pilzpastete ist sehr fein. Dazu gibt es Pommes und Erbsen.'], ['i', 'Sounds great. Could I have a salad instead of the chips?', 'Klingt super. Könnte ich Salat statt Pommes haben?'], ['a', 'No problem at all. What\'s your table number?', 'Gar kein Problem. Welche Tischnummer haben Sie?'], ['i', 'Twelve, by the window. Shall I pay now?', 'Zwölf, am Fenster. Soll ich gleich zahlen?'], ['a', 'Yes, please. That\'s sixteen pounds fifty.', 'Ja, bitte. Das macht sechzehn Pfund fünfzig.'], ['i', 'Here you go. Cheers!', 'Bitte sehr. Danke!']] });
  N.reise = [['London', 'I sat down on the Tube. Someone\'s hat, as it turned out.', 'Ich setzte mich in der U-Bahn hin. Auf einen Hut, wie sich herausstellte.'], ['Brighton', 'A seagull stole my chips. We are no longer speaking.', 'Eine Möwe hat meine Pommes gestohlen. Wir reden nicht mehr miteinander.'], ['Oxford', 'I fell asleep in a library. They took me for a professor.', 'Ich bin in einer Bibliothek eingeschlafen. Man hielt mich für einen Professor.'], ['Cambridge', 'I tried punting. The river won.', 'Ich habe Stechkahnfahren probiert. Der Fluss hat gewonnen.'], ['Bath', 'Lovely town, alarming name.', 'Schöne Stadt, beunruhigender Name.'], ['Cardiff', 'I can now say good morning in Welsh. It took all morning.', 'Ich kann jetzt auf Walisisch guten Morgen sagen. Es hat den ganzen Morgen gedauert.'], ['Liverpool', 'Everyone here can sing. I was asked to stop.', 'Hier können alle singen. Mich bat man aufzuhören.'], ['York', 'The ghost tour was excellent. The ghosts were afraid of me.', 'Die Gespenstertour war ausgezeichnet. Die Gespenster hatten Angst vor mir.'], ['Edinburgh', 'Four seasons in one afternoon. I missed summer.', 'Vier Jahreszeiten an einem Nachmittag. Den Sommer habe ich verpasst.'], ['Loch Ness', 'I saw her. She asked me not to tell anyone.', 'Ich habe sie gesehen. Sie bat mich, es niemandem zu sagen.']];
  N.grammatik.unshift({ id: 'britisch', t: 'Britisch bleiben: die wichtigsten Unterschiede', p: 'In Filmen und im Netz hörst du viel Amerikanisch. In der Prüfung zählt, dass du nicht mischst. Achte auf die Schreibweise und auf diese Muster.', tab: [['britisch', 'amerikanisch'], ['colour, favourite, behaviour', 'color, favorite, behavior'], ['centre, theatre', 'center, theater'], ['realise, organise, analyse', 'realize, organize, analyze'], ['travelled, cancelled', 'traveled, canceled'], ['to practise, the practice', 'to practice, the practice'], ['I\'ve just eaten.', 'I just ate.'], ['She\'s got better.', 'She\'s gotten better.'], ['at the weekend', 'on the weekend'], ['I\'ve got a car.', 'I have a car.']], ex: [['Welche Schreibweise ist britisch? Her ___ surprised me.', 'behaviour', 'behavior', 'behavor'], ['What are you doing ___ the weekend?', 'at', 'in', 'by'], ['Verb, britisch: You need to ___ every day.', 'practise', 'practice', 'practize'], ['Britisch: I ___ my keys. Can you help me look?', '\'ve just lost', 'just lost', 'just lose'], ['Britisch: His English has ___ much better.', 'got', 'gotten', 'get'], ['Britisch: The meeting was ___ .', 'cancelled', 'canceled', 'cancelt']] });
  N.klang.unshift({ id: 'k14', t: 'Britisch klingen', p: 'Drei Merkmale reichen: Das r nach einem Vokal hörst du nicht, das t bleibt ein klares t, und das a in «bath» ist lang und dunkel wie in «Bahn».', w: [['car', 'Auto (das r bleibt stumm)'], ['water', 'Wasser (klares t, kein r am Ende)'], ['better', 'besser (klares t)'], ['bath', 'Bad (langes a)'], ['I can\'t', 'ich kann nicht (langes a)'], ['schedule', 'Zeitplan (britisch oft mit «sch» am Anfang)'], ['privacy', 'Privatsphäre (britisch oft mit kurzem i)']] });
  N.pruefungen = N.pruefungen.filter(p => p.id !== 'toefl'); // amerikanischer Test
  N.pruefungen.forEach(p => p.gram.unshift('britisch'));

  // 2. Einzelne Wendungen. Findet eine Regel nichts, meldet das der Test.
  const T = [
    ['action item|', 'action point|'], ['Each action item', 'Each action point'], ['best regards|', 'kind regards|'], ['Best regards, ', 'Kind regards, '], ['on the first try', 'at the first attempt'],
    ['on vacation', 'on holiday'], ['called off the game', 'called off the match'], ['The game is in the gymnasium', 'The match is in the gymnasium'], ['cell phone|Handy|I left my cell phone at home', 'mobile phone|Handy|I left my mobile at home'], ["can't afford an apartment", "can't afford a flat"], ['nonprofit', 'non-profit'],
    ['résumé|Lebenslauf (USA)|Your résumé should fit on one page', 'CV|Lebenslauf|Your CV should fit on two pages'], ['hired her right away', 'hired her straight away'], ['to quit|kündigen, aufhören|He quit his job', 'to resign|kündigen, zurücktreten|He resigned'], ['to get fired|entlassen werden|Nobody got fired', 'to get the sack|entlassen werden|Nobody got the sack'], ['raise|Lohnerhöhung (USA)|I asked for a raise', 'pay rise|Lohnerhöhung|I asked for a pay rise'],
    ["Sales tax isn't included in the price", 'VAT is included in the price'], ['In the US, a twenty percent tip', 'In the UK, a ten percent tip'], ['secondhand|gebraucht|I love secondhand stores', 'second-hand|gebraucht|I love second-hand shops'],
    ['to do the dishes|', 'to do the washing-up|'], ['turn is it to do the dishes', 'turn is it to do the washing-up'], ['trail|Wanderweg (USA)|The trail', 'footpath|Wanderweg|The footpath'], ['creek|Bach (USA)|We crossed a small creek', 'stream|Bach|We crossed a small stream'], ['Florida is hot', 'Singapore is hot'], ['shutter speed for sports', 'shutter speed for sport'],
    ['play soccer', 'play football'], ['have cell phones', 'have mobile phones'], ['the United States', 'the United Kingdom', 'articles'], ['in ___ United States', 'in ___ United Kingdom'], ['The mail ___', 'The email ___'], ['Have a great day!', 'Have a lovely day!'], ['flight to Denver', 'flight to Edinburgh'], ['nach Denver', 'nach Edinburgh'],
    ['Yeah, I just moved in last week', 'Yeah, I moved in last week'], ['der neue Nachbar?', 'die neue Nachbarin?'], ['Want to come over for', 'Do you fancy coming round for'],
    ['driving across the United States', 'driving the length of Britain'], ['quer durch die USA zu fahren', 'durch ganz Grossbritannien zu fahren'], ['ended up in Canada', 'ended up in Wales'], ['landeten sie in Kanada', 'landeten sie in Wales'], ['they left Canada', 'they left Wales'], ['signed up for a gym', 'joined a gym'], ['read his resume', 'read his CV'], ['right up my alley', 'right up my street'], ['Alltag wie in den USA', 'Alltag wie in Grossbritannien'],
    ['with a grain of salt', 'with a pinch of salt'], ['to beat around the bush', 'to beat about the bush'], ['beating around the bush', 'beating about the bush'], ['to burn bridges', 'to burn your bridges'], ["don't burn bridges", "don't burn your bridges"], ['vacation plans', 'holiday plans'], ['apart after college', 'apart after university'], ['tread lightly', 'tread carefully'], ['asygoing', 'asy-going'],
    ['principal|Schulleiter; hauptsächlich|The principal called my parents', 'principal|hauptsächlich, Haupt-|Our principal aim is safety'], ['Umsatz (GB)', 'Umsatz'], ['I burned the', 'I burnt the'], ['go figure|', 'funny, that|'], ['Go figure', 'Funny, that'], ['to reach out to|sich wenden an|Feel free to reach out to me', 'to get in touch with|sich melden bei|Feel free to get in touch with me'],
    ['need a vacation', 'need a holiday'], ['I need is a vacation', 'I need is a holiday'], ['live in Boston', 'live in Bristol'], ['steht im amerikanischen Englisch die Grundform, auch bei he, she und it.', 'steht in gehobenem Englisch die Grundform, auch bei he, she und it. Britisch hörst du oft auch «should»: I suggest that he should go.'],
    ['hundred dollars', 'hundred pounds'], ['zweihundert Dollar', 'zweihundert Pfund'], ['about your compensation', 'about your salary'], ['a raise of', 'a pay rise of'], ['additional vacation days', 'additional annual leave'], ['front desk', 'reception'],
    ['Amerikanisches und britisches Englisch sind erlaubt, bleib einfach bei einem.', 'Diese Seite übt dafür durchgehend britisches Englisch.'], ['Amerikanisches Englisch ist erlaubt, bleib einfach durchgehend dabei.', 'Diese Seite übt dafür durchgehend britisches Englisch.'],
    ['ransportation', 'ransport'], ['affordable apartments', 'affordable flats'], ['an empty apartment', 'an empty flat'], ['in that apartment', 'in that flat'], ['leaving for college', 'leaving for university'], ['from Denver', 'from Dublin'], ['with Denver', 'with Dublin'], ['about Denver', 'about Dublin'], ['hotel in Chicago', 'hotel in Bristol'], ['late fall', 'late autumn'], ['The more you practice', 'The more you practise'], ['to college', 'to university'], ['of college', 'of university'],
    ['Your American friend', 'Your British friend'], ['through sports', 'through sport'], ['on my couch', 'on my sofa'], ['do your laundry', 'do your washing']
  ];
  // 3. Schreibweise, gilt auch für alles, was später dazukommt
  const S = [[/\b([Cc]ol|[Ff]lav|[Hh]um|[Hh]arb|[Ll]ab|[Nn]eighb|[Ff]av|[Bb]ehavi|[Hh]on|[Rr]um|[Vv]ap|[Aa]rm|[Ss]av|[Ee]ndeav)or(?=(s|ed|ing|ite|ites|ful|able|hood|hoods|al|less|y)?\b)/g, '$1our'],
    [/\b([Cc]ent|[Tt]heat|[Ll]it|[Ff]ib|[Mm]eag|[Kk]ilomet)er(s?)\b/g, '$1re$2'], [/\b([Aa]nal|[Pp]aral)yz(e|ed|es|ing)\b/g, '$1ys$2'],
    [/\b((?:[Aa]polog|[Rr]eal|[Cc]ritic|[Oo]rgan|[Rr]eorgan|[Gg]eneral|[Ss]crutin|[Ss]ummar|[Pp]olar|[Rr]ecogn|[Ee]mphas|[Mm]inim|[Mm]axim|[Pp]riorit|[Ss]pecial|[Mm]emor|[Mm]odern|[Uu]til|[Ff]inal|[Cc]ivil|[Ss]tandard|[Cc]ustom|[Vv]isual|[Ss]ymbol|[Hh]arm)i)z(e|ed|es|er|ers|ing|ation|ations|ational|able)\b/g, '$1s$2'],
    [/\b([Cc]ance|[Tt]rave|[Mm]ode|[Ll]abe|[Ss]igna|[Ff]ue|[Cc]ounse)l(ed|ing|er|ers|or|ors)\b/g, '$1ll$2'], [/\b([Dd]ef|[Oo]ff|[Ll]ic)ense\b/g, '$1ence'], [/\b([Pp])rogram(s?)\b/g, '$1rogramme$2'], [/\b([Tt])oward\b/g, '$1owards'], [/\b([Gg])ray\b/g, '$1rey'], [/\b([Cc]atal|[Dd]ial)og\b/g, '$1ogue'], [/\b([Ff]ulfi|[Ee]nro|[Ii]nsta)ll?(ment)\b/g, '$1l$2'], [/\b([Ss]ki)llful/g, '$1lful'], [/\b([Jj])ewelry\b/g, '$1ewellery'], [/\b([Aa])luminum\b/g, '$1luminium'], [/\b([Pp])ajamas\b/g, '$1yjamas'], [/\b([Pp])ercent\b/g, '$1er cent'], [/\bmom\b/g, 'mum'], [/\bMom\b/g, 'Mum']];
  const schreib = s => S.reduce((r, [a, b]) => r.replace(a, b), s);
  const treffer = T.map(() => 0);
  const FIX = new Set(['id', 'ids', 'gram', 'links', 'stufen', 'stufe', 'art']);
  const lauf = (o, k, wo) => {
    if (typeof o === 'string') { T.forEach(([a, b, nur], i) => { if ((!nur || nur === wo) && o.includes(a)) { treffer[i]++; o = o.split(a).join(b); } }); return schreib(o); }
    if (Array.isArray(o)) return k === 'themen' && typeof o[0] === 'string' ? o : o.map(x => lauf(x, k, wo));
    if (o && typeof o === 'object') { if (o.id === 'britisch') return o; const w = o.id || wo; for (const x of Object.keys(o)) if (!FIX.has(x)) o[x] = lauf(o[x], x, w); }
    return o;
  };
  lauf(N);
  // Im britischen Englisch wären hier zwei Antworten möglich
  N.grammatik.find(g => g.id === 'subjunctive').ex = [['I recommend that she ___ earlier.', 'leave', 'to leave', 'leaving'], ['It is essential that he ___ informed.', 'be', 'to be', 'being'], ['They demanded that the manager ___.', 'apologise', 'to apologise', 'apologising'], ['We request that you ___ here.', 'not park', 'not to park', 'not parking']];

  // 4. Vorschläge des Übersetzungsdiensts
  const W = { apartment: 'flat', elevator: 'lift', sidewalk: 'pavement', truck: 'lorry', cookie: 'biscuit', vacation: 'holiday', trash: 'rubbish', garbage: 'rubbish', 'cell phone': 'mobile phone', cellphone: 'mobile phone', 'gas station': 'petrol station', 'parking lot': 'car park', 'zip code': 'postcode', highway: 'motorway', soccer: 'football', 'french fries': 'chips', faucet: 'tap', diaper: 'nappy', flashlight: 'torch', eggplant: 'aubergine', zucchini: 'courgette', sweater: 'jumper', sneakers: 'trainers', movie: 'film', downtown: 'city centre', resume: 'CV', eraser: 'rubber', stroller: 'pushchair', drugstore: 'chemist', candy: 'sweets', closet: 'wardrobe', windshield: 'windscreen' };
  window.BRITISCH = { wort: s => schreib(s.replace(/^((?:the|a|an) )?(.+)$/i, (m, a, w) => W[w.toLowerCase()] ? (a || '') + W[w.toLowerCase()] : m)), leer: () => T.filter((_, i) => !treffer[i]).map(x => x[0]) };
})();
