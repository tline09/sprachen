// Passt Beispielsätze an: Name und weibliche Formen
(function () {
  let s = JSON.stringify(window.INHALT);
  const R = [[/T, I, M, O/g, 'A, N, J, A'], [/Timo/g, 'Anja'],
    // Spanisch
    [/\b([Ss])oy suizo/g, '$1oy suiza'], [/___ suizo/g, '___ suiza'], [/Nacionalidad: suizo/g, 'Nacionalidad: suiza'], [/([Ss]oy|Eres) vegetariano/g, '$1 vegetariana'], [/ncantado de conocer/g, 'ncantada de conocer'], [/([Ss]oy|Es) alérgico/g, '$1 alérgica'],
    [/([Ee]stoy (?:muy |completamente )?)(cansad|content|nervios|preocupad|sorprendid|orgullos|mojad|ocupad|estresad|enferm|perdid|solter)o(?![a-zá])/g, '$1$2a'], [/((?:[Vv]ivo|[Vv]ives) sol)o/g, '$1a'], [/De niño era tímido/g, 'De niña era tímida'], [/([Cc]uando (?:era|___) niñ)o/g, '$1a'],
    [/tengo novia\|ich habe eine Freundin/g, 'tengo novio|ich habe einen Freund'], [/tengo novia/g, 'tengo novio'], [/([Mm]i novi)a/g, '$1o'], [/Soy informático/g, 'Mi hermano es informático'], [/Profesión: informático/g, 'Profesión: profesora'],
    // Französisch
    [/nchanté(?!e)/g, 'nchantée'], [/végétarien(?!ne)/g, 'végétarienne'], [/([Jj]e suis (?:très |un peu |plutôt |vraiment )?|[Jj]'étais (?:très )?)(désolé|fatigué|surpris|pressé|stressé|allé|resté|occupé|perdu|petit)(?![a-zé(])/g, '$1$2e'], [/([Jj]e suis (?:très )?)content(?!e)/g, '$1contente'], [/([Jj]e suis (?:très )?)nerveux/g, '$1nerveuse'], [/([Jj]e suis (?:très )?)heureux/g, '$1heureuse'], [/([Jj]e suis )fier/g, '$1fière'],
    [/___ allé au marché/g, '___ allée au marché'], [/habite seul(?!e)/g, 'habite seule'], [/habites seul(?!e)/g, 'habites seule'], [/avi de te connaître/g, 'avie de te connaître'], [/j'ai une copine\|ich habe eine Freundin/g, "j'ai un copain|ich habe einen Freund"], [/j'ai une copine/g, "j'ai un copain"], [/([Mm])a copine/g, '$1on copain'], [/Je suis informaticien/g, 'Mon frère est informaticien'], [/Profession : informaticien/g, 'Profession : enseignante'],
    // Deutsch
    [/([Bb]in) Schweizer(?!in|d)/g, '$1 Schweizerin'], [/([Bb]in) Vegetarier(?!in)/g, '$1 Vegetarierin'], [/Mein Beruf: Informatik/g, 'Beruf: Informatik']];
  for (const [a, b] of R) s = s.replace(a, b);
  window.INHALT = JSON.parse(s);
})();
