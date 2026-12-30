// C1 Advanced, Übungstest 2 (selbst geschrieben, im Format der Prüfung). Erste Antwort = richtig.
(function (N) {
const P = N.pruefungen.find(p => p.id === 'c1-advanced'), T = [];
const auf = a => { P.auf.push(a); T.push(P.auf.length - 1); };
auf({ test: 2, teil: 'R1', art: 'lesen', min: 10, t: 'Teil 1: Lückentext mit Auswahl', x: `The art of the apology

An apology can repair a friendship or destroy it for good, depending on how it is made. Psychologists who have (1) ___ into the matter agree on one point: the word "but" is fatal. As soon as we add an excuse, the other person (2) ___ to hear nothing else.

A convincing apology begins by (3) ___ responsibility. This sounds simple, yet it goes against the (4) ___ , since our first instinct is to defend ourselves. It is just as important to be specific. "I'm sorry if you were upset" merely (5) ___ the blame onto the person who has been hurt.

Timing also matters. Apologise too quickly and you may give the (6) ___ that you only want to get it over with. Wait too long, and the damage may be beyond (7) ___ . Above all, an apology is not a contract. The other person is under no (8) ___ to accept it, and nothing spoils a good apology like the question "So, are we fine now?"`, q: [
 ['Gap 1', 'looked', 'searched', 'seen', 'watched'], ['Gap 2', 'tends', 'intends', 'leads', 'follows'], ['Gap 3', 'accepting', 'agreeing', 'allowing', 'receiving'], ['Gap 4', 'grain', 'wood', 'line', 'stream'],
 ['Gap 5', 'shifts', 'turns', 'carries', 'swings'], ['Gap 6', 'impression', 'expression', 'sensation', 'suggestion'], ['Gap 7', 'repair', 'cure', 'help', 'healing'], ['Gap 8', 'obligation', 'necessity', 'demand', 'requirement']] });
auf({ test: 2, teil: 'R2', art: 'luecken', min: 10, t: 'Teil 2: Open Cloze', x: 'Ein Wort pro Lücke. Der Text heisst «The town that turned off its street lamps».', q: [
 ['When the council announced that the street lamps would be switched ___ at midnight, there was an outcry.', ['off']],
 ['People feared that crime would rise and that nobody would dare ___ go out.', ['to']],
 ['Three years on, ___ of these fears has come true.', ['neither', 'none']],
 ['Not ___ has the town saved a great deal of money, but the stars have also returned.', ['only']],
 ['On clear nights, families can be seen lying on blankets, some of ___ have driven for hours.', ['whom']],
 ['Owls, ___ had not been heard here for decades, are nesting in the church tower again.', ['which']],
 ['Had it not been ___ a small group of stubborn teenagers, the idea would never have been discussed.', ['for']],
 ['They simply refused to take no ___ an answer.', ['for']]] });
auf({ test: 2, teil: 'R3', art: 'luecken', min: 8, t: 'Teil 3: Wortbildung', x: 'Bilde aus dem Wort in Grossbuchstaben die passende Form. Der Text heisst «Handwriting».', q: [
 ['Is handwriting about to become a thing of the past? Its ___ has been predicted many times. (APPEAR)', ['disappearance']],
 ['For most of us, typing is faster and considerably more ___ . (PRACTICE)', ['practical']],
 ['And yet there is ___ evidence that we remember more when we write by hand. (GROW)', ['growing']],
 ['The ___ seems to lie in the speed. (DIFFER)', ['difference']],
 ['Since we cannot write down every word, we are forced to be ___ . (SELECT)', ['selective']],
 ['This ___ us to think about what really matters. (ABLE)', ['enables']],
 ['A handwritten letter also has a ___ quality that no message on a screen can offer. (PERSON)', ['personal']],
 ['It would be ___ , then, to throw away your pens just yet. (WISE)', ['unwise']]] });
auf({ test: 2, teil: 'R4', art: 'luecken', min: 12, punkte: 2, t: 'Teil 4: Umformen mit Schlüsselwort', x: 'Ergänze den zweiten Satz so, dass er dasselbe bedeutet. Nimm das Wort in Grossbuchstaben unverändert und schreib drei bis sechs Wörter.', q: [
 ['I\'d prefer you not to mention this to anyone. (RATHER) → I\'d ___ mention this to anyone.', ['rather you didn\'t', 'rather you did not', 'rather that you didn\'t']],
 ['We had almost no money left at the end of the trip. (RUN) → We had almost ___ by the end of the trip.', ['run out of money', 'run out of our money']],
 ['It\'s a pity I didn\'t take your advice. (ONLY) → If ___ your advice!', ['only I had taken', 'only I\'d taken']],
 ['People believe that the thief left the country. (BELIEVED) → The thief ___ the country.', ['is believed to have left']],
 ['There is no chance that she will change her mind. (QUESTION) → Her changing her mind is ___ .', ['out of the question']],
 ['He got the job although he had no experience. (LACK) → He got the job in ___ experience.', ['spite of his lack of', 'spite of a lack of', 'spite of the lack of', 'spite of having a lack of']]] });
auf({ test: 2, teil: 'R5', art: 'lesen', punkte: 2, min: 15, t: 'Teil 5: Langer Text', x: `The understudy

In the theatre, an understudy is someone who learns every line of a part in the hope, or the fear, of never having to say them. I did this for eleven years. In that time I was sent on stage exactly nine times, twice in a costume that had been made for someone a head taller than me. When people hear this, they usually tilt their heads and say how frustrating it must have been. I used to agree with them, because it was quicker.

The truth is harder to explain at a party. I had wanted to be a star, naturally; nobody goes to drama school dreaming of the wings. In my first season I watched the leading actress every evening from behind a curtain, and I am not proud of the hopes I had concerning her health. But somewhere in the second year my watching changed. I stopped looking for her mistakes and began to notice her choices: how she waited half a second longer on a wet Tuesday than on a Saturday, how she used a cough in row five. I had believed that I was waiting for my life to begin. It dawned on me that I was being given the best seat in the house.

It is a peculiar kind of work. You must be completely prepared and completely invisible. If you are too eager, the company finds you sinister; if you are too relaxed, the director begins to wonder what you are paid for. My friend Bernard, who understudied three kings in a row, compared it to being a fire extinguisher. "They're glad you're on the wall," he used to say, "but nobody wants to see you used."

And then, of course, the telephone rings. The first time, I had four hours. I remember very little of the performance itself, except that somebody had left a grape on the throne. What I do remember is the sigh. Before the curtain rises, a voice announces that tonight the part will be played by someone else, and nine hundred people breathe out. It isn't unkind. They have hired babysitters; they have come to see a face from television. You stand there in the dark, listening to that sigh, and you have about ten seconds to forgive them. I came to think that those ten seconds were the real job. Anyone can learn lines.

I am often asked whether I was better than the people I replaced. The polite answer is no, and it is also the correct one, but not for the reason people expect. When a star plays a role, she is allowed to change it. An understudy has to fit into a machine that has been built around another person. The others have learned to catch a certain glance at a certain moment, and if you decide to be original, somebody will walk into a door. My task was not to be brilliant. It was to make sure that eighteen other people could be.

I gave it up when my knees did. These days I teach, and at the beginning of each course I ask the students to spend one evening watching a play from the side of the stage, following a single actor and nobody else. Most of them regard this as a waste of time, and they are too well brought up to say so. But every year there is one who comes back the next morning, rather quiet, and asks if they might do it again. I never tell the others who it is. I do write down the name.`, q: [
 ['Why did the writer use to agree that her work must have been frustrating?', 'It saved her from having to explain herself.', 'She did not want to disappoint people.', 'She felt that they were right.', 'She was ashamed of having failed.'],
 ['What happened in the writer\'s second year?', 'She came to see her position as an opportunity.', 'She realised that the leading actress was making mistakes.', 'She gave up hope of having a career.', 'She became friends with the leading actress.'],
 ['Bernard\'s comparison with a fire extinguisher suggests that understudies are', 'reassuring to have but not wished for.', 'noticed only when they do something wrong.', 'essential to the safety of a theatre.', 'treated without any respect.'],
 ['What does the writer say about the audience\'s sigh?', 'Coping with it was the most demanding part of her work.', 'It showed how rude audiences can be.', 'It made her forget her lines.', 'It became quieter the more often she performed.'],
 ['According to the writer, an understudy should', 'avoid doing anything the other actors do not expect.', 'try to improve on the original performance.', 'develop her own version of the role.', 'be more talented than the person she replaces.'],
 ['What is implied about the student whose name the writer notes down?', 'This student has understood something that matters to her.', 'This student is likely to become a star.', 'This student has complained about the task.', 'This student is too shy for the stage.']] });
auf({ test: 2, teil: 'R6', art: 'lesen', punkte: 2, min: 10, fest: 1, t: 'Teil 6: Vier Meinungen vergleichen', x: `Working from home: four researchers comment.

A
Much of the debate about working from home is really a debate about trust. Our data show quite clearly that people get through more work at home, largely because nobody interrupts them. Managers find this hard to believe, since they confuse being seen with being busy. What concerns me is the effect on beginners. You learn a job by overhearing how others do it, and there is nothing to overhear in your own kitchen. Companies should therefore bring new staff into the office for their first year, and leave the rest of us in peace.

B
I am sceptical about the claim that people achieve more at home. When you ask them, they say so, of course; when you measure it, the difference disappears. The hours saved on commuting are simply spent on longer meetings. As for young employees, they are often described as the losers, but I have not found this to be the case. They ask their questions in writing, receive better answers and have a record of them. The true cost is a different one: colleagues from different departments no longer run into each other, and that is where new ideas used to come from.

C
The figures speak for themselves: fewer interruptions, more results. Yet a company is more than the sum of finished tasks. Ideas are born by the coffee machine, between people who had no intention of working together, and no software has managed to replace that. I am equally worried about those at the start of their careers. In our interviews, they described long afternoons of not knowing whether a question was too stupid to be asked. My advice would be two fixed days a week on which everybody comes in, whatever their position.

D
It is time to stop treating the office as a sacred place. I keep reading that innovation depends on chance meetings in the corridor, but when we traced where successful projects had started, it was hardly ever there. They came from people who had been given time to think. That time is easier to find at home, which also explains why the results are better there. I do share the concern for newcomers, who need someone beside them. But that is an argument for good mentors rather than for expensive buildings, and certainly not for forcing everyone back.`, q: [
 ['Which researcher has a different opinion from the others about how much people get done at home?', 'B', 'A', 'C', 'D'], ['Which researcher disagrees with the others about the effect on people who are new to a job?', 'B', 'A', 'C', 'D'],
 ['Which researcher shares B\'s view on the importance of unplanned meetings between colleagues?', 'C', 'A', 'D'], ['Which researcher agrees with A that experienced staff should not be required to come to the office?', 'D', 'B', 'C']] });
auf({ test: 2, teil: 'R7', art: 'lesen', punkte: 2, min: 15, fest: 1, t: 'Teil 7: Absätze einsetzen', x: `The orchard that nobody owned

When my grandmother died, she left me a clock, a debt to the local bakery and a key. The clock did not work, and the debt was four pounds. It was the key that interested me.

(1) ______

It took me two weekends to find it. The gate was so overgrown that I had walked past it several times. Behind it, instead of the shed I had imagined, there were trees: forty or fifty of them, in crooked rows, heavy with apples that nobody had picked.

(2) ______

The answer turned out to be complicated. According to the land registry, the orchard had belonged to a brewery that had closed in 1931. Since then, on paper at least, it had belonged to no one at all.

(3) ______

I heard this from Mr Harding, who was ninety-one and had been one of them. They had met on autumn evenings, he told me, a dozen neighbours or so, and had divided the harvest among those who needed it. No list had ever been written, and no word was ever said about it outside the gate.

(4) ______

I am not sentimental by nature, but I went back the following Saturday with a ladder. I had expected to work alone. By eleven o'clock there were six of us, and somebody had brought soup.

(5) ______

That was three years ago. Since then we have identified nineteen kinds of apple, two of which an expert from the university had believed to be extinct. She cried a little when she tasted the first one, and then apologised, and then took another.

(6) ______

People sometimes ask what will happen if an owner should appear one day. I suppose we would offer him an apple. In the meantime, the key hangs on a nail beside my door, and next to it, since last month, hangs a second one. My daughter had it made. She did not say why, and I did not ask.

Die Absätze (einer bleibt übrig):

A  It was large, black and far too heavy for a front door. A paper label was tied to it with string, and on it, in my grandmother's careful handwriting, stood two words: "Mill Lane".

B  How they had found out, I never discovered. I had mentioned the ladder to nobody except Mr Harding, who was sitting on a folding chair in the middle of it all, giving orders like a general.

C  And yet someone must have looked after it. The trees had been pruned, not recently, but with skill, and long after 1931. My grandmother, it seemed, had not been the only one with a key.

D  Officially, nothing has changed. We have no committee and no website, and when a journalist rang last autumn, seven people told her independently that they had never heard of any orchard.

E  I picked one up and bit into it. It was small and ugly, and it tasted of lemon and roses. I had never eaten anything like it, and I wanted to know whom I had just stolen it from.

F  "Your gran had the best head for heights," he added. "Then our knees went, one after the other, and the young ones had supermarkets." He looked at the key in my hand for some time. "I'd wondered who she'd give it to," he said.

G  Growing apples commercially, on the other hand, has become extremely difficult. Prices have fallen for years, and many farmers in the region have replaced their orchards with other crops.`, q: [
 ['Lücke 1', 'A', 'B', 'C', 'D', 'E', 'F', 'G'], ['Lücke 2', 'E', 'A', 'B', 'C', 'D', 'F', 'G'], ['Lücke 3', 'C', 'A', 'B', 'D', 'E', 'F', 'G'],
 ['Lücke 4', 'F', 'A', 'B', 'C', 'D', 'E', 'G'], ['Lücke 5', 'B', 'A', 'C', 'D', 'E', 'F', 'G'], ['Lücke 6', 'D', 'A', 'B', 'C', 'E', 'F', 'G']] });
auf({ test: 2, teil: 'R8', art: 'lesen', min: 15, fest: 1, t: 'Teil 8: Aussagen zuordnen', x: `Four books about walking, reviewed

A  Slow Miles
The author crosses an entire country on foot and manages to tell us almost nothing about his feet, for which I was grateful. He is interested in people: the widow who insists on ironing his shirt, the policeman who walks with him for an hour because he is lonely. The writing is plain, sometimes too plain, and I would have welcomed a map, since I was frequently unsure where we were. But I have rarely read a travel book with so little vanity in it. By the end, I felt that I had met forty strangers and one very good listener.

B  The Science of Steps
Did you know that your sense of direction improves after twenty minutes of walking? This book is full of such facts, and they are all carefully supported by research. The author is a neurologist, and she has the rare gift of explaining complicated things without talking down to her readers. I must confess that my attention drifted during the chapter on the anatomy of the knee. The final chapter, however, in which she describes how her father learned to walk again after an accident, is worth the price of the book by itself. I did not expect to be moved to tears by a scientist.

C  City on Foot
Here is a guide that promises to show us "the hidden London", and I opened it with a sigh, because so many others have made the same promise. I was wrong. The twelve walks lead past places that I had never noticed in thirty years of living here. The author's jokes are not to everyone's taste, and he makes too many of them. What bothered me more is that several of the cafés he recommends have been closed for years; clearly, nobody had checked. Take the book with you by all means, but take a sandwich as well.

D  Why I Stopped Running
Part diary and part argument, this slim book tells the story of an athlete who gave up competing and began to walk. She is angry, funny and at times unfair, particularly towards her former trainers, who are given no chance to reply. I disagreed with something on almost every page, and I have already given away three copies. Her central idea, that we have turned even our free time into a competition, is not new, but I have never seen it put so forcefully. It can be read in an afternoon and argued about for weeks.`, q: [
 ['Which review says that some of the information is out of date?', 'C', 'A', 'B', 'D'], ['Which review praises the author for being modest?', 'A', 'B', 'C', 'D'], ['Which review mentions being unexpectedly touched by the book?', 'B', 'A', 'C', 'D'],
 ['Which review suggests that the author does not present both sides?', 'D', 'A', 'B', 'C'], ['Which review admits to having had low expectations?', 'C', 'A', 'B', 'D'], ['Which review regrets the absence of something that would have helped the reader?', 'A', 'B', 'C', 'D'],
 ['Which review says that part of the book was hard to concentrate on?', 'B', 'A', 'C', 'D'], ['Which review recommends the book despite not sharing many of the author\'s opinions?', 'D', 'A', 'B', 'C'], ['Which review finds the author\'s humour excessive?', 'C', 'A', 'B', 'D'],
 ['Which review compliments the author on making a difficult subject easy to understand?', 'B', 'A', 'C', 'D']] });

auf({ test: 2, teil: 'H1', art: 'hoeren', t: 'Hören Teil 1: Drei kurze Gespräche', x: `Extract one.
W: How did your talk go?
M: Better than I deserved. I'd left my notes on the train.
W: No! What did you do?
M: I told them. I stood up and said, my notes are on their way to Bristol, so you'll have to put up with me. And they laughed, and after that it was easy.
W: That's what I keep telling my students. It's the slides that put people to sleep, not the speakers.
M: Well, I wouldn't go that far. I had a picture of a bridge that would have saved me five minutes of waving my arms about. But I might leave the notes at home next time. On purpose, I mean.
Extract two.
W2: Have you seen the plans for the square? They're going to cut down the old chestnut trees.
M2: I know, and I was furious, until I went to the meeting on Monday. They're hollow, apparently. One of them could come down in the next storm.
W2: And you believe that?
M2: I've seen the photographs. No, what I can't understand is why nobody told us earlier. If they'd put up a simple notice in the spring, there wouldn't have been all this shouting.
W2: I still think they've been looking for an excuse. They want more tables outside the restaurant.
M2: Perhaps. But they've promised to plant twice as many, and I intend to be there when they do it.
Extract three.
M: You've been learning the cello for a year now. Any regrets?
W: Only that I didn't start at thirty instead of fifty-five.
M: Don't you find it hard, being a beginner again?
W: That's the best part. At work, everybody expects me to know the answer. My teacher is twenty-four, and she tells me, quite cheerfully, that I sound like a door. It's wonderfully refreshing.
M: And do you ever play for other people?
W: Good heavens, no. My husband has asked, and the neighbours have asked me not to. I just want something that's mine, and that doesn't have to be good.`, q: [
 ['Extract 1: How does the man feel about having lost his notes?', 'It turned out to be an advantage.', 'It made his talk too short.', 'It could have been avoided.'], ['Extract 1: What do the speakers disagree about?', 'how useful slides are', 'whether notes are necessary', 'how the audience reacted'],
 ['Extract 2: What does the man criticise?', 'the way people were informed', 'the decision to remove the trees', 'the size of the restaurant'], ['Extract 2: What is the woman\'s attitude?', 'She suspects a hidden motive.', 'She is satisfied with the promise.', 'She is worried about the next storm.'],
 ['Extract 3: What does the woman enjoy about learning the cello?', 'not being seen as an expert', 'making quick progress', 'getting praise from her teacher'], ['Extract 3: Why does she not play for others?', 'She wants to keep it for herself.', 'Her husband is against it.', 'Her teacher has advised her not to.']] });
auf({ test: 2, teil: 'H2', art: 'luecken', hoer: 1, t: 'Hören Teil 2: Sätze ergänzen', x: `W: Hello, everyone. I'm Tessa Lind, and I design playgrounds. Yes, that is a real job.
W: I actually studied architecture, and I spent six years designing hospitals. One day I noticed that the children in the waiting room had turned a row of chairs into a ship, and I thought, that's what I'd like to build.
W: The first thing I do on a new project isn't drawing. I sit on a bench for a whole week and watch. You learn a lot that way. For example, the most popular object in the last park I studied wasn't the slide or the swings. It was a tap.
W: When I ask children what they want, they never say safety. They say height. When I ask the parents, they say shade, because they're the ones standing around in July.
W: People assume that metal is the most dangerous material, but the one that causes me most trouble is wood, because it needs such a lot of care.
W: My favourite project is in Norway, on the roof of a library. There's a net up there as big as a tennis court, and in winter it fills with snow and becomes something else entirely.
W: The biggest change in my profession is that we've rediscovered risk. For twenty years, everything had to be soft and low. Now research suggests that children who never climb anything are more likely to get hurt later on, so doctors have become our strongest supporters.
W: What would I change if I could? The signs. Most playgrounds have a sign with a list of everything that's forbidden. I'd replace it with one word: welcome.
W: My next project is quite unusual, because it's meant for grandparents. We're building it next to a school, so that the two groups can laugh at each other.`, q: [
 ['Before she designed playgrounds, Tessa designed ___ .', ['hospitals']], ['At the start of a project, she spends a ___ observing people.', ['week', 'whole week']], ['In one park, children were most interested in a ___ .', ['tap']], ['According to Tessa, what parents want most is ___ .', ['shade']],
 ['The material that gives her the most problems is ___ .', ['wood']], ['Her favourite playground is on top of a ___ in Norway.', ['library']], ['The idea of allowing more risk is supported above all by ___ .', ['doctors']], ['Her next playground is designed for ___ .', ['grandparents']]] });
auf({ test: 2, teil: 'H3', art: 'hoeren', t: 'Hören Teil 3: Interview', x: `W: I'm talking to the chef Marcus Adeyemi, who closed his famous restaurant last year at the height of its success. Marcus, everybody wants to know why.
M: Everybody has a theory, too. I've read that I was ill, that I was broke and that I'd fallen out with my partner. The real reason is terribly dull. I looked at my diary and saw that I hadn't cooked anything for eleven weeks.
W: You hadn't cooked?
M: I'd approved menus. I'd shaken hands. I'd been photographed holding a fish. But I hadn't stood at a stove, and that's the only thing I've ever been any good at.
W: How did your staff take the news?
M: I'd expected anger, and I'd have understood it. What I got was a sort of relief. One of my cooks told me that they'd been worried about me for a year, but nobody had dared to say anything. That hurt, actually. It made me wonder what else they hadn't dared to tell me.
W: Now you cook in a school. That's quite a step.
M: People say that as if I'd gone down a ladder. I cook for four hundred guests a day, and they're far more honest than any critic. If they don't like the soup, they put a pencil in it.
W: Has anything from the restaurant proved useful there?
M: Less than I'd thought. I arrived with grand ideas about herbs. The woman who had been running the kitchen for twenty years let me talk, and then she showed me how to peel forty kilos of potatoes before eight o'clock. I'd been a chef for half my life, and I'd never really understood speed.
W: There's been some criticism. One newspaper called it a publicity stunt.
M: I can see why. If I'd read about myself, I'd probably have thought the same. That's why I asked the school not to mention my name. It was a parent who recognised me. I don't lose sleep over it. In a year's time, they'll have forgotten me, and I'll still be making soup.
W: Will you ever open another restaurant?
M: I never say never. But if I do, it'll have eight tables and no telephone, and I'll be the one doing the washing-up. That way, I'd be sure to notice what people leave on their plates.`, q: [
 ['Why did Marcus close his restaurant?', 'He was no longer doing what he was best at.', 'He was suffering from an illness.', 'He had lost a great deal of money.', 'He had argued with his business partner.'],
 ['How did he feel about his employees\' reaction?', 'upset that they had kept their concern from him', 'surprised by how angry they were', 'pleased that they had supported him openly', 'disappointed that they wanted to leave'],
 ['What does he say about cooking in a school?', 'The pupils let him know exactly what they think.', 'It is a step down from his previous job.', 'It is less work than running a restaurant.', 'The pupils are difficult to please.'],
 ['What did he discover in the school kitchen?', 'There was an important skill he had not mastered.', 'His ideas were better than the existing ones.', 'His colleague did not want to work with him.', 'His experience made the job easy.'],
 ['How does he respond to the newspaper\'s criticism?', 'He finds it understandable.', 'He is deeply offended by it.', 'He thinks it was written by a parent.', 'He believes it has harmed the school.'],
 ['If he opened another restaurant, he would want to', 'stay close to his guests\' reactions.', 'avoid contact with customers.', 'employ someone to manage it.', 'make it larger than the first.']] });
auf({ test: 2, teil: 'H4', art: 'hoeren', fest: 1, t: 'Hören Teil 4: Fünf Personen', x: `Speaker 1.
M: I'm a sound engineer, so I spend my days in a dark studio with headphones on. People think it must be wonderful to work with music, and it is, but by the evening I can't bear any noise at all. My girlfriend loves parties, and I'm the one hiding on the balcony. On the other hand, I hear things nobody else does. I knew our washing machine was going to break down three weeks before it did.
Speaker 2.
W: I deliver the post in four mountain villages. In winter I'm up at half past three, and I'm often the only person some of my customers see all day. That's why it takes me longer than it should, and my boss has stopped arguing about it. What gets to me is the paperwork. Every parcel has to be scanned three times now. It adds an hour to my day, and it doesn't make anybody any happier.
Speaker 3.
M2: I look after the penguins at the zoo. I smell of fish, permanently. I've given up fighting it; my children tell me I'll never get lost. The pay isn't great, and I had to move back in with a flatmate, at forty. But I've got a colleague called Doris who has been there since before I was born, and she can tell all eighty of them apart. I learn something from her every single day. You can't put a price on that.
Speaker 4.
W2: I write instructions for medicines, the leaflets nobody reads. It sounds dry, and most of it is. But every word has to be exactly right, and I find that deeply satisfying. A friend of mine writes novels, and she says she envies me, because I always know when I've finished. What I find hard is that I never hear from anyone. In nineteen years, not a single person has written to say thank you, or even to complain.
Speaker 5.
W: I'm an interpreter at the courts. I'm the voice of other people, for hours, and sometimes what they say is dreadful, and I have to say it in the first person. I did this, I took that. I've learned to leave it at the door, but it took me years. What keeps me going is that no two days are alike. On Monday it's a stolen bicycle, on Tuesday it's a family quarrelling over a goat. I couldn't sit in an office. I'd go mad.`, q: [
 ['Speaker 1: What do they find difficult?', 'an effect on their social life', 'administrative tasks', 'having a low income', 'getting no response', 'dealing with upsetting content', 'being criticised by the boss', 'a lack of free weekends', 'long journeys to work'],
 ['Speaker 2: What do they find difficult?', 'administrative tasks', 'an effect on their social life', 'having a low income', 'getting no response', 'dealing with upsetting content', 'being criticised by the boss', 'a lack of free weekends', 'long journeys to work'],
 ['Speaker 3: What do they find difficult?', 'having a low income', 'administrative tasks', 'an effect on their social life', 'getting no response', 'dealing with upsetting content', 'being criticised by the boss', 'a lack of free weekends', 'long journeys to work'],
 ['Speaker 4: What do they find difficult?', 'getting no response', 'administrative tasks', 'an effect on their social life', 'having a low income', 'dealing with upsetting content', 'being criticised by the boss', 'a lack of free weekends', 'long journeys to work'],
 ['Speaker 5: What do they find difficult?', 'dealing with upsetting content', 'administrative tasks', 'an effect on their social life', 'having a low income', 'getting no response', 'being criticised by the boss', 'a lack of free weekends', 'long journeys to work'],
 ['Speaker 1: What do they mention as positive?', 'a sharpened sense', 'contact with isolated people', 'an experienced colleague', 'the precision of the work', 'variety', 'good career prospects', 'working outdoors', 'generous holidays'],
 ['Speaker 2: What do they mention as positive?', 'contact with isolated people', 'a sharpened sense', 'an experienced colleague', 'the precision of the work', 'variety', 'good career prospects', 'working outdoors', 'generous holidays'],
 ['Speaker 3: What do they mention as positive?', 'an experienced colleague', 'a sharpened sense', 'contact with isolated people', 'the precision of the work', 'variety', 'good career prospects', 'working outdoors', 'generous holidays'],
 ['Speaker 4: What do they mention as positive?', 'the precision of the work', 'a sharpened sense', 'contact with isolated people', 'an experienced colleague', 'variety', 'good career prospects', 'working outdoors', 'generous holidays'],
 ['Speaker 5: What do they mention as positive?', 'variety', 'a sharpened sense', 'contact with isolated people', 'an experienced colleague', 'the precision of the work', 'good career prospects', 'working outdoors', 'generous holidays']] });

auf({ test: 2, teil: 'S1', art: 'schreiben', min: 45, w: [220, 260], t: 'Schreiben Teil 1: Essay', p: 'Your class has listened to a radio discussion about how governments could encourage people to protect the environment. You have made these notes:\n\nWays to encourage people to protect the environment\n• higher prices\n• education\n• strict rules\n\nSome opinions expressed in the discussion:\n«People only change when it costs them something.»\n«Children teach their parents to recycle.»\n«If it isn\'t against the law, somebody will always do it.»\n\nWrite an essay discussing two of the ways in your notes. Explain which way is more effective, giving reasons in support of your answer. You may use the opinions, but use your own words as far as possible.', check: ['Genau zwei Punkte behandelt', 'Klar gesagt, was wirksamer ist, und warum', 'Eigene Worte statt der Zitate', 'Mindestens drei anspruchsvolle Strukturen, etwa Inversion, Spaltsatz, Partizip', 'Formell, keine Kurzformen', '220 bis 260 Wörter'], m: 'Most people claim to care about the environment, yet their everyday habits often tell a different story. Governments that wish to close this gap have several instruments at their disposal, of which education and strict rules are among the most frequently discussed.\n\nEducation has the great advantage of working from within. Those who have understood why a wetland matters are likely to protect it even when nobody is watching. Moreover, what children learn at school tends to find its way to the dinner table, so that a single lesson may influence an entire household. Its weakness, however, is time. A pupil who is taught about the climate today will not make important decisions for another twenty years, and it is doubtful whether nature can wait that long.\n\nStrict rules, by contrast, take effect at once. When smoking was banned in restaurants, few people believed that the law would be obeyed, and yet within months the new situation had come to be regarded as normal. What laws can achieve, in other words, is not only to prevent harmful behaviour but also to change our idea of what is acceptable. Admittedly, regulations that are felt to be unfair will provoke resistance, which is why they need to be explained carefully.\n\nOn balance, I believe that clear rules are the more effective of the two, since they apply to everyone and do not depend on goodwill. Education should nevertheless accompany them, for only if people understand a law will they defend it when it is challenged.' });
auf({ test: 2, teil: 'S2', art: 'schreiben', min: 45, w: [220, 260], t: 'Schreiben Teil 2: Kritik (Review)', p: 'You see this announcement on a website:\n\n«Reviews wanted: a series or film that is better, or worse, than its reputation. Describe it briefly, explain why you think its reputation is not deserved, and say who might enjoy it.»\n\nWrite your review.', check: ['Titel, der neugierig macht', 'Nicht die ganze Handlung erzählt', 'Klare Meinung mit Begründung', 'Lebendige Adjektive statt good und bad', 'Empfehlung: für wen?', '220 bis 260 Wörter'], m: 'Much ado about a small hotel\n\nIf the critics are to be believed, "The Last Guest" is the masterpiece of the decade. Having finally watched all eight episodes, I am left wondering whether we saw the same series.\n\nThe premise is undeniably clever. In a remote hotel, cut off by snow, a night porter discovers that one of the guests has been staying there since 1974 without ever having paid. The opening episode is gripping, not least because of the camera, which creeps along the corridors as though it were a guest itself. Marta Olsen, in the leading role, says more with one raised eyebrow than most actors do in an entire scene.\n\nFrom the third episode onwards, however, the plot begins to collapse under the weight of its own secrets. Every door conceals another door, every character has a twin or a past, and the dialogue becomes so mysterious that I suspected the writers of not knowing the answer either. The ending, which I shall not spoil, is less a solution than an apology.\n\nWhy, then, all the praise? I can only assume that viewers have confused slowness with depth. A long silence is not necessarily a meaningful one.\n\nThat said, the series is by no means a waste of time. Anyone who loves beautiful images and does not mind unanswered questions will enjoy it, ideally on a winter evening and in small portions. Those hoping for a proper thriller, on the other hand, would be better off checking in elsewhere.' });
auf({ test: 2, teil: 'S2', art: 'schreiben', min: 45, w: [220, 260], t: 'Schreiben Teil 2: Vorschlag (Proposal)', p: 'The town council has some money to improve life for older residents and has invited local people to send in proposals. In your proposal, describe the present situation, suggest what the money should be spent on and explain how older people and the town as a whole would benefit.', check: ['Titel und Zwischentitel', 'Situation, Vorschlag, Nutzen für beide Gruppen', 'Höflich überzeugend, unpersönlich', 'would, could, might für Pläne', 'Schluss mit klarer Empfehlung', '220 bis 260 Wörter'], m: 'Proposal: A meeting place for all ages\n\nIntroduction\nThis proposal suggests how the available funds could be used to improve the lives of older residents. It draws on conversations with around thirty people over the age of seventy.\n\nThe present situation\nWhile the town offers excellent medical care, there are few places where older people can spend time without having to buy anything. The community centre closed two years ago, and many of those I spoke to admitted that whole days go by without a conversation. At the same time, the former post office in the main square has been standing empty.\n\nRecommendation\nI would therefore propose turning the ground floor of this building into an open meeting place. It should include:\n• a simple café run by volunteers\n• a workshop in which older residents could pass on their skills\n• a quiet room where pupils could be helped with their homework\n\nSince the building already belongs to the town, the money would be needed mainly for a new kitchen and a ramp.\n\nBenefits\nOlder residents would gain company and, just as importantly, the feeling of being needed. Families would profit from the support offered to their children, and shops nearby would welcome the additional visitors. In the long term, the town might even save money, as loneliness has been shown to lead to health problems.\n\nConclusion\nA meeting place of this kind would require a modest investment and serve every generation. I strongly recommend that the council consider it.' });
auf({ test: 2, teil: 'M1', art: 'sprechen', vor: 0, min: 2, t: 'Sprechen Teil 1: Fragen zur Person', p: 'Antworte laut, pro Frage zwei bis drei Sätze:\n1. How do you usually keep in touch with friends who live far away?\n2. What kind of news interests you most?\n3. Is there a skill you would like to learn?\n4. How has the way you spend your free time changed over the years?\n5. What are you looking forward to at the moment?', m: 'Mostly by voice message. We\'re all hopeless at finding a time to talk, so we send each other these long, rambling messages, which I listen to while I\'m cooking.\n\nI\'d say science, because it\'s the one area where the news is occasionally good.\n\nI\'d love to be able to draw. Not to exhibit anything, just to be able to look at something properly.\n\nIt\'s become quieter, I suppose. I used to go out every weekend, whereas now I\'m perfectly content with a walk and a decent meal.\n\nWell, apart from finishing this exam, a week in the mountains with friends. We\'ve been trying to arrange it for three years.' });
auf({ test: 2, teil: 'M2', art: 'sprechen', vor: 0, min: 1, t: 'Sprechen Teil 2: Bilder vergleichen', p: 'Bild A: an elderly couple dancing in a kitchen.\nBild B: a team celebrating in an office at night.\nBild C: a woman alone on a mountain top.\n\nCompare two of the pictures and say what the people might be celebrating, and how long the feeling might last. Sprich eine ganze Minute ohne Pause.', m: 'I\'m going to talk about the couple in the kitchen and the woman on the mountain. At first sight, they could hardly be more different, since one picture is all about being together and the other about being alone. The couple may be celebrating an anniversary, but I\'d rather think that it\'s an ordinary Tuesday and a song they like has just come on the radio. They look completely unselfconscious, as if they\'d done this a thousand times. The woman, by contrast, seems to have achieved something for the first time. She might have been training for months, or perhaps she\'s celebrating the end of a difficult period in her life. As for how long the feeling will last, I suspect hers will be more intense but shorter. By the time she\'s back in the valley, her knees will hurt. The couple\'s happiness is less spectacular, but I imagine it\'ll still be there tomorrow.' });
auf({ test: 2, teil: 'M3', art: 'sprechen', vor: 0, min: 3, t: 'Sprechen Teil 3 und 4: Gemeinsam entscheiden, diskutieren', p: 'Teil 3: Here are some things that influence the decisions we make: family, money, advertising, past mistakes, the opinion of friends. Talk about how strongly each one influences people. Then decide which one has the most lasting effect.\n\nTeil 4:\n1. Is it a good idea to make important decisions quickly?\n2. Do you think young people today have more freedom to choose than their grandparents had?\n3. Some people say that we learn nothing from other people\'s mistakes. Do you agree?', m: 'Where would you like to begin? ... Family, all right. I\'d say its influence is so strong precisely because we don\'t notice it. ... Exactly, we either do what our parents did or the complete opposite. ... What about advertising? Most people claim that it has no effect on them, which I find rather suspicious. ... You\'ve got a point there, but it hardly shapes a whole life. ... Past mistakes, on the other hand, stay with you. ... So it\'s between family and mistakes. If we\'re talking about the most lasting effect, I\'d go for family. Are you happy with that?\n\nIt depends on what\'s at stake. For a job or a flat, a good night\'s sleep never hurts. Having said that, some people think for so long that the decision is made for them.\n\nOn paper, definitely. In practice, having a hundred options can be paralysing. My grandmother had three, and she claims she was never in doubt.\n\nI wouldn\'t go so far as to say nothing. But being told that the plate is hot isn\'t quite the same as touching it.' });
P.tests.push({ t: 'Übungstest 2', auf: T });

// ---------- Zusätzliche Übungen für Use of English ----------
const mehr = a => P.auf.push(a);
mehr({ teil: 'R4', art: 'luecken', punkte: 2, min: 12, t: 'Umformen mit Schlüsselwort 3', x: 'Schreib drei bis sechs Wörter und verändere das Schlüsselwort nicht.', q: [
 ['The film was so boring that we left early. (SUCH) → It was ___ that we left early.', ['such a boring film']],
 ['I haven\'t seen Paul for five years. (LAST) → The ___ Paul was five years ago.', ['last time I saw']],
 ['She can\'t wait to start her new job. (FORWARD) → She is ___ her new job.', ['looking forward to starting', 'looking forward to']],
 ['You\'re not allowed to park here. (SUPPOSED) → You ___ here.', ['are not supposed to park', 'aren\'t supposed to park']],
 ['Someone broke into our house last night. (HAD) → We ___ last night.', ['had our house broken into']],
 ['Perhaps he didn\'t hear the bell. (MAY) → He ___ the bell.', ['may not have heard']],
 ['I regret telling her the truth. (WISH) → I ___ her the truth.', ['wish I had not told', 'wish I hadn\'t told', 'wish that I had not told', 'wish that I hadn\'t told']],
 ['He is not nearly as patient as his brother. (FAR) → His brother is ___ he is.', ['far more patient than']]] });
mehr({ teil: 'R4', art: 'luecken', punkte: 2, min: 12, t: 'Umformen mit Schlüsselwort 4', x: 'Schreib drei bis sechs Wörter und verändere das Schlüsselwort nicht.', q: [
 ['I didn\'t intend to upset you. (INTENTION) → I had ___ you.', ['no intention of upsetting']],
 ['The meeting has been postponed until Monday. (PUT) → They ___ until Monday.', ['have put off the meeting', 'have put the meeting off', 'have put the meeting back']],
 ['It isn\'t necessary for you to come. (NEED) → There is ___ come.', ['no need for you to']],
 ['She started working here ten years ago. (BEEN) → She ___ ten years.', ['has been working here for', 'has been here for']],
 ['They didn\'t tell me the news until this morning. (KEPT) → I was ___ the news until this morning.', ['kept in the dark about']],
 ['As I read more, I became more confused. (THE) → The more ___ I became.', ['I read, the more confused', 'I read the more confused']],
 ['His success surprised nobody. (CAME) → His success ___ nobody.', ['came as a surprise to']],
 ['You can borrow my car if you drive carefully. (LONG) → You can borrow my car ___ carefully.', ['as long as you drive', 'so long as you drive']]] });
mehr({ teil: 'R3', art: 'luecken', min: 10, t: 'Wortbildung: Vorsilben und Nachsilben', x: 'Bilde die passende Form. Prüf immer: Nomen, Verb, Adjektiv oder Adverb? Positiv oder negativ? Mehrzahl?', q: [
 ['There is a severe ___ of nurses. (SHORT)', ['shortage']], ['His behaviour was completely ___ . (CHILD)', ['childish']], ['We were impressed by the ___ of the region. (BEAUTIFUL)', ['beauty']], ['The new rules are open to ___ . (INTERPRET)', ['interpretation']],
 ['She spoke with great ___ . (CONFIDENT)', ['confidence']], ['The two reports are ___ different. (NOTICE)', ['noticeably']], ['It was an ___ mistake. (FORGIVE)', ['unforgivable']], ['They want to ___ the road. (WIDE)', ['widen']],
 ['The ___ of the bridge surprised the engineers. (STRONG)', ['strength']], ['Prices have risen ___ . (DRAMA)', ['dramatically']], ['He apologised for the ___ . (UNDERSTAND)', ['misunderstanding']], ['Your answer is ___ . (SATISFY)', ['unsatisfactory', 'satisfactory']]] });
mehr({ teil: 'R2', art: 'luecken', min: 10, t: 'Open Cloze: typische Fallen', x: 'Ein Wort pro Lücke. Hier geht es um die kleinen Wörter, die in der Prüfung am häufigsten Punkte kosten.', q: [
 ['He left without so ___ as a goodbye.', ['much']], ['___ all her faults, I like her.', ['For', 'Despite']], ['The sooner we leave, ___ better.', ['the']], ['By the ___ we arrived, the shop had closed.', ['time']],
 ['She is by ___ the best player in the team.', ['far']], ['I did it for the ___ of my children.', ['sake']], ['There is more to this ___ meets the eye.', ['than']], ['It was such a long time ago ___ I can hardly remember.', ['that']],
 ['Whatever happens, we must stick ___ the plan.', ['to']], ['They got on like a house ___ fire.', ['on']], ['Rarely ___ I heard such nonsense.', ['have', 'had']], ['He made ___ clear that he disagreed.', ['it']]] });
})(window.INHALT.en);
