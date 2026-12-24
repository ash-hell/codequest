import { f } from './types.ts';

// French A2 (CEFR): talking about the past and the future, pronouns, comparisons. Original explanations and examples.
export default [
  f('aller + infinitive', 'Near future: going to do', 'aller (present) + infinitive', [
    ['Je {vais} partir demain.', "I'm going to leave tomorrow."],
    ['Il va {pleuvoir}.', "It's going to rain."],
    ['Nous {allons} manger au restaurant.', "We're going to eat at the restaurant."],
  ], { note: 'The most common way to talk about the future in speech.', wrong: ['suis', 'avons', 'pleut'] }),
  f('passé composé with avoir', 'Past: a finished action (did / have done)', 'avoir (present) + past participle: parlé, fini, vendu', [
    ["J'{ai} mangé une pizza.", 'I ate a pizza.'],
    ['Nous avons {fini} le travail.', 'We have finished the work.'],
    ['Elle a {vendu} sa voiture.', 'She sold her car.'],
  ], { note: '-er → -é (parler → parlé), -ir → -i (finir → fini), -re → -u (vendre → vendu).', wrong: ['suis', 'finir', 'vend'] }),
  f('passé composé with être', 'Past of movement verbs and reflexive verbs', 'être + past participle, which agrees like an adjective: elle est allée', [
    ['Je {suis} allé au marché.', 'I went to the market.'],
    ['Elle est {arrivée} hier.', 'She arrived yesterday.'],
    ['Ils sont {partis} tôt.', 'They left early.'],
  ], { note: 'About fifteen verbs take être: aller, venir, arriver, partir, entrer, sortir, monter, descendre, naître, mourir, rester, tomber, retourner… and every reflexive verb (je me suis levé).', wrong: ['ai', 'arrivé', 'parti'] }),
  f('fait, pris, vu, eu, été', 'Irregular past participles', 'faire → fait · prendre → pris · voir → vu · avoir → eu · être → été · boire → bu · lire → lu', [
    ["J'ai {fait} les courses.", 'I did the shopping.'],
    ['Tu as {pris} ton parapluie ?', 'Did you take your umbrella?'],
    ['Nous avons {vu} un bon film.', 'We saw a good film.'],
  ], { wrong: ['faire', 'prendu', 'voyé'] }),
  f('se lever', 'Reflexive verbs: an action done to yourself', 'me, te, se, nous, vous, se + verb', [
    ['Je {me} lève à sept heures.', 'I get up at seven.'],
    ['Tu {te} couches tard.', 'You go to bed late.'],
    ['Nous {nous} promenons au parc.', 'We go for a walk in the park.'],
  ], { note: 'Daily routine verbs are often reflexive: se réveiller, se laver, s\'habiller, se dépêcher.', wrong: ['se', 'te', 'me'] }),
  f('imparfait', 'Past: descriptions and habits (was doing, used to do)', 'nous form of the present without -ons + -ais, -ais, -ait, -ions, -iez, -aient', [
    ['Quand j\'étais petit, je {jouais} au foot.', 'When I was little, I used to play football.'],
    ['Il {faisait} froid ce jour-là.', 'It was cold that day.'],
    ['Nous {habitions} à Nice.', 'We used to live in Nice.'],
  ], { note: 'Only être is irregular: j\'étais, tu étais, il était…', wrong: ['ai joué', 'a fait', 'habitons'] }),
  f('imparfait or passé composé', 'Background (imparfait) and event (passé composé)', 'the scene, an action in progress → imparfait · what happened, once → passé composé', [
    ['Je dormais quand le téléphone {a sonné}.', 'I was sleeping when the phone rang.'],
    ['Il {pleuvait} quand nous sommes sortis.', 'It was raining when we went out.'],
  ], { note: 'Think of a film: the imparfait sets the scene, the passé composé is what happens in it.', wrong: ['sonnait', 'a plu', 'sonne'] }),
  f('le / la / les (him, her, it, them)', 'Direct object pronouns', 'before the verb: je le vois · l\' before a vowel · in the passé composé, before avoir: je l\'ai vu', [
    ['Ce livre ? Je {le} lis.', "That book? I'm reading it."],
    ['Marie ? Je {la} connais bien.', 'Marie? I know her well.'],
    ['Les clés ? Je {les} cherche.', "The keys? I'm looking for them."],
  ], { wrong: ['lui', 'leur', 'en'] }),
  f('lui / leur', 'Indirect object pronouns: to him, to her, to them', 'verbs with à + person (parler à, téléphoner à, donner à) · before the verb', [
    ['Je {lui} téléphone ce soir.', "I'll phone him tonight."],
    ['Tu {leur} as dit la vérité ?', 'Did you tell them the truth?'],
  ], { note: 'lui is both “to him” and “to her”.', wrong: ['le', 'la', 'les'] }),
  f('y', 'There (replaces à + a place)', 'y before the verb: j\'y vais', [
    ['Paris ? J\'{y} vais en mai.', "Paris? I'm going there in May."],
    ['Tu vas à la piscine ? — Oui, j\'{y} vais.', 'Are you going to the pool? — Yes, I am going (there).'],
  ], { note: 'With aller, y cannot be left out: « Oui, je vais » is not correct.', wrong: ['en', 'le', 'lui'] }),
  f('en', 'Some, of it, of them (replaces de + noun or a quantity)', 'en before the verb · keep the number at the end: j\'en ai deux', [
    ['Du pain ? J\'{en} achète tous les jours.', 'Bread? I buy some every day.'],
    ['Des enfants ? Elle {en} a trois.', 'Children? She has three (of them).'],
  ], { wrong: ['y', 'le', 'les'] }),
  f('plus … que / moins … que / aussi … que', 'Comparing: more, less, as … as', 'plus / moins / aussi + adjective + que · bon → meilleur', [
    ['Paul est {plus} grand que moi.', 'Paul is taller than me.'],
    ['Ce café est {meilleur} que l\'autre.', 'This coffee is better than the other one.'],
    ['Elle est aussi rapide {que} son frère.', 'She is as fast as her brother.'],
  ], { note: 'Never “plus bon”: say meilleur (better). For adverbs, bien → mieux: il chante mieux.', wrong: ['plus bon', 'comme', 'très'] }),
  f('le plus / le moins', 'Superlative: the most, the least', 'le / la / les + plus / moins + adjective (+ de) · le meilleur', [
    ['C\'est la ville {la plus} belle du pays.', "It's the most beautiful town in the country."],
    ['C\'est {le meilleur} restaurant du quartier.', "It's the best restaurant in the area."],
  ], { wrong: ['plus', 'le plus bon', 'très'] }),
  f('imperative', 'Giving orders and advice', 'tu, nous, vous form of the present without the subject · -er verbs drop the s of tu: parle !', [
    ['{Ferme} la porte, s\'il te plaît.', 'Close the door, please.'],
    ['{Venez} avec nous !', 'Come with us!'],
    ['{Allons} au cinéma.', "Let's go to the cinema."],
  ], { note: 'Être and avoir are irregular: sois sage ! (be good) · n\'aie pas peur ! (don\'t be afraid).', wrong: ['Fermes', 'Vous venez', 'Aller'] }),
  f('qui / que', 'Relative pronouns: who, which, that', 'qui = subject of the next verb · que (qu\') = object', [
    ['La femme {qui} parle est ma prof.', 'The woman who is speaking is my teacher.'],
    ['Le film {que} j\'ai vu était long.', 'The film (that) I saw was long.'],
  ], { note: 'English often drops “that”; French never drops que.', wrong: ['quoi', 'dont', 'où'] }),
  f('depuis / il y a', 'For / since (still true) and ago (finished)', 'present + depuis + duration or date · passé composé + il y a + duration', [
    ["J'habite ici {depuis} trois ans.", "I have lived here for three years."],
    ['Il est parti {il y a} une heure.', 'He left an hour ago.'],
  ], { note: 'Depuis + present: the action is still going on, where English uses “have been”.', wrong: ['pendant', 'pour', 'dans'] }),
  f('devoir', 'Must, to have to (+ infinitive)', 'je dois · tu dois · il doit · nous devons · vous devez · ils doivent', [
    ['Je {dois} travailler demain.', 'I have to work tomorrow.'],
    ['Vous {devez} réserver.', 'You must book.'],
  ], { note: 'Il faut + infinitive says the same thing in general: il faut réserver.', wrong: ['doit', 'devons', 'doivent'] }),
  f('venir de + infinitive', 'Recent past: have just done', 'venir (present) + de + infinitive', [
    ['Je {viens} d\'arriver.', "I've just arrived."],
    ['Le train vient {de} partir.', 'The train has just left.'],
  ], { wrong: ['vais', 'à', 'pour'] }),
  f('futur simple', 'Future: will do', 'infinitive + -ai, -as, -a, -ons, -ez, -ont · irregular stems: être → ser-, avoir → aur-, aller → ir-, faire → fer-', [
    ['Demain, il {fera} beau.', 'Tomorrow the weather will be nice.'],
    ['Nous {partirons} en juillet.', 'We will leave in July.'],
    ['Je t\'{appellerai} ce soir.', "I'll call you tonight."],
  ], { note: 'Aller + infinitive is more common in speech; the futur simple is used for plans further away and in writing.', wrong: ['fait', 'partons', 'appelle'] }),
  f('je voudrais', 'Polite requests (conditional)', 'je voudrais · j\'aimerais · pourriez-vous… ?', [
    ['Je {voudrais} un café, s\'il vous plaît.', "I'd like a coffee, please."],
    ['{Pourriez}-vous répéter ?', 'Could you repeat that?'],
  ], { note: 'Je veux sounds demanding in a shop or a restaurant: say je voudrais.', wrong: ['voudrons', 'Pourrons', 'veut'] }),
];
