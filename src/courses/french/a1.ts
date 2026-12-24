import { f } from './types.ts';

// French A1 (CEFR): the basics to introduce yourself, describe and ask simple questions. Original explanations and examples.
export default [
  f('être', 'To be', 'je suis · tu es · il/elle/on est · nous sommes · vous êtes · ils/elles sont', [
    ['Je {suis} étudiant.', 'I am a student.'],
    ['Nous {sommes} en retard.', 'We are late.'],
    ['Elles {sont} contentes.', 'They (women) are happy.'],
  ], { note: 'Jobs and nationalities come without an article after être: je suis médecin (I am a doctor).', wrong: ['ai', 'est', 'êtes'] }),
  f('avoir', 'To have (also age, hunger, cold…)', "j'ai · tu as · il/elle a · nous avons · vous avez · ils/elles ont", [
    ["J'{ai} un chat.", 'I have a cat.'],
    ['Tu {as} quel âge ?', 'How old are you? (literally: what age do you have?)'],
    ['Ils {ont} faim.', 'They are hungry (they have hunger).'],
  ], { note: 'French uses avoir where English uses “to be”: avoir 20 ans (to be 20), avoir faim / soif / froid / chaud / peur.', wrong: ['suis', 'est', 'sont'] }),
  f("le / la / l' / les", 'The (a specific thing, or a thing in general)', "le + masculine · la + feminine · l' before a vowel or silent h · les + plural", [
    ['{Le} livre est sur la table.', 'The book is on the table.'],
    ["J'aime {la} musique.", 'I like music.'],
    ['{Les} enfants jouent.', 'The children are playing.'],
  ], { note: "After aimer, adorer, détester, French keeps the article: j'aime le café (I like coffee).", wrong: ['Un', 'Une', 'Des'] }),
  f('un / une / des', 'A, an, some (things you can count)', 'un + masculine · une + feminine · des + plural', [
    ["J'ai {une} sœur.", 'I have a sister.'],
    ['Il y a {un} problème.', 'There is a problem.'],
    ['Elle achète {des} pommes.', 'She buys (some) apples.'],
  ], { note: 'des has no English equivalent in many sentences, but it cannot be left out in French.', wrong: ['le', 'la', 'les'] }),
  f('-e (feminine)', 'Adjectives agree with the noun: feminine', 'masculine + e (petit → petite) · -eux → -euse · -if → -ive · -er → -ère', [
    ['Ma maison est {petite}.', 'My house is small.'],
    ['Elle est très {heureuse}.', 'She is very happy.'],
    ['Une robe {chère}.', 'An expensive dress.'],
  ], { note: 'Adjectives already ending in -e do not change: un livre rouge, une voiture rouge.', wrong: ['petit', 'heureux', 'cher'] }),
  f('-s (plural)', 'Plural of nouns and adjectives', 'add -s (silent) · -eau → -eaux · -al → -aux', [
    ['Deux {chats} noirs.', 'Two black cats.'],
    ['Les {gâteaux} sont bons.', 'The cakes are good.'],
    ['Les journaux {locaux}.', 'The local newspapers.'],
  ], { note: 'The final -s is not pronounced: you hear the plural in the article (le / les) or with liaison (les‿amis).', wrong: ['chat', 'gâteaus', 'locals'] }),
  f('-er verbs (parler)', 'Present tense of regular -er verbs', 'parl- + -e, -es, -e, -ons, -ez, -ent', [
    ['Je {parle} français.', 'I speak French.'],
    ['Vous {habitez} à Paris ?', 'Do you live in Paris?'],
    ['Nous {mangeons} à midi.', 'We eat at noon.'],
  ], { note: '-e, -es and -ent sound the same: je parle, tu parles, ils parlent. With -ger verbs, nous keeps an e: mangeons.', wrong: ['parlez', 'habitons', 'mangez'] }),
  f('tu / vous', 'You: informal (tu) or polite / plural (vous)', 'tu = one friend, family, a child · vous = a stranger, a boss, or several people', [
    ['Salut Marie, {tu} vas bien ?', 'Hi Marie, are you doing well?'],
    ['Bonjour madame, {vous} désirez ?', 'Good morning madam, what would you like?'],
    ['Les enfants, {vous} venez ?', 'Kids, are you coming?'],
  ], { note: 'When unsure, use vous: the other person may say « on peut se tutoyer » (we can say tu).', wrong: ['il', 'nous', 'on'] }),
  f('ne … pas', 'Negation: not', 'ne + verb + pas · n\' before a vowel', [
    ['Je {ne} parle pas anglais.', "I don't speak English."],
    ["Il n'est {pas} là.", "He isn't here."],
    ['Nous ne mangeons {pas} de viande.', "We don't eat meat."],
  ], { note: 'In everyday speech the ne is often dropped (je sais pas), but write it.', wrong: ['pas', 'non', 'plus'] }),
  f('est-ce que', 'Turns a sentence into a yes/no question', 'Est-ce que + normal sentence ? · Est-ce qu\' before a vowel', [
    ['{Est-ce que} tu aimes le thé ?', 'Do you like tea?'],
    ['{Est-ce qu\'}il travaille ici ?', 'Does he work here?'],
  ], { note: 'Three ways to ask: Tu aimes le thé ? (rising voice) · Est-ce que tu aimes le thé ? · Aimes-tu le thé ? (formal).', wrong: ['Qu\'est-ce que', 'Quand', 'Comment'] }),
  f('où, quand, comment, pourquoi, combien', 'Question words: where, when, how, why, how much/many', 'question word + est-ce que + sentence · or sentence + question word', [
    ['{Où} est la gare ?', 'Where is the station?'],
    ['Tu arrives {quand} ?', 'When are you arriving?'],
    ['{Combien} coûte ce pain ?', 'How much does this bread cost?'],
    ['{Pourquoi} tu pleures ?', 'Why are you crying?'],
  ], { note: 'The answer to pourquoi starts with parce que (because).', wrong: ['Comment', 'Qui', 'Quoi'] }),
  f('au / à la / aux', 'To / at a place (à + le = au, à + les = aux)', 'à + le → au · à + la · à + l\' · à + les → aux · à + city', [
    ['Je vais {au} cinéma.', 'I am going to the cinema.'],
    ['Elle est {à la} plage.', 'She is at the beach.'],
    ['Ils habitent {à} Lyon.', 'They live in Lyon.'],
    ['On va {aux} toilettes.', "We're going to the toilets."],
  ], { note: 'Countries: en + feminine country (en France), au + masculine (au Japon), aux + plural (aux États-Unis).', wrong: ['à le', 'du', 'en'] }),
  f('du / de la / des (from)', 'From, of (de + le = du, de + les = des)', 'de + le → du · de + la · de + l\' · de + les → des · de + city', [
    ['Il revient {du} travail.', 'He is coming back from work.'],
    ['La porte {de la} cuisine.', 'The kitchen door.'],
    ['Je viens {de} Marseille.', 'I come from Marseille.'],
  ], { note: 'French says “the door of the kitchen”: the owner or the whole comes after de.', wrong: ['de le', 'au', 'à la'] }),
  f('il y a', 'There is, there are', 'il y a + noun (singular or plural) · il n\'y a pas de + noun', [
    ['{Il y a} un café en face.', 'There is a café opposite.'],
    ['{Il y a} beaucoup de monde.', 'There are a lot of people.'],
  ], { note: 'Il y a never changes for the plural. With a time, it means “ago”: il y a deux jours (two days ago).', wrong: ['Il est', 'C\'est', 'Il a'] }),
  f('mon / ma / mes', 'My, your, his/her… (possessives)', 'mon/ma/mes · ton/ta/tes · son/sa/ses · notre/nos · votre/vos · leur/leurs', [
    ['C\'est {ma} mère.', 'This is my mother.'],
    ['Voici {mon} frère.', 'Here is my brother.'],
    ['Elle cherche {ses} clés.', 'She is looking for her keys.'],
  ], { note: 'The possessive agrees with the thing owned, not the owner: son vélo = his or her bike. Before a vowel, ma becomes mon: mon amie.', wrong: ['mes', 'sa', 'leur'] }),
  f('ce / cet / cette / ces', 'This, that, these (demonstratives)', 'ce + masculine · cet + masculine before a vowel · cette + feminine · ces + plural', [
    ['{Ce} film est génial.', 'This film is great.'],
    ['{Cette} ville est belle.', 'This town is beautiful.'],
    ['{Cet} homme est mon voisin.', 'That man is my neighbour.'],
  ], { note: 'Add -ci or -là to insist on this one / that one: ce livre-ci, ce livre-là.', wrong: ['Ces', 'Celle', 'Cette'] }),
  f('faire', 'To do, to make (also weather and activities)', 'je fais · tu fais · il fait · nous faisons · vous faites · ils font', [
    ['Qu\'est-ce que tu {fais} ce soir ?', 'What are you doing tonight?'],
    ['Il {fait} beau aujourd\'hui.', 'The weather is nice today.'],
    ['Ils {font} du sport.', 'They do sport.'],
  ], { note: 'Weather uses il fait: il fait chaud, il fait froid. Activities use faire de: faire du vélo, faire de la natation.', wrong: ['est', 'a', 'va'] }),
  f('aller', 'To go (also to feel: ça va)', 'je vais · tu vas · il va · nous allons · vous allez · ils vont', [
    ['Je {vais} à l\'école.', 'I go to school.'],
    ['Comment {allez}-vous ?', 'How are you? (polite)'],
    ['Ils {vont} en Espagne.', 'They are going to Spain.'],
  ], { note: 'Ça va ? — Ça va bien, merci ! is the everyday “How are you? — Fine, thanks”.', wrong: ['sont', 'font', 'ont'] }),
  f('du / de la / de l\' (some)', 'Some (an amount of something you cannot count)', 'du + masculine · de la + feminine · de l\' before a vowel', [
    ['Je bois {du} café le matin.', 'I drink coffee in the morning.'],
    ['Tu veux {de la} soupe ?', 'Would you like some soup?'],
    ['Il faut {de l\'}eau.', 'We need water.'],
  ], { note: 'English often says nothing (“I drink coffee”), French needs the partitive.', wrong: ['le', 'un', 'des'] }),
  f('pas de', 'Not any: after a negation, un / une / du / des become de', 'ne + verb + pas de (d\') + noun', [
    ['Je n\'ai pas {de} voiture.', "I don't have a car."],
    ['Il ne boit pas {d\'}alcool.', "He doesn't drink alcohol."],
  ], { note: 'Only after a negation, and not with être: ce n\'est pas un problème.', wrong: ['une', 'du', 'des'] }),
  f('vouloir / pouvoir', 'To want / to be able to (+ infinitive)', 'je veux, tu veux, il veut, nous voulons, vous voulez, ils veulent · je peux, tu peux, il peut, nous pouvons, vous pouvez, ils peuvent', [
    ['Je {veux} partir.', 'I want to leave.'],
    ['Tu {peux} m\'aider ?', 'Can you help me?'],
    ['Nous {pouvons} venir demain.', 'We can come tomorrow.'],
  ], { note: 'The verb after them stays in the infinitive: je veux manger.', wrong: ['veut', 'peut', 'voulons'] }),
  f('Il est … heures', 'Telling the time', 'Il est + number + heure(s) · et quart · et demie · moins le quart', [
    ['Il est trois {heures}.', "It's three o'clock."],
    ['Il est huit heures et {demie}.', "It's half past eight."],
    ['Il est midi moins le {quart}.', "It's a quarter to twelve."],
  ], { note: 'Timetables use 24 hours: le train part à 18 h 30.', wrong: ['heure', 'demi', 'quatre'] }),
  f('sur, sous, dans, devant, derrière', 'On, under, in, in front of, behind', 'preposition + noun with its article', [
    ['Le chat dort {sous} la table.', 'The cat is sleeping under the table.'],
    ['Les clés sont {dans} mon sac.', 'The keys are in my bag.'],
    ['Je t\'attends {devant} la gare.', "I'll wait for you in front of the station."],
  ], { note: 'À côté de (next to), en face de (opposite) and près de (near) take de: à côté de la banque.', wrong: ['sur', 'derrière', 'entre'] }),
];
