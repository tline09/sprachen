// Einstieg für Timo: Zahlen und die wichtigsten Verben. Nur auf der Hauptseite geladen. Zeile: Wort | Deutsch | Beispielsatz
(function (E, F) {
const vor = (N, gruppe, themen) => {
  N.themen.unshift(...themen); N.gruppen.unshift({ t: 'Ganz am Anfang', d: 'Zahlen und die wichtigsten Verben', ids: gruppe });
  N.gruppen.forEach((g, i) => { if (i) g.ids = g.ids.filter(x => !gruppe.includes(x)); });
  N.gruppen = N.gruppen.filter(g => g.ids.length);
};
// Die Zahlen haben jetzt eigene Themen
const ohneZahlen = (N, raus) => { const z = N.themen.find(t => t.id === 'zeit'); z.t = 'Uhrzeit und Tage'; z.w = '\n' + z.w.trim().split('\n').filter(x => !raus.includes(x.split('|')[0])).join('\n'); };
ohneZahlen(E, ['uno, dos, tres', 'cuatro, cinco, seis', 'siete, ocho, nueve, diez', 'veinte', 'cien']);
ohneZahlen(F, ['un, deux, trois', 'quatre, cinq, six', 'sept, huit, neuf, dix', 'vingt', 'septante', 'soixante-dix', 'nonante', 'cent']);

vor(E, ['verb1', 'zahl1', 'zahl2', 'verb2', 'zahl3', 'verben'], [
{ id: 'verb1', t: 'Die 10 wichtigsten Verben', w: `
soy|ich bin (wer, woher)|Soy de Suiza.
eres|du bist (wer, woher)|¿Eres de Colombia?
estoy|ich bin (wo, wie es geht)|Estoy en casa.
estás|du bist (wo, wie es geht)|¿Cómo estás?
tengo|ich habe|Tengo hambre.
tienes|du hast|¿Tienes tiempo?
voy|ich gehe, ich fahre|Voy a la playa.
vas|du gehst, du fährst|¿Adónde vas?
quiero|ich möchte, ich will|Quiero un café.
quieres|du möchtest, du willst|¿Quieres agua?
puedo|ich kann, ich darf|¿Puedo pagar aquí?
puedes|du kannst, du darfst|¿Puedes ayudarme?
hago|ich mache|Hago deporte.
haces|du machst|¿Qué haces?
me gusta|mir gefällt, ich mag|Me gusta la música.
¿te gusta?|gefällt es dir? magst du es?|¿Te gusta el café?
necesito|ich brauche|Necesito ayuda.
necesitas|du brauchst|¿Necesitas algo?
hablo|ich spreche|Hablo alemán.
hablas|du sprichst|¿Hablas inglés?`,
 q: ['¿Cómo estás hoy?', '¿Qué quieres comer?', '¿Te gusta viajar?', '¿Tienes tiempo mañana?'] },
{ id: 'zahl1', t: 'Zahlen von 0 bis 10', w: `
cero|null (0)|Cero problemas.
uno|eins (1)|Quiero uno, por favor.
dos|zwei (2)|Dos cafés, por favor.
tres|drei (3)|Tengo tres hermanos.
cuatro|vier (4)|Somos cuatro.
cinco|fünf (5)|Cinco minutos, por favor.
seis|sechs (6)|Son las seis.
siete|sieben (7)|La semana tiene siete días.
ocho|acht (8)|Trabajo ocho horas.
nueve|neun (9)|El bus sale a las nueve.
diez|zehn (10)|Cuesta diez dólares.`,
 q: ['Cuenta del uno al diez.', '¿Cuántos hermanos tienes?', '¿Cuál es tu número de teléfono?', '¿Cuántas personas hay aquí?'] },
{ id: 'zahl2', t: 'Zahlen von 11 bis 100', w: `
once|elf (11)|Son las once.
doce|zwölf (12)|El año tiene doce meses.
trece|dreizehn (13)|Mi habitación es la trece.
catorce|vierzehn (14)|Me quedo catorce días.
quince|fünfzehn (15)|Espera quince minutos.
dieciséis|sechzehn (16)|Ella tiene dieciséis años.
diecisiete|siebzehn (17)|Hay diecisiete personas.
dieciocho|achtzehn (18)|Él tiene dieciocho años.
diecinueve|neunzehn (19)|Hoy es diecinueve de mayo.
veinte|zwanzig (20)|Tengo veinte minutos.
veintiuno|einundzwanzig (21)|Tengo la mesa veintiuno.
treinta|dreissig (30)|Tengo treinta años.
treinta y cinco|fünfunddreissig (35)|Tengo treinta y cinco años.
cuarenta|vierzig (40)|Son cuarenta kilómetros.
cincuenta|fünfzig (50)|Cuesta cincuenta pesos.
sesenta|sechzig (60)|Una hora tiene sesenta minutos.
setenta|siebzig (70)|Mi papá tiene setenta años.
ochenta|achtzig (80)|El libro tiene ochenta páginas.
noventa|neunzig (90)|El partido dura noventa minutos.
cien|hundert (100)|Hay cien personas.`,
 q: ['¿Cuántos años tienes?', '¿Cuántos minutos tiene una hora?', 'Cuenta de diez en diez hasta cien.', '¿En qué año naciste?'] },
{ id: 'verb2', t: 'Zehn weitere Verben', w: `
me llamo|ich heisse|Me llamo Timo.
¿cómo te llamas?|wie heisst du?|Hola, ¿cómo te llamas?
vivo|ich wohne, ich lebe|Vivo cerca de Berna.
vives|du wohnst, du lebst|¿Dónde vives?
trabajo|ich arbeite|Trabajo en una oficina.
trabajas|du arbeitest|¿Dónde trabajas?
entiendo|ich verstehe|No entiendo.
entiendes|du verstehst|¿Me entiendes?
sé|ich weiss|No sé.
sabes|du weisst|¿Sabes dónde está el baño?
como|ich esse|No como carne.
comes|du isst|¿Qué comes?
tomo|ich nehme, ich trinke|Tomo un jugo.
tomas|du nimmst, du trinkst|¿Tomas café?
vengo|ich komme|Vengo de Suiza.
vienes|du kommst|¿Vienes mañana?
veo|ich sehe|Veo el mar.
ves|du siehst|¿Ves la montaña?
digo|ich sage|¿Cómo digo eso en español?
dices|du sagst|¿Qué dices?`,
 q: ['¿Cómo te llamas?', '¿Dónde vives?', '¿Dónde trabajas?', '¿Qué comes en la mañana?'] },
{ id: 'zahl3', t: 'Grosse Zahlen und Preise', w: `
ciento uno|hunderteins (101)|La habitación ciento uno.
doscientos|zweihundert (200)|Son doscientos gramos.
quinientos|fünfhundert (500)|Cuesta quinientos pesos.
setecientos|siebenhundert (700)|Hay setecientos libros.
novecientos|neunhundert (900)|Son novecientos metros.
mil|tausend (1000)|Mil gracias.
dos mil|zweitausend (2000)|Cuesta dos mil pesos.
diez mil|zehntausend (10 000)|Son diez mil pesos.
cien mil|hunderttausend (100 000)|El hotel cuesta cien mil pesos.
un millón|eine Million|Vive un millón de personas aquí.
el número|die Zahl, die Nummer|¿Cuál es tu número?
el precio|der Preis|El precio es muy bueno.
primero|zuerst; erster|Primero, un café.
segundo|zweiter|Vivo en el segundo piso.
la mitad|die Hälfte|Quiero la mitad.
el doble|das Doppelte|Cuesta el doble.`,
 q: ['¿Cuánto cuesta un café en Suiza?', '¿Cuánto cuesta tu apartamento?', '¿En qué piso vives?', '¿Cuántas personas viven en Berna?'] }]);

vor(F, ['verb1', 'zahl1', 'zahl2', 'verb2', 'zahl3', 'verben'], [
{ id: 'verb1', t: 'Die 10 wichtigsten Verben', w: `
je suis|ich bin|Je suis suisse.
tu es|du bist|Tu es prêt ?
j'ai|ich habe|J'ai faim.
tu as|du hast|Tu as le temps ?
je vais|ich gehe, ich fahre|Je vais à la gare.
tu vas|du gehst, du fährst|Tu vas où ?
je fais|ich mache|Je fais du sport.
tu fais|du machst|Tu fais quoi ?
je veux|ich will|Je veux un café.
tu veux|du willst, du möchtest|Tu veux de l'eau ?
je peux|ich kann, ich darf|Je peux payer ici ?
tu peux|du kannst, du darfst|Tu peux m'aider ?
je dois|ich muss|Je dois partir.
tu dois|du musst|Tu dois travailler ?
j'aime|ich mag, ich liebe|J'aime la musique.
tu aimes|du magst, du liebst|Tu aimes le fromage ?
je parle|ich spreche|Je parle allemand.
tu parles|du sprichst|Tu parles anglais ?
je prends|ich nehme|Je prends le train.
tu prends|du nimmst|Tu prends un dessert ?`,
 q: ['Tu vas bien ?', 'Tu veux manger quoi ?', 'Tu aimes voyager ?', 'Tu as le temps demain ?'] },
{ id: 'zahl1', t: 'Zahlen von 0 bis 10', w: `
zéro|null (0)|Zéro problème.
un|eins (1)|Un café, s'il vous plaît.
deux|zwei (2)|Deux billets, s'il vous plaît.
trois|drei (3)|J'ai trois frères.
quatre|vier (4)|Nous sommes quatre.
cinq|fünf (5)|Cinq minutes, s'il te plaît.
six|sechs (6)|Il est six heures.
sept|sieben (7)|La semaine a sept jours.
huit|acht (8)|Je travaille huit heures.
neuf|neun (9)|Le train part à neuf heures.
dix|zehn (10)|Ça coûte dix francs.`,
 q: ['Compte de un à dix.', 'Tu as combien de frères et sœurs ?', 'Quel est ton numéro de téléphone ?', 'Vous êtes combien ?'] },
{ id: 'zahl2', t: 'Zahlen von 11 bis 100', w: `
onze|elf (11)|Il est onze heures.
douze|zwölf (12)|Une année a douze mois.
treize|dreizehn (13)|C'est la chambre treize.
quatorze|vierzehn (14)|Je reste quatorze jours.
quinze|fünfzehn (15)|Attends quinze minutes.
seize|sechzehn (16)|Elle a seize ans.
dix-sept|siebzehn (17)|Il y a dix-sept personnes.
dix-huit|achtzehn (18)|Il a dix-huit ans.
dix-neuf|neunzehn (19)|On est le dix-neuf mai.
vingt|zwanzig (20)|Ça coûte vingt francs.
vingt et un|einundzwanzig (21)|C'est la table vingt et un.
trente|dreissig (30)|J'ai trente ans.
trente-cinq|fünfunddreissig (35)|J'ai trente-cinq ans.
quarante|vierzig (40)|C'est à quarante kilomètres.
cinquante|fünfzig (50)|Ça fait cinquante francs.
soixante|sechzig (60)|Une heure a soixante minutes.
septante|siebzig (70, Schweiz)|En Suisse, on dit septante.
soixante-dix|siebzig (70, Frankreich)|En France, on dit soixante-dix.
quatre-vingts|achtzig (80)|Le livre a quatre-vingts pages.
nonante|neunzig (90, Schweiz)|Ça fait nonante francs.
quatre-vingt-dix|neunzig (90, Frankreich)|Le match dure quatre-vingt-dix minutes.
cent|hundert (100)|Il y a cent personnes.`,
 q: ['Tu as quel âge ?', 'Une heure a combien de minutes ?', 'Compte de dix en dix jusqu\'à cent.', 'Tu es né en quelle année ?'] },
{ id: 'verb2', t: 'Zehn weitere Verben', w: `
je m'appelle|ich heisse|Je m'appelle Timo.
tu t'appelles comment ?|wie heisst du?|Salut, tu t'appelles comment ?
j'habite|ich wohne|J'habite près de Berne.
tu habites|du wohnst|Tu habites où ?
je travaille|ich arbeite|Je travaille dans un bureau.
tu travailles|du arbeitest|Tu travailles où ?
je comprends|ich verstehe|Je ne comprends pas.
tu comprends|du verstehst|Tu comprends ?
je sais|ich weiss|Je ne sais pas.
tu sais|du weisst|Tu sais où sont les toilettes ?
je mange|ich esse|Je ne mange pas de viande.
tu manges|du isst|Tu manges quoi ?
je bois|ich trinke|Je bois un thé.
tu bois|du trinkst|Tu bois du café ?
je viens|ich komme|Je viens de Suisse.
tu viens|du kommst|Tu viens demain ?
je vois|ich sehe|Je vois le lac.
tu vois|du siehst|Tu vois la montagne ?
je dis|ich sage|Je dis bonjour.
tu dis|du sagst|Tu dis quoi ?`,
 q: ['Tu t\'appelles comment ?', 'Tu habites où ?', 'Tu travailles où ?', 'Tu manges quoi le matin ?'] },
{ id: 'zahl3', t: 'Grosse Zahlen und Preise', w: `
cent un|hunderteins (101)|La chambre cent un.
deux cents|zweihundert (200)|Deux cents grammes, s'il vous plaît.
cinq cents|fünfhundert (500)|Ça coûte cinq cents francs.
mille|tausend (1000)|Mille mercis !
deux mille|zweitausend (2000)|Ça coûte deux mille francs.
dix mille|zehntausend (10 000)|Il y a dix mille habitants.
cent mille|hunderttausend (100 000)|La ville a cent mille habitants.
un million|eine Million|Un million de personnes habitent ici.
le numéro|die Nummer|Quel est ton numéro ?
le prix|der Preis|Le prix est correct.
premier|erster|C'est mon premier cours.
deuxième|zweiter|J'habite au deuxième étage.
la moitié|die Hälfte|Je prends la moitié.
le double|das Doppelte|Ça coûte le double.`,
 q: ['Un café coûte combien en Suisse ?', 'Tu habites à quel étage ?', 'Il y a combien d\'habitants à Berne ?', 'Ton billet de train coûte combien ?'] }]);

E.grammatik.unshift({ id: 'verben10', t: 'Die 10 wichtigsten Verben auf einen Blick', p: 'Lerne zuerst «ich» und «du». In Kolumbien brauchst du oft «usted» (Sie), das ist die gleiche Form wie bei er und sie. Das Wort für ich, du oder er lässt man meistens weg.', tab: [['', 'ich', 'du', 'er, sie, Sie', 'wir', 'sie, ihr'], ['sein (wer)', 'soy', 'eres', 'es', 'somos', 'son'], ['sein (wo, wie)', 'estoy', 'estás', 'está', 'estamos', 'están'], ['haben', 'tengo', 'tienes', 'tiene', 'tenemos', 'tienen'], ['gehen', 'voy', 'vas', 'va', 'vamos', 'van'], ['wollen', 'quiero', 'quieres', 'quiere', 'queremos', 'quieren'], ['können', 'puedo', 'puedes', 'puede', 'podemos', 'pueden'], ['machen', 'hago', 'haces', 'hace', 'hacemos', 'hacen'], ['brauchen', 'necesito', 'necesitas', 'necesita', 'necesitamos', 'necesitan'], ['sprechen', 'hablo', 'hablas', 'habla', 'hablamos', 'hablan'], ['mögen', 'me gusta', 'te gusta', 'le gusta', 'nos gusta', 'les gusta']], ex: [['Yo ___ de Suiza.', 'soy', 'estoy', 'tengo'], ['¿Cómo ___ tú?', 'estás', 'eres', 'está'], ['Yo ___ hambre.', 'tengo', 'soy', 'tiene'], ['¿Tú ___ un café?', 'quieres', 'quiero', 'quiere'], ['Nosotros ___ a la playa.', 'vamos', 'van', 'voy'], ['Yo no ___ ir hoy.', 'puedo', 'puede', 'puedes'], ['¿Qué ___ tú mañana?', 'haces', 'hago', 'hace'], ['Señor, ¿usted ___ inglés?', 'habla', 'hablas', 'hablo']] });
F.grammatik.unshift({ id: 'verben10', t: 'Die 10 wichtigsten Verben auf einen Blick', p: 'Lerne zuerst «je» und «tu», dann «vous» für Sie und ihr. Für «wir» sagt man im Alltag meistens «on», mit der gleichen Form wie bei er und sie.', tab: [['', 'je', 'tu', 'il, elle, on', 'nous', 'vous', 'ils, elles'], ['sein', 'suis', 'es', 'est', 'sommes', 'êtes', 'sont'], ['haben', "j'ai", 'as', 'a', 'avons', 'avez', 'ont'], ['gehen', 'vais', 'vas', 'va', 'allons', 'allez', 'vont'], ['machen', 'fais', 'fais', 'fait', 'faisons', 'faites', 'font'], ['wollen', 'veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'], ['können', 'peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'], ['müssen', 'dois', 'dois', 'doit', 'devons', 'devez', 'doivent'], ['mögen', "j'aime", 'aimes', 'aime', 'aimons', 'aimez', 'aiment'], ['sprechen', 'parle', 'parles', 'parle', 'parlons', 'parlez', 'parlent'], ['nehmen', 'prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent']], ex: [['Je ___ suisse.', 'suis', 'es', 'ai'], ['Tu ___ faim ?', 'as', 'es', 'a'], ['Je ___ à Berne en train.', 'vais', 'va', 'vas'], ['Tu ___ un café ?', 'veux', 'veut', 'voulez'], ['Vous ___ anglais ?', 'parlez', 'parles', 'parle'], ['On ___ au cinéma ?', 'va', 'allons', 'vont'], ['Je ___ travailler demain.', 'dois', 'doit', 'devez'], ['Vous ___ m\'aider ?', 'pouvez', 'peux', 'peuvent']] });
})(window.INHALT.es, window.INHALT.fr);
