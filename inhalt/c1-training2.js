// Zweites Trainingspaket: Umformen, Wortschatz und Lesen auf Zeit. Erste Antwort = richtig, warum: eine Erklärung pro Frage.
(function (N) {
const P = N.pruefungen.find(p => p.id === 'c1-advanced'), auf = a => P.auf.push(a);
const HINT = 'Schreib drei bis sechs Wörter und verändere das Schlüsselwort nicht.';

// ---------- Umformen ----------
auf({ teil: 'R4', art: 'luecken', punkte: 2, min: 12, t: 'Umformen: vom Verb zum Nomen', x: HINT, q: [
 ['They decided very quickly to sell the house. (DECISION) → They made ___ sell the house.', ['a very quick decision to', 'a quick decision to']], ['Nobody explained why the flight was late. (EXPLANATION) → Nobody gave ___ the late flight.', ['an explanation for', 'any explanation for', 'us an explanation for', 'us any explanation for']],
 ['The number of visitors has risen sharply. (RISE) → There has ___ the number of visitors.', ['been a sharp rise in']], ['He didn\'t react when I told him the news. (REACTION) → There ___ him when I told him the news.', ['was no reaction from', 'was not any reaction from', 'wasn\'t any reaction from']],
 ['We should complain to the manager. (COMPLAINT) → We should ___ the manager.', ['make a complaint to', 'lodge a complaint with', 'file a complaint with']], ['She is naturally good at describing people. (GIFT) → She has ___ people.', ['a gift for describing', 'a natural gift for describing']],
 ['It is very likely that prices will fall. (LIKELIHOOD) → There is ___ falling.', ['a strong likelihood of prices', 'every likelihood of prices', 'a high likelihood of prices', 'a great likelihood of prices']], ['He had no idea that he was being filmed. (UNAWARE) → He ___ that he was being filmed.', ['was completely unaware', 'was totally unaware', 'was entirely unaware', 'was quite unaware', 'was unaware of the fact']]],
 warum: ['decide quickly → make a quick decision. Das Adverb wird zum Adjektiv.', 'explain → give an explanation for.', 'rise sharply → a sharp rise in. Nach «rise» kommt «in», nicht «of».', 'react → a reaction from somebody.', 'complain → make a complaint to somebody.', 'have a gift for + -ing.', 'very likely → a strong likelihood of + Nomen + -ing.', 'have no idea → be unaware. Mit nur zwei Wörtern wäre es zu kurz, darum «completely».'] });
auf({ teil: 'R4', art: 'luecken', punkte: 2, min: 12, t: 'Umformen: Passiv und Berichte', x: HINT, q: [
 ['Somebody is going to repair our roof next week. (HAVING) → We ___ next week.', ['are having our roof repaired', 'are having the roof repaired']], ['People think that the castle was built in 1200. (THOUGHT) → The castle ___ built in 1200.', ['is thought to have been']],
 ['Nobody told me about the change. (INFORMED) → I ___ the change.', ['was not informed about', 'was not informed of', 'wasn\'t informed about', 'wasn\'t informed of', 'was never informed about', 'was never informed of']], ['They are going to publish her novel in May. (DUE) → Her novel ___ in May.', ['is due to be published']],
 ['Somebody must clean this room at once. (NEEDS) → This room ___ at once.', ['needs to be cleaned']], ['"Why don\'t we walk?" said Tom. (SUGGESTED) → Tom ___ walk.', ['suggested that we', 'suggested that we should', 'suggested that they', 'suggested that they should', 'suggested we should', 'suggested they should']],
 ['"You should see a doctor," she told me. (ADVISED) → She ___ a doctor.', ['advised me to see']], ['People say he is a brilliant cook. (SUPPOSED) → He ___ a brilliant cook.', ['is supposed to be']]],
 warum: ['have something done: etwas machen lassen. Objekt vor dem Partizip.', 'is thought to have been: heute denkt man, damals war es.', 'tell → inform somebody of/about, hier im Passiv.', 'be due to: soll planmässig, danach Passiv.', 'need to be done. «needs cleaning» stimmt auch, hat aber nur zwei Wörter.', 'suggest that somebody (should) do. Nie «suggest to do».', 'advise somebody to do something.', 'people say → is supposed to be.'] });
auf({ teil: 'R4', art: 'luecken', punkte: 2, min: 12, t: 'Umformen: Bedingung und Vergleich', x: HINT, q: [
 ['I didn\'t know you were ill, so I didn\'t call you. (HAVE) → If I had known you were ill, I ___ you.', ['would have called', 'would have phoned', 'would have rung']], ['You can borrow it, but you must bring it back. (CONDITION) → You can borrow it ___ you bring it back.', ['on condition that', 'on the condition that']],
 ['Without your help, I would have failed. (BEEN) → If it ___ your help, I would have failed.', ['had not been for', 'hadn\'t been for']], ['Take a jacket because it might get cold. (CASE) → Take a jacket ___ cold.', ['in case it gets', 'in case it should get']],
 ['The exam was easier than I had expected. (AS) → The exam was ___ I had expected.', ['not as difficult as', 'not as hard as', 'not so difficult as', 'not so hard as']], ['If he practises more, he plays better. (MORE) → The ___ better he plays.', ['more he practises, the']],
 ['No other city in the country is as expensive. (MOST) → It is ___ in the country.', ['the most expensive city']], ['The two films are almost the same. (HARDLY) → There is ___ the two films.', ['hardly any difference between']]],
 warum: ['Dritte Bedingung: If I had known, I would have called.', 'on condition that: unter der Bedingung, dass.', 'If it hadn\'t been for: wenn … nicht gewesen wäre.', 'in case + Gegenwart: für den Fall, dass. Kein «will».', 'easier than → not as difficult as. Das Adjektiv dreht sich um.', 'the more …, the better …: je mehr, desto besser.', 'no other … as → Superlativ.', 'almost the same → hardly any difference between.'] });
auf({ teil: 'R4', art: 'luecken', punkte: 2, min: 12, t: 'Umformen: häufige Wendungen', x: HINT, q: [
 ['I find it hard to concentrate in here. (TROUBLE) → I ___ in here.', ['have trouble concentrating', 'have trouble in concentrating']], ['He is not experienced enough for the job. (EXPERIENCE) → He lacks ___ the job.', ['the experience for', 'the experience needed for', 'the necessary experience for', 'the experience required for', 'the experience to do', 'the required experience for']],
 ['I\'m sure she took the wrong train. (MUST) → She ___ the wrong train.', ['must have taken', 'must have caught', 'must have got on']], ['I\'m sorry now that I sold my bike. (REGRET) → I ___ my bike.', ['regret having sold', 'now regret selling', 'regret that I sold', 'now regret having sold', 'really regret selling']],
 ['The film reminded me of my childhood. (BROUGHT) → The film ___ of my childhood.', ['brought back memories']], ['She tried hard, but she couldn\'t open the jar. (MATTER) → No ___ , she couldn\'t open the jar.', ['matter how hard she tried']],
 ['He paid no attention to the warning. (NOTICE) → He ___ the warning.', ['took no notice of', 'did not take any notice of', 'didn\'t take any notice of']], ['I don\'t want to go out tonight. (MOOD) → I\'m ___ out tonight.', ['not in the mood to go', 'not in the mood for going', 'in no mood to go', 'in no mood for going']]],
 warum: ['have trouble + -ing.', 'lack ist ein Verb ohne Präposition: lack the experience for.', 'sicher in der Vergangenheit: must have + Partizip.', 'regret having done für etwas, das vorbei ist.', 'bring back memories of.', 'no matter how hard: egal wie sehr.', 'take no notice of = pay no attention to.', 'be in the mood to do oder for doing.'] });

// ---------- Wortpartner ----------
auf({ teil: 'R1', art: 'lesen', min: 5, t: 'Wortpartner: Verb und Nomen', x: 'Welches Wort passt? Nur eines verbindet sich mit dem Rest des Satzes.', q: [
 ['The new rules will ___ effect next month.', 'take', 'make', 'get', 'have'], ['Her speech ___ a deep impression on me.', 'made', 'did', 'took', 'gave'], ['We need to ___ measures to stop this.', 'take', 'do', 'put', 'give'], ['He ___ no secret of his plans.', 'made', 'kept', 'held', 'did'], ['They finally ___ an agreement.', 'reached', 'arrived', 'came', 'got'],
 ['The plan ___ little resemblance to the first draft.', 'bears', 'holds', 'takes', 'carries'], ['She ___ the opportunity to travel.', 'seized', 'caught', 'held', 'gripped'], ['The heat ___ its toll on the runners.', 'took', 'made', 'had', 'gave'], ['He always ___ his promises.', 'keeps', 'holds', 'stays', 'takes'], ['The story ___ my curiosity.', 'aroused', 'arose', 'raised', 'rose']],
 warum: ['take effect: in Kraft treten. «Have an effect» braucht «an».', 'make an impression on.', 'take measures: Massnahmen ergreifen.', 'make no secret of: kein Geheimnis machen aus.', 'reach an agreement. «Arrive» brauchte «at», «come» brauchte «to».', 'bear a resemblance to: ähnlich sehen.', 'seize an opportunity: eine Gelegenheit packen.', 'take its toll on: an jemandem zehren.', 'keep a promise. Achtung, nicht «hold» wie im Deutschen.', 'arouse curiosity: Neugier wecken. «Arise» hat kein Objekt.'] });
auf({ teil: 'R1', art: 'lesen', min: 5, t: 'Wortpartner: Adjektive und Präpositionen', x: 'Welches Wort passt? Nur eines verbindet sich mit dem Rest des Satzes.', q: [
 ['There was ___ traffic on the motorway.', 'heavy', 'strong', 'thick', 'hard'], ['He is a ___ smoker who has tried to stop many times.', 'heavy', 'strong', 'big', 'deep'], ['She speaks with a ___ accent.', 'strong', 'hard', 'high', 'loud'], ['We had a ___ discussion about money.', 'heated', 'hot', 'warm', 'burning'], ['I have only a ___ memory of that day.', 'vague', 'weak', 'thin', 'light'],
 ['She was completely oblivious ___ the noise.', 'to', 'for', 'at', 'with'], ['He is renowned ___ his patience.', 'for', 'of', 'with', 'to'], ['The results are consistent ___ our theory.', 'with', 'to', 'for', 'at'], ['She takes great pride ___ her work.', 'in', 'on', 'of', 'for'], ['There is no alternative ___ surgery.', 'to', 'for', 'of', 'than']],
 warum: ['heavy traffic: dichter Verkehr.', 'a heavy smoker. Nicht «strong» wie im Deutschen.', 'a strong accent: ein starker Akzent.', 'a heated discussion: eine hitzige Diskussion.', 'a vague memory: eine vage Erinnerung.', 'oblivious to (auch of): etwas nicht bemerkend.', 'renowned for: berühmt für.', 'consistent with: im Einklang mit.', 'take pride in: stolz sein auf. Aber: be proud of.', 'an alternative to.'] });

// ---------- Lesen auf Zeit ----------

auf({ teil: 'R8', art: 'lesen', min: 4, fest: 1, t: 'Sprint: vier Ferienwohnungen', x: `Four guests describe where they stayed.

A
The photographs hadn't lied: the view was breathtaking. What they hadn't shown was the staircase, ninety-four steps of it, with no lift. By the third day we had stopped buying anything heavier than bread. The owner left fresh eggs outside our door every morning, which almost made up for it.

B
It was tiny, and I had my doubts when I saw that the bed folded out of a cupboard. But everything had been thought through, down to the hook for wet towels. I have lived in flats three times the size that worked half as well. I'd have stayed another week if it hadn't been booked.

C
We'd chosen it because it was central, and central it was. The bars closed at three, and the street cleaners started at four. I complained, and to be fair, the agency gave us half our money back without any argument. I slept very well at home.

D
Nothing was wrong with it, and that's about all I can say. White walls, a grey sofa, a picture of a pebble. It could have been in any city in the world. We were out all day, so it hardly mattered, but I had to look at the bill to remember the address.`, q: [
 ['Which guest received some money back?', 'C', 'A', 'B', 'D'], ['Which guest found the place lacking in character?', 'D', 'A', 'B', 'C'], ['Which guest was pleasantly surprised by the design?', 'B', 'A', 'C', 'D'], ['Which guest had to change their shopping habits?', 'A', 'B', 'C', 'D'], ['Which guest would have liked to extend their stay?', 'B', 'A', 'C', 'D'], ['Which guest mentions a kind gesture?', 'A', 'B', 'C', 'D']],
 warum: ['«gave us half our money back».', '«It could have been in any city in the world.»', 'Zuerst «I had my doubts», dann «everything had been thought through».', '«we had stopped buying anything heavier than bread».', '«I\'d have stayed another week».', '«The owner left fresh eggs outside our door».'] });
auf({ teil: 'R8', art: 'lesen', min: 4, fest: 1, t: 'Sprint: der erste Arbeitstag', x: `Four people remember their first day at work.

A
I arrived an hour early and walked around the block until I was soaked. When I finally went in, nobody was expecting me. It turned out that I had got the date wrong and should have started the following Monday. They gave me a towel and a coffee, and let me stay.

B
My boss handed me a key, said "You'll be fine", and went on holiday for two weeks. I was nineteen and in charge of a cinema. I've never learned so much in such a short time, and I've never eaten so much popcorn. I'd recommend it to nobody, but I wouldn't have missed it.

C
What I remember is the names. I was introduced to thirty-one people before lunch and retained exactly two. For months I called the head of accounts Martin. He never corrected me. His name, as I learned at his leaving party, was Philip.

D
I had trained for six years, and I thought I knew what a hospital was. By ten in the morning I'd realised that I knew what a book about a hospital was. An older nurse saw my face, took me aside and said that everybody felt like that and that the good ones admitted it. I still tell new colleagues the same thing.`, q: [
 ['Which person was given a lot of responsibility at once?', 'B', 'A', 'C', 'D'], ['Which person made a mistake that was only discovered much later?', 'C', 'A', 'B', 'D'], ['Which person passes on advice they once received?', 'D', 'A', 'B', 'C'], ['Which person was not supposed to be there?', 'A', 'B', 'C', 'D'], ['Which person found that theory had not prepared them?', 'D', 'A', 'B', 'C'], ['Which person has mixed feelings about the experience?', 'B', 'A', 'C', 'D']],
 warum: ['Mit neunzehn «in charge of a cinema».', 'Er nannte Philip monatelang Martin und erfuhr es erst «at his leaving party».', '«I still tell new colleagues the same thing.»', '«I had got the date wrong».', 'Sie kannte nur «a book about a hospital».', '«I\'d recommend it to nobody, but I wouldn\'t have missed it.»'] });
auf({ teil: 'R5', art: 'lesen', punkte: 2, min: 5, t: 'Sprint: Warteschlangen', x: `The art of queuing

Some years ago, an airport received so many complaints about the wait for luggage that it hired additional staff. The wait fell to eight minutes, but the complaints continued. The managers then did something that sounds like a joke: they moved the arrival gates further away. Passengers now had to walk for six minutes and wait for only two. The complaints stopped almost entirely.

What bothers us, it seems, is not the time but the emptiness. Researchers have found that people overestimate how long they have waited by about a third, unless they are given something to do. This explains the mirrors beside lifts, and the menus handed to customers who are still standing at the door.

Then there is the question of fairness. We will happily stand in line for an hour, provided nobody gets in before us. A single person who slips in at the front can spoil the mood of fifty, even of those standing ahead of him, who have lost nothing at all.

I tried to bear all this in mind last Saturday, at the post office, with one counter open and eleven people in front of me. I observed. I made notes. I felt superior to everyone who was sighing. Then a second counter opened, and the man behind me got there first. I have not been so angry in years.`, q: [
 ['Why did the complaints at the airport stop?', 'Passengers spent less time standing still.', 'The luggage arrived sooner than before.', 'More staff were available to help.', 'Passengers were told why they had to wait.'],
 ['Mirrors are mentioned as an example of', 'a way of keeping people occupied.', 'a means of making rooms look larger.', 'a mistake made by designers.', 'a method of measuring time.'],
 ['What does the writer find remarkable about people who push in?', 'They annoy even those who are not affected.', 'They are usually in a great hurry.', 'They rarely notice what they have done.', 'They are tolerated in long queues.'],
 ['What is the point of the final paragraph?', 'Knowing about an effect does not protect us from it.', 'Post offices should open more counters.', 'The writer is more patient than other people.', 'Making notes helps to pass the time.']],
 warum: ['Die Gesamtzeit blieb gleich: sechs Minuten gehen, nur zwei warten.', '«unless they are given something to do. This explains the mirrors».', '«even of those standing ahead of him, who have lost nothing at all».', 'Der Autor kennt die Theorie und ärgert sich trotzdem: Selbstironie.'] });
auf({ teil: 'R5', art: 'lesen', punkte: 2, min: 5, t: 'Sprint: ein Jahr ohne Neues', x: `A year of buying nothing

On the first of January, I decided to buy nothing new for a year, apart from food, medicine and light bulbs. I would like to claim that I did it for the planet. In fact, I had tripped over a parcel in my own hallway and could not remember what was in it.

The first months were easier than I had been led to believe. I repaired a lamp, badly, and a coat, rather well. What I missed was not the things themselves but the small thrill of expecting them. For years, I realised, I had been treating Tuesday evenings with parcels.

The difficult part was other people. Friends apologised to me for their new shoes. My sister began hiding her shopping bags, as if I were the police. I had not said a word about anyone else's habits, but it appears that doing without something in public is taken as a criticism by everybody who does not.

By November I had stopped talking about it, and things became pleasant again. On the first of January, I went into town with a list of eleven things that I had needed urgently at some point during the year. I came home with a pair of socks. The list is still on the fridge. I keep it there not because I am proud of it, but because of item four, which simply says "the blue one", and I should dearly like to know what I meant.`, q: [
 ['What made the writer begin the experiment?', 'the realisation that she had lost track of her purchases', 'a wish to protect the environment', 'an accident in which she was injured', 'a shortage of money'],
 ['What did the writer miss during the first months?', 'the feeling of looking forward to something', 'the pleasure of wearing new clothes', 'the ability to repair things well', 'the company of her friends'],
 ['How did other people react?', 'They felt judged by her behaviour.', 'They tried to persuade her to give up.', 'They followed her example.', 'They showed little interest in it.'],
 ['What does the list on the fridge illustrate?', 'how quickly urgent needs are forgotten', 'how proud the writer is of her success', 'how many things she still has to buy', 'how carefully she had planned the year']],
 warum: ['Sie wusste nicht mehr, was im Paket war. Den Umweltgrund nennt sie nur, um ihn zu verneinen.', '«the small thrill of expecting them».', '«is taken as a criticism by everybody who does not».', 'Elf «dringende» Dinge, gekauft hat sie Socken, und bei Nummer vier weiss sie nicht mehr, was gemeint war.'] });

// ---------- Zeitplan für die 90 Minuten (eigene Empfehlung, 85 Minuten plus 5 zum Kontrollieren) ----------
P.zeit = { R1: [7, 'Beim zweiten Zweifel raten, markieren, weiter.'], R2: [8, 'Leere Lücken am Schluss nochmals anschauen.'], R3: [8, 'Wortart, negativ, Mehrzahl. Dann weiter.'], R4: [12, 'Höchstens zwei Minuten pro Satz. Halbe Lösungen geben auch Punkte.'],
  R5: [14, 'Zuerst einmal zügig lesen, dann Frage für Frage die Stelle suchen.'], R6: [10, 'Plus und Minus pro Person notieren, nicht alles viermal lesen.'], R7: [13, 'Sichere Absätze zuerst. Eine Lücke, die klemmt, überspringen.'], R8: [13, 'Zuerst die Aussagen, dann den Text überfliegen. Nicht Wort für Wort.'] };
const VOLL = { R1: 8, R2: 8, R3: 8, R4: 6, R5: 6, R6: 4, R7: 6, R8: 10 };
P.auf.forEach(a => { if (P.zeit[a.teil] && a.min && a.q.length >= VOLL[a.teil] && a.q.length <= 10 && a.min > 5) { a.min = P.zeit[a.teil][0]; a.voll = 1; } });

// ---------- Wortschatz ----------
const T = [
{ id: 'c1partner', t: 'Mit der richtigen Präposition', w: `
to be oblivious to|etwas nicht bemerken|He was oblivious to the danger.
to be renowned for|berühmt sein für|The town is renowned for its cheese.
to be consistent with|übereinstimmen mit|This is consistent with what she told me.
an alternative to|eine Alternative zu|There is no alternative to hard work.
to be indifferent to|gleichgültig sein gegenüber|He is indifferent to criticism.
to be entitled to|Anspruch haben auf|You are entitled to a refund.
to be devoid of|frei sein von, ohne|His voice was devoid of emotion.
to take pride in|stolz sein auf|He takes pride in his garden.
to have an influence on|Einfluss haben auf|My aunt had a great influence on me.
at the expense of|auf Kosten von|He succeeded at the expense of his health.
in the absence of|in Ermangelung von|In the absence of proof, he was released.
with a view to|mit der Absicht zu|They bought it with a view to renting it out.
to be reluctant to|zögern zu, ungern tun|I was reluctant to leave.
to be eligible for|berechtigt sein für|She is eligible for a grant.
to benefit from|profitieren von|Everybody will benefit from the change.
to refrain from|absehen von, unterlassen|Please refrain from smoking.
to specialise in|sich spezialisieren auf|She specialises in old maps.
to coincide with|zusammenfallen mit|My birthday coincides with Easter this year.`,
 q: ['What are you indifferent to?', 'Who has had a great influence on you?', 'What are you reluctant to do?', 'What is your home town renowned for?'] },
{ id: 'c1phrasal2', t: 'Phrasal Verbs für Umformungen', w: `
to put someone off|jemandem die Lust nehmen (discourage)|The price put me off.
to set someone back|jemanden kosten (cost)|The repair set me back 500 pounds.
to fall back on|zurückgreifen auf (rely on)|We have some savings to fall back on.
to do away with|abschaffen (abolish)|They did away with the old rules.
to go through with|durchziehen (complete)|She didn't go through with the sale.
to make up for|wettmachen (compensate)|Nothing can make up for lost time.
to bring about|herbeiführen (cause)|The crisis brought about many changes.
to get away with|ungestraft davonkommen|He got away with lying.
to look down on|herabschauen auf (despise)|He looks down on his neighbours.
to look up to|bewundern (admire)|She looks up to her brother.
to rule out|ausschliessen (exclude)|We can't rule out a delay.
to stand up for|sich einsetzen für (defend)|You should stand up for yourself.
to take after|nachschlagen (resemble)|She takes after her father.
to be taken in|hereinfallen (be deceived)|I was taken in by his smile.
to catch on|sich durchsetzen (become popular)|The idea never caught on.
to own up to|zugeben (confess)|He owned up to the mistake.
to let down|enttäuschen (disappoint)|Don't let me down.
to get round to|endlich dazu kommen|I never got round to calling him.`,
 q: ['What puts you off a restaurant?', 'Who do you look up to?', 'Which trend should never have caught on?', 'What have you never got round to doing?'] }];
N.themen.unshift(...T); N.stufen.C1.unshift(...T.map(t => t.id));
N.gruppen.find(g => g.ids.includes('c1umformen')).ids.push(...T.map(t => t.id));
})(window.INHALT.en);
