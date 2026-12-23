import { g } from './types.ts';

// JLPT N3, in the order of the user's sheet. Explanations and examples are original.
export default [
  g('がち', 'gachi', 'Tend to, be prone to (often something bad)', 'V-stem / N + がち', [
    ['冬は風邪をひき{がち}です。', 'In winter I tend to catch colds.'],
    ['この時計は遅れ{がち}だ。', 'This clock tends to run slow.'],
  ]),
  g('きれる / きれない', 'kireru / kirenai', 'Be able / unable to do completely', 'V-stem + きれる / きれない', [
    ['こんなにたくさん食べ{きれません}。', 'I can’t eat all of this.'],
    ['星が多すぎて数え{きれない}。', 'There are too many stars to count.'],
  ]),
  g('っこない', 'kkonai', 'No way that, absolutely cannot (casual)', 'V-stem + っこない', [
    ['そんな難しい問題、わかり{っこない}よ。', 'There’s no way I can understand such a hard question.'],
    ['一日で終わり{っこない}。', 'No way it’ll be finished in a day.'],
  ]),
  g('しだい', 'shidai', 'As soon as', 'V-stem + 次第', [
    ['準備ができ{次第}、出発します。', 'We’ll leave as soon as we’re ready.'],
    ['結果がわかり{次第}、ご連絡します。', 'I’ll contact you as soon as the results are known.'],
  ], { note: 'Formal; the second clause is a request or an intention, not a past fact.' }),
  g('ようがない', 'you ga nai', 'There is no way to', 'V-stem + ようがない', [
    ['住所がわからないので、連絡し{ようがない}。', 'I don’t know the address, so there’s no way to contact them.'],
    ['壊れすぎて、直し{ようがない}。', 'It’s too broken; there’s no way to fix it.'],
  ]),
  g('だらけ', 'darake', 'Full of, covered in (something unpleasant)', 'N + だらけ', [
    ['子どもは泥{だらけ}で帰ってきた。', 'The child came home covered in mud.'],
    ['この作文は間違い{だらけ}だ。', 'This essay is full of mistakes.'],
  ]),
  g('どころか', 'dokoro ka', 'Far from, let alone', 'N / plain form + どころか', [
    ['貯金{どころか}、借金がある。', 'Far from having savings, I’m in debt.'],
    ['漢字{どころか}、ひらがなも読めない。', 'I can’t even read hiragana, let alone kanji.'],
  ]),
  g('はもとより / はもちろん', 'wa moto yori / wa mochiron', 'Not only … (obviously) but also', 'N + はもちろん / はもとより … も', [
    ['この店は味{はもちろん}、サービスもいい。', 'This place has good food of course, and good service too.'],
    ['この歌は子ども{はもとより}、大人にも人気がある。', 'This song is popular with adults, not to mention children.'],
  ], { note: 'もとより is the more formal of the two.' }),
  g('一方だ', 'ippou da', 'Keep on (getting more and more)', 'V (dict.) + 一方だ', [
    ['物価は上がる{一方だ}。', 'Prices just keep rising.'],
    ['彼の病気は悪くなる{一方だ}。', 'His illness keeps getting worse.'],
  ]),
  g('から〜にかけて', 'kara … ni kakete', 'From … through … (a span, roughly)', 'N から N にかけて', [
    ['今夜から明日の朝{にかけて}、雪が降るでしょう。', 'It will snow from tonight through tomorrow morning.'],
    ['関東から東北{にかけて}地震があった。', 'There was an earthquake from Kanto across to Tohoku.'],
  ], { note: 'Vaguer than から〜まで: the limits are approximate.' }),
  g('かわりに', 'kawari ni', 'Instead of; in exchange for', 'N の / V + かわりに', [
    ['母の{かわりに}私が行きます。', 'I’ll go instead of my mother.'],
    ['英語を教える{かわりに}、日本語を教えてもらう。', 'In exchange for teaching English, I get taught Japanese.'],
  ]),
  g('こそ', 'koso', 'Precisely, it is X that (emphasis)', 'N + こそ', [
    ['今年{こそ}合格したい。', 'This year, for sure, I want to pass.'],
    ['こちら{こそ}よろしくお願いします。', 'It is I who should be thanking you (likewise).'],
  ]),
  g('くせに', 'kuse ni', 'Even though (criticism)', 'Plain form + くせに (N の / A-na な)', [
    ['知っている{くせに}、教えてくれない。', 'He knows, yet he won’t tell me.'],
    ['子どもの{くせに}生意気だ。', 'He’s cheeky for a child.'],
  ], { note: 'Like のに but blaming someone; not used about oneself.' }),
  g('もの / もん', 'mono / mon', 'Because (excuse, casual)', 'Plain form + もの / もん (often だって … もん)', [
    ['だって、知らなかったんだ{もん}。', 'But I didn’t know!'],
    ['行きたくないよ。疲れている{もの}。', 'I don’t want to go. I’m tired, that’s why.'],
  ]),
  g('ながらも', 'nagara mo', 'Although, while', 'V-stem / A-い / N + ながらも', [
    ['狭い{ながらも}、住みやすい部屋だ。', 'Although it’s small, it’s a comfortable room.'],
    ['悪いと知り{ながらも}、うそをついた。', 'Even though I knew it was wrong, I lied.'],
  ]),
  g('に限って', 'ni kagitte', 'Of all times, only when; X would never …', 'N + に限って', [
    ['急いでいる時{に限って}、電車が遅れる。', 'The train is always late precisely when I’m in a hurry.'],
    ['うちの子{に限って}、そんなことはしない。', 'My child, of all people, would never do that.'],
  ]),
  g('に関して', 'ni kanshite', 'About, concerning (formal)', 'N + に関して / に関する + N', [
    ['この問題{に関して}、意見を聞かせてください。', 'Please tell me your opinion concerning this issue.'],
    ['環境{に関する}本を読んだ。', 'I read a book about the environment.'],
  ]),
  g('に代わって', 'ni kawatte', 'In place of, on behalf of', 'N + に代わって / に代わり', [
    ['社長{に代わって}、私がご挨拶します。', 'I will give the greeting on behalf of the president.'],
    ['最近は人間{に代わって}ロボットが働いている。', 'These days robots work in place of people.'],
  ]),
  g('に決まっている', 'ni kimatte iru', 'It is certain that, surely', 'Plain form (N / A-na without だ) + に決まっている', [
    ['そんなの、うそ{に決まっている}。', 'That’s obviously a lie.'],
    ['練習しなければ、負ける{に決まっている}。', 'If we don’t practise, we’re sure to lose.'],
  ]),
  g('に比べて', 'ni kurabete', 'Compared with', 'N + に比べて / に比べると', [
    ['去年{に比べて}、今年は暑い。', 'Compared with last year, this year is hot.'],
    ['兄{に比べると}、弟は静かだ。', 'Compared with his older brother, the younger one is quiet.'],
  ]),
  g('に加えて', 'ni kuwaete', 'In addition to', 'N + に加えて', [
    ['雨{に加えて}、風も強くなってきた。', 'On top of the rain, the wind has picked up.'],
    ['授業料{に加えて}、教科書代も必要です。', 'In addition to tuition, you need money for textbooks.'],
  ]),
  g('に対して', 'ni taishite', 'Towards, against; in contrast to', 'N + に対して / に対する + N', [
    ['お客様{に対して}失礼なことを言ってはいけない。', 'You must not be rude to customers.'],
    ['兄が明るいの{に対して}、弟はおとなしい。', 'Whereas the older brother is cheerful, the younger one is quiet.'],
  ]),
  g('にとって', 'ni totte', 'For, from the point of view of', 'N + にとって', [
    ['私{にとって}、家族が一番大切だ。', 'For me, family is the most important thing.'],
    ['この写真は祖母{にとって}宝物です。', 'This photo is a treasure to my grandmother.'],
  ], { note: 'Followed by a judgement (大切, 難しい…), not by an action.' }),
  g('につけ', 'ni tsuke', 'Whenever; whether … or …', 'V (dict.) + につけ · A につけ B につけ', [
    ['この写真を見る{につけ}、故郷を思い出す。', 'Whenever I see this photo, I remember my hometown.'],
    ['いい{につけ}悪いにつけ、彼は正直だ。', 'For better or worse, he is honest.'],
  ]),
  g('おかげで', 'okage de', 'Thanks to (good result)', 'N の / plain form + おかげで', [
    ['先生の{おかげで}、合格できました。', 'Thanks to my teacher, I passed.'],
    ['薬を飲んだ{おかげで}、よくなった。', 'I got better thanks to the medicine.'],
  ], { note: 'For a bad result, use せいで.' }),
  g('さえ〜ば', 'sae … ba', 'If only, as long as', 'N + さえ + V-ば · V-stem + さえ + すれば', [
    ['時間{さえ}あれば、旅行に行きたい。', 'If only I had the time, I’d like to travel.'],
    ['この薬を飲み{さえ}すれば、治ります。', 'As long as you take this medicine, you’ll get well.'],
  ]),
  g('せいで', 'sei de', 'Because of (bad result, blame)', 'N の / plain form + せいで', [
    ['雨の{せいで}、試合が中止になった。', 'The match was cancelled because of the rain.'],
    ['寝坊した{せいで}、遅刻した。', 'I was late because I overslept.'],
  ]),
  g('たびに', 'tabi ni', 'Every time', 'V (dict.) / N の + たびに', [
    ['この歌を聞く{たびに}、泣いてしまう。', 'Every time I hear this song, I cry.'],
    ['旅行の{たびに}、お土産を買う。', 'I buy souvenirs every time I travel.'],
  ]),
  g('たとえ〜ても', 'tatoe … te mo', 'Even if', 'たとえ + V-て / A-くて + も · N / A-na + でも', [
    ['{たとえ}反対されても、やるつもりだ。', 'Even if people oppose it, I intend to do it.'],
    ['{たとえ}雨でも、出かけます。', 'Even if it rains, I’m going out.'],
  ]),
  g('といえば', 'to ieba', 'Speaking of (the first thing that comes to mind)', 'N + といえば', [
    ['京都{といえば}、お寺が有名ですね。', 'Speaking of Kyoto, it’s famous for its temples.'],
    ['夏{といえば}、花火だ。', 'Summer means fireworks.'],
  ]),
  g('といったら', 'to ittara', 'When it comes to (strong feeling)', 'N + といったら', [
    ['あの時の恥ずかしさ{といったら}、言葉にできない。', 'The embarrassment I felt then — words can’t describe it.'],
    ['富士山の美しさ{といったら}、ほかにない。', 'When it comes to beauty, nothing matches Mount Fuji.'],
  ]),
  g('というと', 'to iu to', 'Speaking of; you mean …?', 'N + というと', [
    ['日本料理{というと}、すしを思い浮かべる。', 'When people say Japanese food, I picture sushi.'],
    ['田中さん{というと}、あの背の高い人ですか。', 'Tanaka — you mean that tall person?'],
  ]),
  g('ところへ / ところに / ところを', 'tokoro e / ni / o', 'Just as, at the moment when', 'V (dict. / ている / た) + ところへ / ところに / ところを', [
    ['出かけようとしている{ところへ}、電話がかかってきた。', 'Just as I was about to go out, the phone rang.'],
    ['先生に寝ている{ところを}見られた。', 'The teacher saw me while I was asleep.'],
  ], { note: 'ところへ / ところに: something interrupts. ところを: someone sees or catches the scene.' }),
  g('とおりに / どおりに', 'toori ni / doori ni', 'As, in the same way as', 'V + とおりに · N の + とおりに · N + どおりに', [
    ['先生が言った{とおりに}やってください。', 'Please do it the way the teacher said.'],
    ['計画{どおりに}進んでいる。', 'It is going according to plan.'],
  ]),
  g('として', 'to shite', 'As (a role, a status)', 'N + として', [
    ['留学生{として}日本に来ました。', 'I came to Japan as an exchange student.'],
    ['趣味{として}絵を描いています。', 'I paint as a hobby.'],
  ]),
  g('ついでに', 'tsuide ni', 'While (you are at it), on the occasion of', 'V (dict. / た) / N の + ついでに', [
    ['買い物に行く{ついでに}、手紙を出してきて。', 'While you’re going shopping, post this letter.'],
    ['散歩の{ついでに}、パンを買った。', 'I bought bread while I was out for a walk.'],
  ]),
  g('うちに', 'uchi ni', 'While (still), before (it changes)', 'V (dict. / ない / ている) / A / N の + うちに', [
    ['温かい{うちに}食べてください。', 'Please eat it while it’s warm.'],
    ['暗くならない{うちに}帰りましょう。', 'Let’s go home before it gets dark.'],
  ]),
  g('たところ', 'ta tokoro', 'When I did … (I found that)', 'V-た + ところ', [
    ['店に電話し{たところ}、もう閉まっていた。', 'When I called the shop, it was already closed.'],
    ['先生に相談し{たところ}、いいアドバイスをもらった。', 'When I consulted my teacher, I got good advice.'],
  ], { note: 'The second part is a discovery or result, often unexpected.' }),
  g('たとたん', 'ta totan', 'The moment, just as', 'V-た + とたん(に)', [
    ['ドアを開け{たとたん}、猫が飛び出した。', 'The moment I opened the door, the cat ran out.'],
    ['立ち上がっ{たとたん}、めまいがした。', 'As soon as I stood up, I felt dizzy.'],
  ], { note: 'Something sudden or surprising follows; not for the speaker’s own intention.' }),
  g('て以来', 'te irai', 'Ever since', 'V-て + 以来', [
    ['日本に来{て以来}、ずっとこの町に住んでいる。', 'Ever since I came to Japan, I’ve lived in this town.'],
    ['卒業し{て以来}、彼に会っていない。', 'I haven’t seen him since we graduated.'],
  ]),
  g('わけではない', 'wake de wa nai', 'It doesn’t mean that, not necessarily', 'Plain form + わけではない (N / A-na な)', [
    ['嫌いな{わけではない}が、あまり食べない。', 'It’s not that I dislike it, but I don’t eat it much.'],
    ['高い物がいつもいい{わけではない}。', 'Expensive things are not necessarily good.'],
  ]),
  g('を中心に', 'o chuushin ni', 'Centred on, mainly around', 'N + を中心に(して)', [
    ['駅{を中心に}、店が並んでいる。', 'Shops are lined up around the station.'],
    ['若者{を中心に}人気がある。', 'It is popular, mainly among young people.'],
  ]),
  g('をはじめ', 'o hajime', 'Starting with, including (a leading example)', 'N + をはじめ / をはじめとする + N', [
    ['社長{をはじめ}、社員全員が集まった。', 'Everyone, starting with the president, gathered.'],
    ['東京{をはじめとする}大都市は人口が多い。', 'Big cities such as Tokyo have large populations.'],
  ]),
  g('を抜きにして', 'o nuki ni shite', 'Leaving out, without', 'N + を抜きにして / は抜きにして', [
    ['冗談{は抜きにして}、本当の話をしよう。', 'Joking aside, let’s talk seriously.'],
    ['彼の協力{を抜きにして}、成功はなかった。', 'Without his help, there would have been no success.'],
  ]),
  g('ように', 'you ni', 'So that, in order to (states); as', 'V (dict. / potential / ない) + ように', [
    ['忘れない{ように}、メモしておきます。', 'I’ll write it down so that I don’t forget.'],
    ['よく聞こえる{ように}、大きい声で話してください。', 'Please speak loudly so that everyone can hear.'],
  ], { note: 'ために takes an action you control (買うために); ように takes a state or something you can’t control (聞こえるように).' }),
];
