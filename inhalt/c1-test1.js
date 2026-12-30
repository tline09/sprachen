// C1 Advanced, Übungstest 1 (selbst geschrieben, im Format der Prüfung). Erste Antwort = richtig.
(function (N) {
const P = N.pruefungen.find(p => p.id === 'c1-advanced'), T = [];
['R1', 'R4', 'R3', 'R6', 'H3', 'H1', 'S1', 'S2', 'M2', 'M3', 'R2', 'R2', 'R4', 'R4', 'R3', 'H2', 'M3'].forEach((t, i) => { P.auf[i].teil = t; });
P.teile = {
R1: ['Teil 1: Lückentext mit Auswahl', 'Lies zuerst den ganzen Text. Oft entscheidet das Wort gleich nach der Lücke, zum Beispiel eine Präposition. Lerne Wörter darum immer mit ihrem Partner: play a part, wreak havoc.'],
R2: ['Teil 2: Open Cloze', 'Gesucht sind fast immer kleine Wörter: Präpositionen, Artikel, Pronomen, Hilfsverben, Verbinder. Genau ein Wort, keine Kurzform. Lies den Satz danach nochmals ganz.'],
R3: ['Teil 3: Wortbildung', 'Bestimm zuerst die Wortart. Dann zwei Kontrollfragen: Ist der Sinn negativ (un-, in-, dis-)? Braucht es die Mehrzahl? Dort gehen die meisten Punkte verloren.'],
R4: ['Teil 4: Umformen', 'Jede Aufgabe zählt doppelt, und halbe Lösungen geben einen Punkt. Verändere das Schlüsselwort nie. Zähl die Wörter: drei bis sechs, Kurzformen zählen als zwei.'],
R5: ['Teil 5: Langer Text', 'Lies die Frage, such die Stelle, formulier die Antwort selbst und schau erst dann auf A bis D. Falsche Antworten benutzen oft Wörter aus dem Text.'],
R6: ['Teil 6: Meinungen vergleichen', 'Notier pro Person zu jedem Thema nur Plus, Minus oder nichts. Dann siehst du sofort, wer gleich oder anders denkt.'],
R7: ['Teil 7: Absätze einsetzen', 'Achte auf Wörter, die zurückzeigen: this, that sentence, she, the answer. Setz zuerst die sicheren Absätze. Lies am Schluss alles am Stück.'],
R8: ['Teil 8: Aussagen zuordnen', 'Lies zuerst die Aussagen, dann die Texte. Unterstreich den Sinn, nicht einzelne Wörter. Dieser Teil gibt viele Punkte in wenig Zeit.'],
H1: ['Teil 1: Drei Gespräche', 'Oft hörst du alle drei Antworten. Frag dich: Was ist der Hauptgrund, was wird nur erwähnt oder verneint?'],
H2: ['Teil 2: Sätze ergänzen', 'Überleg vorher, was fehlt: Person, Material, Zahl? Schreib genau das Wort, das du hörst, und prüf die Rechtschreibung.'],
H3: ['Teil 3: Interview', 'Die Fragen folgen der Reihe nach. Es geht um Haltungen: Achte auf actually, to be honest, what I hadn\'t expected.'],
H4: ['Teil 4: Fünf Personen', 'Zwei Aufgaben gleichzeitig. Beim ersten Hören Aufgabe eins, beim zweiten Aufgabe zwei. Drei Antworten bleiben jeweils übrig.'],
S1: ['Teil 1: Essay', 'Nur zwei der drei Punkte. Sag klar, welcher wichtiger ist. Plan 5 Minuten, schreib 35, kontrollier 5. Benutz eigene Worte statt der Zitate.'],
S2: ['Teil 2: Text nach Wahl', 'Beantworte jeden Punkt der Aufgabe, sonst kostet es viel. Report und Proposal brauchen Zwischentitel, eine Review braucht deine Meinung.'],
M1: ['Teil 1: Interview', 'Nie nur ein Satz. Antwort, Grund, Beispiel. Kein auswendig gelernter Text.'],
M2: ['Teil 2: Bilder vergleichen', 'Nicht beschreiben, sondern vergleichen und vermuten: might, must have, judging by, whereas. Sprich die ganze Minute.'],
M3: ['Teil 3 und 4: Diskutieren', 'Frag nach, greif Ideen auf und bring andere ins Gespräch. Für die Note zählt das Gespräch, nicht wer recht hat.'] };
P.bereiche = [['R', 'Reading', ['R1', 'R5', 'R6', 'R7', 'R8']], ['U', 'Use of English', ['R2', 'R3', 'R4']], ['H', 'Listening', ['H1', 'H2', 'H3', 'H4']], ['S', 'Writing', ['S1', 'S2']], ['M', 'Speaking', ['M1', 'M2', 'M3']]];
// Punkte im Übungstest -> Cambridge-Skala, dazwischen geschätzt
P.skala = { R: [[0, 120], [17, 142], [23, 160], [32, 180], [43, 200], [50, 210]], U: [[0, 120], [8, 142], [11, 160], [16, 180], [23, 200], [28, 210]], H: [[0, 120], [11, 142], [13, 160], [18, 180], [26, 200], [30, 210]] };
P.links.splice(1, 0, ['Offizielle Probeprüfungen von Cambridge', 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/advanced/preparation/']);
const auf = a => { P.auf.push(a); T.push(P.auf.length - 1); };
auf({ test: 1, teil: 'R1', art: 'lesen', min: 10, t: 'Teil 1: Lückentext mit Auswahl', x: `The night train returns

For decades, sleeper trains seemed destined for the museum. Cheap flights had (1) ___ them of their passengers, and one railway company after another quietly withdrew its services. Yet in recent years, the night train has (2) ___ an unexpected comeback. New routes are being announced almost monthly, and tickets for the most popular ones are (3) ___ up within hours.

Environmental concerns certainly (4) ___ a part in this revival. A growing number of travellers feel uneasy about flying and are willing to (5) ___ with a little discomfort in exchange for a clearer conscience. But there is more to it than that. Falling asleep in one country and waking in another holds a romance that no airport can (6) ___ .

Whether the trend will last is another matter. Sleeping cars are expensive to build, and night-time track repairs regularly (7) ___ havoc with timetables. For the moment, however, demand far (8) ___ supply, which is a problem most railway companies would once have dreamed of.`, q: [
 ['Gap 1', 'robbed', 'stolen', 'removed', 'taken'], ['Gap 2', 'staged', 'done', 'played', 'acted'], ['Gap 3', 'snapped', 'picked', 'caught', 'grabbed'], ['Gap 4', 'play', 'make', 'hold', 'have'],
 ['Gap 5', 'put up', 'come up', 'stand up', 'keep up'], ['Gap 6', 'match', 'fit', 'suit', 'agree'], ['Gap 7', 'wreak', 'bring', 'make', 'raise'], ['Gap 8', 'exceeds', 'overtakes', 'overdoes', 'surpluses']] });
auf({ test: 1, teil: 'R2', art: 'luecken', min: 10, t: 'Teil 2: Open Cloze', x: 'Ein Wort pro Lücke. Der Text heisst «Why we collect things».', q: [
 ['Most of us have collected something at ___ point in our lives.', ['some', 'one']],
 ['It might be stamps, shells or concert tickets, none of ___ has any practical use.', ['which']],
 ['So why do we go ___ such trouble?', ['to']],
 ['Psychologists suggest that collecting gives us a sense of control, ___ matter how chaotic the rest of life may be.', ['no']],
 ['Others argue that it has more to do ___ memory than with order.', ['with']],
 ['Each object stands ___ a moment we would otherwise forget.', ['for']],
 ['There is, of course, a fine line between a passion ___ an obsession.', ['and']],
 ['Few collectors, though, would admit to ___ crossed it.', ['having']]] });
auf({ test: 1, teil: 'R3', art: 'luecken', min: 8, t: 'Teil 3: Wortbildung', x: 'Bilde aus dem Wort in Grossbuchstaben die passende Form. Der Text heisst «The power of boredom».', q: [
 ['Boredom has a bad ___ . (REPUTE)', ['reputation']],
 ['We treat it as something ___ , to be avoided at all costs. (PLEASE)', ['unpleasant', 'displeasing']],
 ['Recent research, however, points to some ___ benefits. (EXPECT)', ['unexpected']],
 ['In one experiment, participants who had completed a dull task came up with more ___ ideas afterwards. (IMAGINE)', ['imaginative']],
 ['The ___ is that a bored mind starts to wander. (EXPLAIN)', ['explanation']],
 ['It looks for stimulation and makes ___ connections. (USUAL)', ['unusual']],
 ['Constant entertainment, by contrast, may actually ___ our ability to think for ourselves. (WEAK)', ['weaken']],
 ['Parents need not feel guilty, therefore, if their children are ___ bored. (OCCASION)', ['occasionally']]] });
auf({ test: 1, teil: 'R4', art: 'luecken', min: 12, punkte: 2, t: 'Teil 4: Umformen mit Schlüsselwort', x: 'Ergänze den zweiten Satz so, dass er dasselbe bedeutet. Nimm das Wort in Grossbuchstaben unverändert und schreib drei bis sechs Wörter.', q: [
 ['It was only when I arrived that I realised my mistake. (UNTIL) → It was ___ that I realised my mistake.', ['not until I arrived', 'not until I had arrived']],
 ['"I\'m sorry I didn\'t call you," Tom said to Mia. (APOLOGISED) → Tom ___ her.', ['apologised to Mia for not calling']],
 ['The concert was cancelled because the singer was ill. (OWING) → The concert was cancelled ___ illness.', ['owing to the singer\'s']],
 ['You should consider the cost before you decide. (ACCOUNT) → You should ___ before you decide.', ['take the cost into account', 'take account of the cost', 'take into account the cost']],
 ['I don\'t think this phone is as good as my old one. (COMPARE) → In my opinion, this phone does ___ my old one.', ['not compare favourably with', 'not compare favourably to', 'not compare well with', 'not compare well to', 'not compare to', 'not compare with']],
 ['Nobody has ever spoken to me like that before. (FIRST) → This is ___ spoken to me like that.', ['the first time anybody has ever', 'the first time anyone has ever', 'the first time anybody has', 'the first time anyone has']]] });
auf({ test: 1, teil: 'R5', art: 'lesen', punkte: 2, min: 15, t: 'Teil 5: Langer Text', x: `The repair café

On the first Saturday of every month, the community hall in our village smells of coffee, dust and hot metal. By ten o'clock there is already a queue: a man with a silent radio, two sisters carrying a lamp between them like an injured animal, and a teenager who will not say what is in his bag. They have all come to the repair café, where volunteers mend whatever people bring, free of charge. I had come to write a cheerful little article about it. I had allowed myself an hour.

The first thing I learned was that the word "free" makes people nervous. Several visitors tried to press money on Harriet, the retired engineer who runs the event, and looked almost offended when she waved it away. "They think there must be a catch," she told me, without looking up from the insides of a toaster. "We've forgotten that you can simply help someone. So I tell them the price is that they have to sit here and watch." This is not a joke. Nobody at the café is allowed to drop off an object and collect it later. You stay, you hold the torch, and if Harriet has her way, you end up doing half the job yourself.

It would be easy to see all this as nostalgia, a pleasant game for people who miss the days when things were built to last. I confess that this was the article I had already half written in my head. But Harriet is not sentimental about the past. The toasters of her childhood, she pointed out, gave you electric shocks. What annoys her is not that modern things break but that they have been designed to keep us out: cases glued shut, screws that fit no known screwdriver, a sticker threatening the loss of the guarantee. "It's a way of telling you that you're a customer and not an owner," she said, and the toaster gave a small click, as if in agreement.

Not everything can be saved, of course. I watched a young volunteer explain to an elderly man that his radio was beyond repair. I expected disappointment. Instead, the two of them spent the next forty minutes taking it to pieces anyway, laying the parts out on a tea towel in order of size. When the man finally left, with nothing but a small bag of screws, he shook the volunteer's hand for a long time. I asked him whether he wasn't sorry. "I've listened to that thing for thirty years," he said. "Now I've met it."

According to Harriet's records, around two thirds of the objects leave the hall in working order. The council is fond of quoting this figure, together with an impressive number of kilograms of waste avoided. Harriet supplies the numbers because they help to pay for the coffee, but I had the impression that they bore her. What she really counts, she admitted when pressed, is how many people come back without anything broken. There were eleven of them that morning. Some had become volunteers. Others just sat near the window with a cup of coffee, offering advice that nobody had asked for.

I should mention that I had brought something myself: a pair of headphones that had been dead for a year. I had meant to use them as a way of starting conversations. By the time I remembered them, it was past one o'clock, the hall was emptying, and I had been holding a torch for a stranger for most of an hour. Harriet turned the headphones over in her hands, found a tiny break in the cable and passed me the soldering iron. My repair is not a beautiful one. There is a lump in the cable the size of a pea, and they crackle slightly when it rains. I have been offered better ones since. I find that I am in no hurry to replace them.`, q: [
 ['What do we learn about the writer in the first paragraph?', 'She expected the visit to be brief and straightforward.', 'She had been to the café several times before.', 'She was critical of the idea behind the café.', 'She was embarrassed by the object she had brought.'],
 ['Harriet makes visitors stay while their things are being repaired because she wants', 'them to be involved in the process.', 'to be sure that they will pay in the end.', 'to prevent objects from being left behind.', 'them to appreciate how difficult her work is.'],
 ['What does the writer admit in the third paragraph?', 'She had arrived with a fixed idea of what she would find.', 'She shares Harriet\'s dislike of old household appliances.', 'She had misunderstood what Harriet said about guarantees.', 'She misses the time when products lasted longer.'],
 ['What does Harriet object to about modern products?', 'They are made in a way that discourages people from opening them.', 'They break more quickly than products used to.', 'They are more dangerous than older ones.', 'They are too expensive to be worth repairing.'],
 ['The story of the man with the radio is included to show that', 'a repair can be worthwhile even when it fails.', 'young volunteers sometimes give up too early.', 'older people are attached to outdated technology.', 'the café is not honest about its success rate.'],
 ['By saying she is "in no hurry to replace" the headphones, the writer suggests that', 'her attitude to them has changed because she mended them.', 'she cannot afford the ones she has been offered.', 'the sound is better than it was before.', 'she intends to have them repaired properly.']] });
auf({ test: 1, teil: 'R6', art: 'lesen', punkte: 2, min: 10, fest: 1, t: 'Teil 6: Vier Meinungen vergleichen', x: `Should museums be free? Four experts give their views.

A
Abolishing entrance fees is often presented as the obvious way to bring new audiences into museums. The evidence is less encouraging. Where charges have been dropped, visitor numbers do rise, but mostly because the same people come more often. Those who never went before still stay away, since what keeps them out is the feeling that the place is not meant for them. Meanwhile, the money has to come from somewhere, and in my experience it is the education department that suffers first. I would rather see a modest fee and a generous programme for schools.

B
A museum holds objects that belong to all of us, and charging people to see their own property has always struck me as absurd. Yes, it costs money, but so do parks and libraries, and nobody suggests putting a ticket office at the gate of a park. The effect on visitors is striking, too: in the city where I work, families who had never set foot in the building began to drop in on rainy afternoons. Fears that education would suffer have proved unfounded. If anything, a full museum finds it easier to win support for its work with schools.

C
I have some sympathy with those who regard free entry as a matter of principle, for the collections are, after all, public property. My doubts are practical ones. Museums that depend entirely on the state are at the mercy of the next election, and I have seen excellent school projects disappear overnight when a budget was cut. Nor have I seen any proof that free entry changes who comes. The crowds are bigger, certainly, but they look remarkably like the crowds of ten years ago.

D
People value what they pay for. That may sound harsh, but visitors with a ticket stay longer, read more and complain less. I am not convinced by the argument that a collection belongs to the public and must therefore be free: so does the railway. What I will concede is that charges do put some people off. When we introduced a free day once a month, we met neighbours who had walked past our door for twenty years. That day is now paid for by everyone else's tickets, and so, incidentally, are our school visits.`, q: [
 ['Which expert shares B\'s opinion on whether free entry attracts new kinds of visitors?', 'D', 'A', 'C'],
 ['Which expert takes a different view from the others on how free entry affects a museum\'s educational work?', 'B', 'A', 'C', 'D'],
 ['Which expert agrees with B that museum collections are the property of the public and that this supports free entry?', 'C', 'A', 'D'],
 ['Which expert has the same view as C on who benefits when charges are dropped?', 'A', 'B', 'D']] });
auf({ test: 1, teil: 'R7', art: 'lesen', punkte: 2, min: 15, fest: 1, t: 'Teil 7: Absätze einsetzen', x: `Learning to swim at forty

There are two kinds of people at the edge of a swimming pool: those who jump in and those who pretend to adjust their goggles. For the first thirty-nine years of my life, I belonged to a third kind, the kind that stays at home.

(1) ______

Friends reacted to this information as if I had confessed to a crime. How could anyone grow up beside a lake and not be able to swim? The answer was simple. At the age of six, I had fallen off a jetty, and although I was pulled out within seconds, those seconds had never quite ended.

(2) ______

What finally changed my mind was my daughter. One summer she asked me to come into the water with her, and I heard myself say that I had a headache. She was five, and she believed me. It was the fourth headache of that holiday.

(3) ______

The instructor, a calm woman called Ines, did not ask us to swim. She did not even ask us to get wet above the waist. For the whole of the first lesson, we stood in the shallow end and breathed out.

(4) ______

I thought about that sentence all week. It had never occurred to me that my problem might be one of holding on rather than of sinking. In the second lesson I put my face in the water, and in the fourth I floated on my back for the length of time it takes to say one's own telephone number.

(5) ______

Progress after that was neither fast nor steady. There were evenings when I drove home triumphant and others when I sat in the car park and could not make myself go in. Ines treated both in exactly the same way, which irritated me at first and later turned out to be the most useful thing she taught me.

(6) ______

She did not cheer. She looked at me for a moment, treading water as if it were nothing, and then asked whether my headache had gone.

Die Absätze (einer bleibt übrig):

A  "Most people think they're afraid of the water," she told us, while eight adults blew bubbles like toddlers. "In fact they're afraid of letting go of the air."

B  I had long since stopped mentioning it. When colleagues planned a day at the beach, I offered to look after the bags, and I had become so good at this that some of them believed I simply loved bags.

C  It was not swimming, but it was the first time since the jetty that water had held me up instead of closing over me. I got out, sat on the bench and, to my own surprise, cried.

D  That evening I looked up courses for beginners. The website showed laughing pensioners with foam noodles, and I very nearly closed it again. Instead I signed up before I could think of a fifth.

E  The following June we were back at the same lake. My daughter was already in the water when I walked to the end of the jetty, adjusted my goggles for rather a long time, and jumped.

F  It was not that I disliked water. I drank it, I washed in it, and I admired it from a safe distance. I just could not swim.

G  Swimming pools, it must be said, have improved a great deal since my childhood. The water is warmer, the changing rooms are cleaner, and there is usually somewhere to buy a decent coffee.`, q: [
 ['Lücke 1', 'F', 'A', 'B', 'C', 'D', 'E', 'G'], ['Lücke 2', 'B', 'A', 'C', 'D', 'E', 'F', 'G'], ['Lücke 3', 'D', 'A', 'B', 'C', 'E', 'F', 'G'],
 ['Lücke 4', 'A', 'B', 'C', 'D', 'E', 'F', 'G'], ['Lücke 5', 'C', 'A', 'B', 'D', 'E', 'F', 'G'], ['Lücke 6', 'E', 'A', 'B', 'C', 'D', 'F', 'G']] });
auf({ test: 1, teil: 'R8', art: 'lesen', min: 15, fest: 1, t: 'Teil 8: Aussagen zuordnen', x: `A change of direction: four people who left their careers

A  Marta, former lawyer, now a baker
People imagine a dramatic moment, but there wasn't one. I had been baking bread at weekends for years, and at some point I noticed that I spent Monday mornings thinking about Saturday. My parents were horrified and still introduce me as "our daughter, the lawyer". Financially it was a shock, I won't pretend otherwise: I earn less than half of what I did. What nobody had warned me about was how physical the work is. In the first winter I fell asleep at dinner more than once. On the other hand, I no longer take my work home, unless you count the bread.

B  Daniel, former teacher, now a train driver
I loved my pupils. It was everything around them that wore me down: the forms, the meetings, the emails from parents at eleven at night. I took what was meant to be a year off, saw an advertisement at a station and applied, half as a joke. The training was far tougher than I'd expected, and I came close to giving up twice. Now I sit alone at the front of a train at sunrise and I'm perfectly happy. Curiously, I still teach, because I've been asked to look after the new trainees. I suppose you can't escape your own nature.

C  Aisha, former nurse, now a software developer
I was good at my job, which made it harder to leave. For months I told no one that I was taking evening classes in programming, because I didn't want to be talked out of it. When I finally announced it, my colleagues were wonderful and even organised a party. I had worried that I'd be behind the younger people in my team, but it turns out that staying calm when everything goes wrong is a rare skill in an office. I do miss the feeling of having been truly useful to someone by the end of the day. That's why I still do one shift a month.

D  Tom, former banker, now a gardener
I didn't choose to leave; the bank closed our department. At the time I thought my life was over, and I spent weeks sending out applications for jobs I didn't even want. Then a neighbour asked me to cut her hedge. Looking back, losing that job was the best thing that could have happened to me, though I'd have thrown something at anyone who had said so then. I planned the new business as carefully as any investment, with a budget for two bad summers. We had three. It works now, but I'd advise anyone against doing this without savings.`, q: [
 ['Which person kept their plans secret at first?', 'C', 'A', 'B', 'D'], ['Which person says the change was forced on them?', 'D', 'A', 'B', 'C'], ['Which person has relatives who have difficulty accepting the change?', 'A', 'B', 'C', 'D'],
 ['Which person nearly failed to complete their training?', 'B', 'A', 'C', 'D'], ['Which person has found that experience from the old job is an advantage in the new one?', 'C', 'A', 'B', 'D'], ['Which person was not prepared for how tiring the new work would be?', 'A', 'B', 'C', 'D'],
 ['Which person recommends having money put aside?', 'D', 'A', 'B', 'C'], ['Which person did not take their application entirely seriously?', 'B', 'A', 'C', 'D'], ['Which person continues to work in the old profession from time to time?', 'C', 'A', 'B', 'D'],
 ['Which person now sees a painful event as a piece of luck?', 'D', 'A', 'B', 'C']] });

auf({ test: 1, teil: 'H1', art: 'hoeren', min: 0, t: 'Hören Teil 1: Drei kurze Gespräche', x: `Extract one.
W: So, are you going to take the flat?
M: I don't know. The rooms are lovely, and the rent's reasonable, considering the area.
W: But?
M: It's on the fourth floor, and there's no lift. That doesn't bother me now, but I keep picturing myself with shopping bags in August.
W: You could see it as free exercise. Honestly, if I were you, I'd be more concerned about the neighbours. Didn't you say there's a drum teacher downstairs?
M: He's only there on Tuesdays. And I'm out on Tuesdays. No, I think I'm just nervous about signing something for three years.
Extract two.
M2: I've just read your review of the new play. You were rather kind, weren't you?
W2: Was I? I said the second half was too long.
M2: You did, but you hardly mentioned the acting, which was dreadful.
W2: That's precisely why I hardly mentioned it. They're students. I don't see the point of crushing someone who's just starting out.
M2: But your readers are paying thirty pounds a ticket. Don't you owe them the truth?
W2: I owe them a fair picture, and I gave them enough to read between the lines. Anyway, the stage design really was extraordinary. People should go and see it for that alone.
Extract three.
W: How's the running going?
M: I've stopped, actually. Well, I've stopped measuring it. I used to wear a watch that told me my speed, my heart rate, even how well I'd slept.
W: I thought you loved all that.
M: I did, until I realised I'd come home from a beautiful run by the river and feel disappointed because of a number. So now I leave the watch in a drawer.
W: And are you slower?
M: I've no idea. That's the whole point. But I'm going out more often than before, which I hadn't expected.`, q: [
 ['Extract 1: What is the man\'s main reason for hesitating?', 'the length of the contract', 'the lack of a lift', 'the noise from a neighbour'], ['Extract 1: What does the woman do?', 'She suggests a different reason for concern.', 'She advises him to look for another flat.', 'She offers to help him move.'],
 ['Extract 2: Why did the woman write little about the acting?', 'She did not want to discourage young performers.', 'She had not paid enough attention to it.', 'She thought it was less important than the length.'], ['Extract 2: What do the two speakers disagree about?', 'how direct a review should be', 'whether the stage design was good', 'whether the tickets were too expensive'],
 ['Extract 3: Why did the man stop using his watch?', 'It spoiled his enjoyment.', 'It had become unreliable.', 'He wanted to run faster.'], ['Extract 3: What has surprised him?', 'He runs more frequently now.', 'He sleeps better than before.', 'He has become slower.']] });
auf({ test: 1, teil: 'H2', art: 'luecken', hoer: 1, t: 'Hören Teil 2: Sätze ergänzen', x: `M: Good afternoon. My name is Owen Pryce, and I've been asked to talk about my work as a lighthouse volunteer.
M: People often assume that I must come from a family of sailors. In fact, my father was a dentist, and I trained as an accountant. I first visited the lighthouse on a school trip with my own children, and I was struck by how neglected it looked.
M: The building dates from 1861. It was built after a storm in which a ship carrying oranges went down just off the coast. For weeks afterwards, apparently, the whole beach was orange.
M: The light has been automatic since the nineteen eighties, so nobody lives there any longer. That's where the volunteers come in. There are fourteen of us at the moment, and we take it in turns to look after the place.
M: The job I enjoy most is polishing the lens. It's taller than I am, and it takes two people a full morning. You're not allowed to use any chemicals, only water and a little vinegar.
M: The greatest threat to the building isn't the wind, as you might think, but salt. It gets into the walls and slowly eats them from the inside.
M: Visitors always ask about ghosts. I've never met one, but I have been trapped in there overnight, thanks to fog. I had half a sandwich and a book about tax law.
M: We've just received some money, which we're going to spend on a new staircase. The old one has a hundred and thirty-two steps, and at least ten of them move.
M: If you'd like to see it for yourself, we're open on Sundays from April onwards. Do bring a warm jacket, even in July. And if you'd like to join us, there's no need to be an expert. All we ask for is patience.`, q: [
 ['Owen originally trained as an ___ .', ['accountant']], ['The lighthouse was built after a ship transporting ___ sank.', ['oranges']], ['At present there are ___ volunteers.', ['fourteen', '14']], ['Owen\'s favourite task is cleaning the ___ .', ['lens']],
 ['The building is damaged most of all by ___ .', ['salt']], ['Owen once had to spend a night in the lighthouse because of ___ .', ['fog', 'the fog']], ['The volunteers plan to pay for a new ___ .', ['staircase']], ['New volunteers need to have ___ .', ['patience']]] });
auf({ test: 1, teil: 'H3', art: 'hoeren', t: 'Hören Teil 3: Interview', x: `M: My guest today is the author and translator Nora Whitfield, whose book about silence has become a surprise bestseller. Nora, how does one write three hundred pages about nothing?
W: With great difficulty. My publisher expected a sort of guide, ten steps to a quieter life. What I handed in was a book about how noisy my own head is. To their credit, they published it anyway.
M: You spent a month in a cabin without a telephone. Was that where the idea came from?
W: That's what everybody assumes, because it makes a good story. The truth is, I'd already written half the book by then. I went to the cabin because I thought I ought to. And I was miserable. I counted the days like a prisoner.
M: Really? The chapter about the cabin reads quite differently.
W: Does it? I tried to be honest. I think readers skip the part where I burst into tears over a tin of beans, because they'd like it to have been wonderful.
M: So was it a mistake?
W: No, because it cured me of an illusion. I'd always believed that if only the world would shut up, I'd finally have deep thoughts. It turned out that I mostly thought about beans. What I need isn't silence, it's short pauses. Ten minutes on a bench does more for me than a month in the woods.
M: You're rather critical of what you call the silence industry.
W: Well, when a hotel charges four hundred pounds a night for not talking to you, I start to wonder. I don't blame the guests. They're exhausted. But we've turned something that used to be free into a luxury, and we hardly noticed.
M: You also work as a translator. Has the book changed how you do that?
W: It has, in a very practical way. I used to have music on all the time. Now I read every page aloud, and then I sit still for a moment before I correct it. I hear mistakes I'd never have seen. I'm slower, and my editor sighs, but she's stopped sending things back.
M: And what are you working on now?
W: I've been asked for a second book about silence, and I've said no. I've said what I had to say. I'm translating a very loud crime novel, and I'm having the time of my life.`, q: [
 ['What does Nora say about her publisher?', 'They accepted a book that was not what they had asked for.', 'They insisted on changing the book into a guide.', 'They regretted having published the book.', 'They suggested the topic of silence to her.'],
 ['What does Nora say about her stay in the cabin?', 'She had begun the book before she went there.', 'It gave her the idea for the book.', 'She enjoyed it more than she had expected.', 'She left earlier than she had planned.'],
 ['According to Nora, why do readers misunderstand the chapter about the cabin?', 'They want it to have been a positive experience.', 'She did not describe her feelings honestly.', 'They have never spent time alone.', 'It was changed by the publisher.'],
 ['What did Nora learn in the cabin?', 'Brief moments of quiet suit her better.', 'Silence helps her to think deeply.', 'She is unable to live without a telephone.', 'She needs a full month to relax.'],
 ['What is Nora\'s attitude to the "silence industry"?', 'She is concerned that quiet has become something people pay for.', 'She thinks the guests are foolish.', 'She believes the prices are justified.', 'She would like to work for it herself.'],
 ['How has the book affected her work as a translator?', 'She now finds errors by listening to her texts.', 'She now works faster than before.', 'She has started listening to music.', 'She no longer needs an editor.']] });
auf({ test: 1, teil: 'H4', art: 'hoeren', fest: 1, t: 'Hören Teil 4: Fünf Personen', x: `Speaker 1.
W: I'd put it off for years, and then my sister signed us both up without asking me. It was a pottery course, on Thursday evenings. I was dreadful. I still am. But for two hours a week nobody can reach me, because my hands are covered in clay and I can't touch my phone. I come home feeling as though somebody had opened a window in my head.
Speaker 2.
M: I'd just moved to Leeds for work, and I didn't know a soul. So I joined a choir, although I'd never sung in my life. The singing was almost beside the point. What I hadn't bargained for was that the conductor would ask me to do a solo at Christmas. I said yes before I could think, and I haven't been afraid of speaking at meetings since.
Speaker 3.
W2: My doctor had been on at me about my back, and she said, either you start moving, or we'll be seeing a lot of each other. So I went to a dance class. My back's no better, to be honest. But my dance partner is a retired judge, and he's become one of my dearest friends. We have lunch every Wednesday.
Speaker 4.
M2: It was the documentary that did it. I saw this film about a man who builds violins, and the next day I ordered the tools. My wife thought I'd lost my mind. I've finished one violin in four years, and it sounds like a cat in a box. But I've learned how to do something slowly, and that's changed the way I bring up my children.
Speaker 5.
W: When my youngest left home, the house was suddenly far too quiet. I needed something to fill the evenings, so I took up Italian. I thought I might order a coffee in Rome one day. Instead, the school asked me to help out in the office, and one thing led to another. I'm now running the place. At fifty-eight, I've got my first proper job in twenty years.`, q: [
 ['Speaker 1: Why did they start?', 'a relative arranged it', 'advice from a doctor', 'a film', 'a change in the family', 'a move to a new place', 'a present from colleagues', 'a bet with a friend', 'an advertisement'],
 ['Speaker 2: Why did they start?', 'a move to a new place', 'a relative arranged it', 'advice from a doctor', 'a film', 'a change in the family', 'a present from colleagues', 'a bet with a friend', 'an advertisement'],
 ['Speaker 3: Why did they start?', 'advice from a doctor', 'a relative arranged it', 'a film', 'a change in the family', 'a move to a new place', 'a present from colleagues', 'a bet with a friend', 'an advertisement'],
 ['Speaker 4: Why did they start?', 'a film', 'a relative arranged it', 'advice from a doctor', 'a change in the family', 'a move to a new place', 'a present from colleagues', 'a bet with a friend', 'an advertisement'],
 ['Speaker 5: Why did they start?', 'a change in the family', 'a relative arranged it', 'advice from a doctor', 'a film', 'a move to a new place', 'a present from colleagues', 'a bet with a friend', 'an advertisement'],
 ['Speaker 1: What did they gain?', 'a break from being available', 'a new career', 'more confidence', 'a close friendship', 'more patience', 'better health', 'a source of extra money', 'a prize'],
 ['Speaker 2: What did they gain?', 'more confidence', 'a new career', 'a close friendship', 'more patience', 'a break from being available', 'better health', 'a source of extra money', 'a prize'],
 ['Speaker 3: What did they gain?', 'a close friendship', 'a new career', 'more confidence', 'more patience', 'a break from being available', 'better health', 'a source of extra money', 'a prize'],
 ['Speaker 4: What did they gain?', 'more patience', 'a new career', 'more confidence', 'a close friendship', 'a break from being available', 'better health', 'a source of extra money', 'a prize'],
 ['Speaker 5: What did they gain?', 'a new career', 'more confidence', 'a close friendship', 'more patience', 'a break from being available', 'better health', 'a source of extra money', 'a prize']] });

auf({ test: 1, teil: 'S1', art: 'schreiben', min: 45, w: [220, 260], t: 'Schreiben Teil 1: Essay', p: 'Your class has watched a documentary about how schools can prepare young people for adult life. You have made these notes:\n\nWays to prepare young people for adult life\n• practical skills\n• work experience\n• managing money\n\nSome opinions expressed in the discussion:\n«Nobody ever taught me how to cook a proper meal.»\n«One week in a real company taught me more than a year at school.»\n«Young people get into debt because nobody explains money to them.»\n\nWrite an essay discussing two of the ways in your notes. Explain which way is more important, giving reasons in support of your answer. You may use the opinions, but use your own words as far as possible.', check: ['Genau zwei Punkte behandelt', 'Klar gesagt, was wichtiger ist, und warum', 'Eigene Worte statt der Zitate', 'Vier Abschnitte: Einleitung, Punkt 1, Punkt 2, Schluss', 'Formell, keine Kurzformen', '220 bis 260 Wörter'], m: 'It is sometimes said that schools prepare pupils for examinations rather than for life. Among the measures that could change this, work experience and lessons in managing money seem to me the most promising.\n\nSpending time in a real workplace has several advantages. Not only do young people discover what employers actually expect of them, but they also learn to deal with colleagues of all ages, something no classroom can offer. Even a disappointing placement is useful, since it may prevent someone from choosing the wrong career. The weakness of such schemes is that they are usually short, and a great deal depends on whether the company takes them seriously.\n\nFinancial education, by contrast, concerns every single pupil, whatever they do later. As soon as they leave home, young adults have to sign contracts, compare insurance policies and resist tempting offers of credit. Those who have never been taught how interest works can find themselves in serious difficulty within months, and such debts often take years to repay. A few well-planned lessons could spare many of them this experience.\n\nWhile both approaches deserve a place in the timetable, I am convinced that learning to manage money is the more important of the two. A poor choice of career can be corrected, and most people gain experience of work sooner or later in any case. The consequences of financial ignorance, however, tend to be both immediate and lasting. For this reason, schools should give the subject the attention it has been denied for so long.' });
auf({ test: 1, teil: 'S2', art: 'schreiben', min: 45, w: [220, 260], t: 'Schreiben Teil 2: Bericht (Report)', p: 'You have just finished a three-month trial of a mentoring programme at the company where you work. Experienced employees supported new ones. The management has asked you to write a report. Describe how the programme was organised, evaluate how successful it was and make recommendations for the future.', check: ['Titel und Zwischentitel', 'Alle drei Punkte: Ablauf, Bewertung, Empfehlungen', 'Sachlicher Stil, wenig «I»', 'Konkrete, erfundene Zahlen sind erlaubt', 'Empfehlungen mit should, would oder recommend', '220 bis 260 Wörter'], m: 'Report on the mentoring programme\n\nIntroduction\nThe aim of this report is to describe the mentoring programme that ran from January to March, to assess its results and to suggest how it could be improved. It is based on a survey of all participants.\n\nOrganisation\nTwelve new employees were each paired with a colleague who had been with the company for at least five years. The pairs met once a week for an hour, during working time. Participants were free to decide what they talked about, although a short list of topics was provided.\n\nResults\nOverall, the programme was a clear success. Eleven of the twelve newcomers stated that they had settled in more quickly than in previous jobs. The mentors, too, reported unexpected benefits, as several of them had been introduced to new software by their younger partners.\n\nThere were, however, two difficulties. Firstly, some departments were so busy that meetings had to be cancelled at short notice. Secondly, one pair turned out to have very little in common, and no procedure existed for changing partners.\n\nRecommendations\nIn view of these findings, I would recommend that the programme be continued, with the following changes:\n• Meetings should be entered in the shared calendar so that they are protected.\n• After four weeks, all participants should be given the opportunity to change partners.\n• Mentors should receive a short training session before the programme begins.\n\nWere these suggestions to be adopted, the programme could be extended to the entire company by the autumn.' });
auf({ test: 1, teil: 'S2', art: 'schreiben', min: 45, w: [220, 260], t: 'Schreiben Teil 2: Brief oder E-Mail', p: 'You see this announcement in an international magazine:\n\n«We are looking for readers\' letters about a teacher who influenced them. Who was this person? What did you learn from them that was not on the timetable? What do you think makes a teacher unforgettable?»\n\nWrite your letter to the editor.', check: ['Passende Anrede und Schluss', 'Alle drei Fragen beantwortet', 'Eine konkrete Szene erzählt', 'Halbformell und lebendig', 'Vergangenheitsformen gemischt (had done, used to, would)', '220 bis 260 Wörter'], m: 'Dear Editor,\n\nYour announcement made me think at once of Mrs Baumann, who taught me history when I was fourteen. She was small, always slightly out of breath, and the only person I have ever known who could silence a room by lowering her voice.\n\nOfficially, we were studying the industrial revolution. What I remember, though, is a grey Tuesday in November when she came in without any books and asked who had cleaned the classroom that morning. Nobody knew. She sent us off to find out. By the end of the week, we had interviewed the caretaker, two cleaners and the woman who ran the kitchen, and we had written their stories down. History, she told us, was not only about people with statues.\n\nThat lesson has stayed with me far longer than any date. To this day, I make a point of learning the names of the people who empty the bins at my office, and I have rarely met anyone who did not have something interesting to tell.\n\nAs for what makes a teacher unforgettable, I doubt that it is knowledge, or even patience. I believe it is the sense that they take you seriously, sometimes before you deserve it. Mrs Baumann used to say "Go on" when we had given a wrong answer, as if the right one were just around the corner. More often than not, it was.\n\nI never thanked her properly. Perhaps this letter will do.\n\nYours faithfully,\nAnja' });
auf({ test: 1, teil: 'M1', art: 'sprechen', vor: 0, min: 2, t: 'Sprechen Teil 1: Fragen zur Person', p: 'Antworte laut, pro Frage zwei bis drei Sätze:\n1. What do you enjoy most about the place where you live?\n2. How important is it for you to have a routine?\n3. What would you do if you had a year off?\n4. Do you prefer to plan your holidays or to be spontaneous?\n5. What is something you have changed your mind about?', m: 'What I like most is the river. In summer, half the town goes swimming after work, and you end up talking to people you\'d never meet otherwise.\n\nMore important than I\'d like to admit, to be honest. If I don\'t have half an hour to myself in the morning, the rest of the day tends to go downhill.\n\nI\'d probably spend a few months abroad, ideally somewhere I don\'t speak the language. And I\'d finally learn to play the piano properly, although I\'ve been saying that for years.\n\nA bit of both. I book the first two nights, and after that I like to see where I end up.\n\nWorking from home. I used to think I\'d hate it, but as it turns out, I get far more done, provided that I stay out of the kitchen.' });
auf({ test: 1, teil: 'M2', art: 'sprechen', vor: 0, min: 1, t: 'Sprechen Teil 2: Bilder vergleichen', p: 'Bild A: a young doctor explaining something to an elderly patient.\nBild B: a father helping his daughter with a bicycle.\nBild C: a guide speaking to tourists in front of a ruin.\n\nCompare two of the pictures and say why it might be important for these people to explain things clearly, and how the listeners might be feeling. Sprich eine ganze Minute ohne Pause.', m: 'Right, I\'d like to compare the picture of the doctor with the one of the father. What they have in common is that somebody who knows more is trying to help somebody who knows less, but the stakes are very different. In the first picture, the elderly man may have just been given a diagnosis. If the doctor uses too many technical terms, he could go home more worried than before, or even take the wrong medicine. Judging by the way he\'s leaning forward, he\'s doing his best to follow, and I imagine he feels rather vulnerable. The girl, on the other hand, looks impatient more than anything else. She probably just wants to ride off, whereas her father seems determined to show her how the brakes work, and for good reason. If she doesn\'t listen, she might well fall off. So in both cases clarity matters, but only the patient seems to be aware of it.' });
auf({ test: 1, teil: 'M3', art: 'sprechen', vor: 0, min: 3, t: 'Sprechen Teil 3 und 4: Gemeinsam entscheiden, diskutieren', p: 'Teil 3: Here are some things that can help people to feel at home in a new city: learning the language, joining a club, exploring on foot, keeping in touch with old friends, getting to know the neighbours. Talk about how each one might help. Then decide which two are the most effective.\n\nTeil 4: \n1. Do you think it is harder to make friends as an adult?\n2. Some people say that cities are becoming more and more alike. What do you think?\n3. Should newcomers adapt to a place, or should the place adapt to them?', m: 'Shall we start with the language? It seems to me that without it, everything else becomes harder. Would you agree? ... That\'s true, you can join a sports club without saying much. Still, I think there comes a point where you\'re left out of the jokes. ... What about keeping in touch with old friends? It could go either way, couldn\'t it? It\'s a comfort, but it might also stop you from going out. ... I hadn\'t looked at it like that. ... So, are we saying the language and a club? ... I\'m happy with that, as one leads to the other.\n\nI\'d say it is, mainly because adults have less time and are more cautious. As a child, you sat next to someone, and that was it.\n\nTo a certain extent, yes. The high streets look identical, but the way people behave on a bus still tells you exactly where you are.\n\nIdeally, a bit of both. I don\'t think it\'s unreasonable to expect newcomers to learn the language. By the same token, a town that never changes will sooner or later be a museum.' });
(P.tests = P.tests || []).push({ t: 'Übungstest 1', auf: T });
})(window.INHALT.en);
