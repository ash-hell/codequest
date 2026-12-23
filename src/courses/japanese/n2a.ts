import { g } from './types.ts';

// JLPT N2 (first half), in the order of the user's sheet. Explanations and examples are original.
export default [
  g('あげくに', 'ageku ni', 'In the end, after all that (bad outcome)', 'V-た / N の + あげく(に)', [
    ['さんざん迷った{あげく}、買わなかった。', 'After agonising over it for ages, I didn’t buy it in the end.'],
    ['長い議論の{あげく}、計画は中止になった。', 'After a long debate, the plan was finally cancelled.'],
  ]),
  g('あまり', 'amari', 'So much … that (excess of a feeling)', 'V (dict. / た) / N の + あまり', [
    ['緊張の{あまり}、何も言えなかった。', 'I was so nervous I couldn’t say anything.'],
    ['心配する{あまり}、眠れなかった。', 'I worried so much that I couldn’t sleep.'],
  ]),
  g('ばかりか / ばかりでなく', 'bakari ka / bakari de naku', 'Not only … but also', 'Plain form / N + ばかりか (も / まで)', [
    ['彼は英語{ばかりか}、中国語も話せる。', 'Not only can he speak English, he can speak Chinese too.'],
    ['雨{ばかりでなく}、風も強い。', 'Not only is it raining, the wind is strong too.'],
  ]),
  g('ばかりに', 'bakari ni', 'Just because (regret)', 'Plain form + ばかりに', [
    ['一言多かった{ばかりに}、彼女を怒らせた。', 'Just because I said one word too many, I made her angry.'],
    ['お金がない{ばかりに}、進学できなかった。', 'Simply because I had no money, I couldn’t go on to university.'],
  ]),
  g('がたい', 'gatai', 'Hard to (emotionally impossible)', 'V-stem + がたい', [
    ['彼の話は信じ{がたい}。', 'His story is hard to believe.'],
    ['あの日のことは忘れ{がたい}思い出だ。', 'That day is a memory I can hardly forget.'],
  ], { note: 'Unlike にくい, がたい means you cannot bring yourself to do it.' }),
  g('気味', 'gimi', 'A touch of, slightly', 'V-stem / N + 気味', [
    ['ちょっと風邪{気味}です。', 'I think I’m coming down with a cold.'],
    ['最近、太り{気味}だ。', 'Lately I’ve been putting on a bit of weight.'],
  ]),
  g('かける', 'kakeru', 'Half-done, about to', 'V-stem + かけ(の) / かける', [
    ['読み{かけ}の本が机の上にある。', 'There’s a half-read book on the desk.'],
    ['何か言い{かけて}、やめた。', 'He started to say something, then stopped.'],
  ]),
  g('かねない', 'kanenai', 'Could well (a bad possibility)', 'V-stem + かねない', [
    ['そんな運転をしたら、事故を起こし{かねない}。', 'Driving like that, you could well cause an accident.'],
    ['あの人なら、うそをつき{かねない}。', 'He is quite capable of lying.'],
  ]),
  g('かねる', 'kaneru', 'Cannot (politely refuse)', 'V-stem + かねる', [
    ['そのご質問にはお答えし{かねます}。', 'I’m afraid I am unable to answer that question.'],
    ['見るに見{かねて}、手伝った。', 'I couldn’t stand watching any longer, so I helped.'],
  ], { note: 'Careful: かねる = cannot, かねない = might. Shops use かねます to refuse politely.' }),
  g('きる', 'kiru', 'Do completely, to the end', 'V-stem + きる', [
    ['マラソンを走り{きった}。', 'I ran the whole marathon.'],
    ['お金を使い{きって}しまった。', 'I used up all my money.'],
  ]),
  g('ぬく', 'nuku', 'Do thoroughly, see it through', 'V-stem + 抜く', [
    ['最後までがんばり{抜いた}。', 'I kept going right to the end.'],
    ['考え{抜いた}末、会社を辞めた。', 'After thinking it through thoroughly, I quit the company.'],
  ]),
  g('つつある', 'tsutsu aru', 'Be in the process of (gradual change)', 'V-stem + つつある', [
    ['景気は回復し{つつある}。', 'The economy is on the way to recovery.'],
    ['地球の気温は上がり{つつある}。', 'The Earth’s temperature is steadily rising.'],
  ]),
  g('うる / えない', 'uru / enai', 'Can happen / cannot possibly', 'V-stem + うる (える) / えない', [
    ['それは誰にでも起こり{うる}ことだ。', 'That is something that could happen to anyone.'],
    ['彼が犯人だなんて、あり{えない}。', 'Him being the culprit? Impossible.'],
  ]),
  g('だけ', 'dake', 'As much as (possible)', 'V (dict. / potential) + だけ', [
    ['できる{だけ}早く来てください。', 'Please come as soon as you can.'],
    ['好きな{だけ}食べていいよ。', 'You can eat as much as you like.'],
  ]),
  g('だけあって', 'dake atte', 'As one would expect from', 'Plain form / N + だけあって', [
    ['プロ{だけあって}、さすがに上手だ。', 'As you’d expect from a professional, she’s really good.'],
    ['十年住んでいた{だけあって}、町に詳しい。', 'Having lived there ten years, he knows the town well, as you’d expect.'],
  ]),
  g('だけに', 'dake ni', 'Precisely because (all the more)', 'Plain form / N + だけに', [
    ['期待していた{だけに}、がっかりした。', 'Precisely because I had high hopes, I was all the more disappointed.'],
    ['有名な店{だけに}、いつも混んでいる。', 'Being a famous restaurant, it is always crowded.'],
  ]),
  g('どころではない', 'dokoro de wa nai', 'This is no time for, out of the question', 'V (dict.) / N + どころではない', [
    ['忙しくて、旅行{どころではない}。', 'I’m so busy that a trip is out of the question.'],
    ['試験前で、遊ぶ{どころではない}。', 'With exams coming, this is no time to play.'],
  ]),
  g('ではないか / じゃないか', 'de wa nai ka', 'Isn’t it? Let’s (strong suggestion)', 'Volitional + ではないか · plain form + ではないか', [
    ['みんなで協力しよう{ではないか}。', 'Let us all work together, shall we not?'],
    ['約束が違う{じゃないか}。', 'That’s not what we agreed, is it!'],
  ]),
  g('げ', 'ge', 'Seeming, looking', 'A-い (drop い) / A-na / V-stem + げ', [
    ['彼女は悲し{げ}な顔をしていた。', 'She had a sad look on her face.'],
    ['子どもたちは楽し{げ}に遊んでいる。', 'The children are playing happily.'],
  ]),
  g('はともかく', 'wa tomokaku', 'Setting aside, regardless of', 'N + はともかく(として)', [
    ['味{はともかく}、値段が安い。', 'Leaving the taste aside, it’s cheap.'],
    ['結果{はともかく}、よくがんばった。', 'Whatever the result, you did your best.'],
  ]),
  g('反面', 'hanmen', 'On the other hand (two sides of one thing)', 'Plain form (A-na な / N である) + 反面', [
    ['都会は便利な{反面}、物価が高い。', 'The city is convenient, but on the other hand, prices are high.'],
    ['この仕事は楽しい{反面}、責任も重い。', 'This job is fun, but it also carries heavy responsibility.'],
  ]),
  g('ほど (the more)', 'hodo', 'The more …, the more', 'V (dict.) / A / N + ほど', [
    ['考える{ほど}わからなくなる。', 'The more I think about it, the less I understand.'],
    ['日本語は勉強する{ほど}おもしろくなる。', 'The more you study Japanese, the more interesting it gets.'],
  ]),
  g('ほかない / ほかしかたがない', 'hoka nai', 'Have no choice but to', 'V (dict.) + ほかない', [
    ['電車がないので、歩く{ほかない}。', 'There are no trains, so I have no choice but to walk.'],
    ['自分でやる{ほかしかたがない}。', 'There’s nothing for it but to do it myself.'],
  ]),
  g('以外の', 'igai no', 'Other than, except', 'N + 以外(の)', [
    ['日曜日{以外}は毎日働いている。', 'I work every day except Sunday.'],
    ['関係者{以外の}方は入れません。', 'No entry except for authorised persons.'],
  ]),
  g('以上は', 'ijou wa', 'Since, now that (so you must)', 'Plain form + 以上(は)', [
    ['約束した{以上}、守らなければならない。', 'Now that I’ve promised, I must keep my word.'],
    ['やると決めた{以上は}、最後までやる。', 'Since I decided to do it, I’ll see it through.'],
  ]),
  g('一方(で)', 'ippou de', 'While, on the other hand', 'Plain form + 一方(で)', [
    ['賛成する人がいる{一方で}、反対する人もいる。', 'While some people agree, others are against it.'],
    ['兄はまじめな{一方}、弟はいい加減だ。', 'The older brother is serious, whereas the younger is careless.'],
  ]),
  g('上は / 上も / 上の (じょう)', 'jou wa / jou mo / jou no', 'From the standpoint of, in terms of', 'N + 上(は / も / の)', [
    ['法律{上は}問題がない。', 'Legally, there is no problem.'],
    ['健康{上の}理由で仕事を休んだ。', 'I took time off for health reasons.'],
  ]),
  g('かと思うと / かと思ったら', 'ka to omou to', 'No sooner … than', 'V-た + かと思うと', [
    ['空が暗くなった{かと思うと}、雨が降り出した。', 'No sooner had the sky darkened than it began to rain.'],
    ['帰ってきた{かと思ったら}、また出かけた。', 'He’d barely come home before he went out again.'],
  ]),
  g('限り', 'kagiri', 'As long as, as far as', 'V / A / N である + 限り', [
    ['生きている{限り}、あなたを忘れない。', 'As long as I live, I won’t forget you.'],
    ['できる{限り}のことはします。', 'I will do everything I possibly can.'],
  ]),
  g('限りでは', 'kagiri de wa', 'As far as (I know / saw)', 'V (知る, 見る, 聞く…) + 限りでは', [
    ['私が知っている{限りでは}、彼は独身だ。', 'As far as I know, he’s single.'],
    ['調べた{限りでは}、問題はなかった。', 'As far as I checked, there were no problems.'],
  ]),
  g('かのように', 'ka no you ni', 'As if', 'Plain form + かのように', [
    ['彼は何もなかった{かのように}笑っている。', 'He’s smiling as if nothing had happened.'],
    ['まるで春が来た{かのような}暖かさだ。', 'It’s warm, just as if spring had come.'],
  ]),
  g('からいうと / からいえば / からいって', 'kara iu to', 'From the point of view of', 'N + からいうと', [
    ['経験{からいうと}、彼のほうが上だ。', 'In terms of experience, he’s ahead.'],
    ['私の立場{からいえば}、反対せざるを得ない。', 'From my position, I have to oppose it.'],
  ]),
  g('からみると / からみれば / からみても', 'kara miru to', 'Judging from, seen from', 'N + からみると', [
    ['子ども{からみると}、大人は不思議だ。', 'Seen through a child’s eyes, adults are strange.'],
    ['この成績{からみれば}、合格は間違いない。', 'Judging from these grades, passing is certain.'],
  ]),
  g('からには / からは', 'kara ni wa', 'Now that, since (you must)', 'Plain form + からには', [
    ['日本に来た{からには}、日本語を覚えたい。', 'Now that I’ve come to Japan, I want to learn Japanese.'],
    ['引き受けた{からには}、責任を持ってやる。', 'Since I’ve taken it on, I’ll do it responsibly.'],
  ]),
  g('からすると / からすれば / からして', 'kara suru to', 'Judging by, considering', 'N + からすると', [
    ['あの話し方{からすると}、関西の人だろう。', 'Judging by how he talks, he must be from Kansai.'],
    ['親{からすれば}、子どもの安全が一番だ。', 'For parents, children’s safety comes first.'],
  ]),
  g('からといって', 'kara to itte', 'Just because … doesn’t mean', 'Plain form + からといって … わけではない', [
    ['高い{からといって}、いい物とは限らない。', 'Just because it’s expensive doesn’t mean it’s good.'],
    ['忙しい{からといって}、食事を抜いてはいけない。', 'Being busy is no reason to skip meals.'],
  ]),
  g('からこそ', 'kara koso', 'Precisely because', 'Plain form + からこそ', [
    ['あなたのことを思う{からこそ}、厳しく言うんです。', 'It’s precisely because I care about you that I’m strict.'],
    ['失敗した{からこそ}、学べたことがある。', 'There are things I learnt precisely because I failed.'],
  ]),
  g('気がする', 'ki ga suru', 'Have a feeling that', 'Plain form (N の) + 気がする', [
    ['どこかで会ったような{気がする}。', 'I feel like I’ve met you somewhere.'],
    ['明日は雨が降る{気がします}。', 'I have a feeling it’ll rain tomorrow.'],
  ]),
  g('きり', 'kiri', 'Only, just', 'N + きり · これ / それ + きり', [
    ['二人{きり}で話したい。', 'I want to talk with you alone (just the two of us).'],
    ['彼に会ったのは一度{きり}だ。', 'I’ve met him only once.'],
  ]),
  g('っけ', 'kke', 'Was it …? (trying to remember)', 'Plain past / だった + っけ', [
    ['会議は何時からだった{っけ}。', 'What time was the meeting again?'],
    ['あの人の名前、何だ{っけ}。', 'What was that person’s name again?'],
  ]),
  g('ことだ', 'koto da', 'You should (advice)', 'V (dict. / ない) + ことだ', [
    ['上手になりたければ、毎日練習する{ことだ}。', 'If you want to get good, practise every day.'],
    ['無理をしない{ことだ}。', 'You shouldn’t overdo it.'],
  ]),
  g('ことだから', 'koto dakara', 'Knowing (someone), since it’s X', 'N の + ことだから', [
    ['まじめな彼の{ことだから}、きっと来るだろう。', 'Serious as he is, he’ll surely come.'],
    ['あの子の{ことだから}、また忘れているよ。', 'Knowing that kid, he’s forgotten again.'],
  ]),
  g('ことはない', 'koto wa nai', 'There’s no need to', 'V (dict.) + ことはない', [
    ['心配する{ことはない}よ。', 'There’s no need to worry.'],
    ['わざわざ来る{ことはない}。', 'You don’t need to go out of your way to come.'],
  ]),
  g('ことか', 'koto ka', 'How (very) …! (exclamation)', 'Question word + plain form + ことか', [
    ['何度注意した{ことか}。', 'How many times have I told you!'],
    ['合格して、どんなにうれしかった{ことか}。', 'How happy I was to pass!'],
  ]),
  g('ことから', 'koto kara', 'From the fact that, because', 'Plain form + ことから', [
    ['富士山が見える{ことから}、この坂は富士見坂と呼ばれる。', 'Because you can see Mount Fuji, this slope is called Fujimi-zaka.'],
    ['指紋が一致した{ことから}、犯人がわかった。', 'The culprit was identified from matching fingerprints.'],
  ]),
  g('ことなく', 'koto naku', 'Without (ever) doing', 'V (dict.) + ことなく', [
    ['彼は休む{ことなく}働き続けた。', 'He kept working without a break.'],
    ['あきらめる{ことなく}、夢を追いかけた。', 'She chased her dream without ever giving up.'],
  ]),
  g('ことには', 'koto ni wa', 'Very, truly (feeling)', 'A / V-た + ことに(は)', [
    ['うれしい{ことに}、試験に合格した。', 'To my delight, I passed the exam.'],
    ['驚いた{ことに}、彼は全部覚えていた。', 'Amazingly, he remembered everything.'],
  ]),
  g('くらい / ぐらい / ほど', 'kurai / gurai / hodo', 'To the extent that; at least', 'Plain form / N + くらい / ほど', [
    ['泣きたい{くらい}悲しかった。', 'I was so sad I wanted to cry.'],
    ['自分の部屋{ぐらい}自分で掃除しなさい。', 'At least clean your own room yourself.'],
  ]),
  g('まい', 'mai', 'Will not, probably not (strong negative will)', 'V (dict.; group 2 also V-stem) + まい', [
    ['二度とあの店には行く{まい}。', 'I will never go to that shop again.'],
    ['彼はもう来る{まい}。', 'He probably won’t come any more.'],
  ]),
  g('まいか', 'mai ka', 'Might it not be that (I wonder)', 'V + のではあるまいか', [
    ['彼は知っているのではある{まいか}。', 'Might he not know about it?'],
    ['これは間違いではある{まいか}。', 'Could this not be a mistake?'],
  ]),
  g('もかまわず', 'mo kamawazu', 'Without caring about', 'N / V-の + もかまわず', [
    ['人目{もかまわず}、大声で泣いた。', 'She cried loudly without caring who saw.'],
    ['雨にぬれるの{もかまわず}、走り続けた。', 'He kept running, not caring about getting wet.'],
  ]),
  g('ものだ', 'mono da', 'It is natural that; used to; how …!', 'V (dict.) + ものだ (general truth) · V-た + ものだ (nostalgia)', [
    ['子どものころ、よくこの川で泳いだ{ものだ}。', 'As a child I used to swim in this river a lot.'],
    ['人の話は最後まで聞く{ものだ}。', 'You should listen to people to the end.'],
  ]),
  g('ものだから', 'mono dakara', 'Because (personal excuse)', 'Plain form + ものだから (もんだから)', [
    ['道が混んでいた{ものだから}、遅れてしまった。', 'The roads were so busy, that’s why I was late.'],
    ['あまりに安かった{ものだから}、買ってしまった。', 'It was so cheap that I ended up buying it.'],
  ]),
  g('ものがある', 'mono ga aru', 'There is something (that strikes you)', 'V / A + ものがある', [
    ['彼の演奏には人を感動させる{ものがある}。', 'There’s something moving about his playing.'],
    ['この景色には心を打つ{ものがある}。', 'There is something touching about this scenery.'],
  ]),
  g('ものか', 'mono ka', 'As if! No way (strong denial)', 'V (dict.) + ものか (もんか)', [
    ['あんな店、二度と行く{ものか}。', 'As if I’d ever go to that shop again!'],
    ['負ける{もんか}。', 'No way I’m going to lose!'],
  ]),
  g('ものなら', 'mono nara', 'If (it were possible) …; if you dare', 'V (potential) + ものなら · volitional + ものなら', [
    ['戻れる{ものなら}、学生時代に戻りたい。', 'If I could go back, I’d return to my student days.'],
    ['遅刻しよう{ものなら}、先生に怒られる。', 'If you dare be late, the teacher will be furious.'],
  ]),
  g('ものの', 'mono no', 'Although (but things didn’t follow)', 'Plain form + ものの', [
    ['買った{ものの}、一度も使っていない。', 'I bought it, but I haven’t used it once.'],
    ['頭ではわかっている{ものの}、なかなかやめられない。', 'Although I understand it, I just can’t stop.'],
  ]),
  g('向け', 'muke', 'Intended for, aimed at', 'N + 向け(の / に)', [
    ['これは子ども{向け}の番組だ。', 'This is a programme made for children.'],
    ['外国人{向けに}案内を作った。', 'We made a guide for foreigners.'],
  ], { note: '向け = made for that target; 向き = suited to it (even if not made for it).' }),
  g('向き', 'muki', 'Suitable for', 'N + 向き(の / だ)', [
    ['この料理は辛くて、子ども{向き}ではない。', 'This dish is spicy, so it’s not suitable for children.'],
    ['この靴は山登り{向き}だ。', 'These shoes are good for mountain climbing.'],
  ]),
  g('など / なんか / なんて', 'nado / nanka / nante', 'Things like (dismissive, modest or surprised)', 'N + なんか / なんて', [
    ['私{なんか}にはできません。', 'Someone like me couldn’t do it.'],
    ['宿題を忘れる{なんて}、珍しいね。', 'You, forgetting your homework? That’s unusual.'],
  ]),
  g('ないことはない', 'nai koto wa nai', 'It’s not impossible that, can if I must', 'V-ない + ことはない', [
    ['行けない{ことはない}けど、ちょっと遠い。', 'It’s not that I can’t go, but it’s a bit far.'],
    ['辛いものも食べられない{ことはない}。', 'I can eat spicy food if I have to.'],
  ]),
  g('ないことには', 'nai koto ni wa', 'Unless, without', 'V-ない + ことには … ない', [
    ['実際に見ない{ことには}、判断できない。', 'I can’t judge without actually seeing it.'],
    ['お金がない{ことには}、何もできない。', 'Without money, nothing can be done.'],
  ]),
  g('なかなか〜ない', 'nakanaka … nai', 'Not easily, just won’t', 'なかなか + V-ない', [
    ['バスが{なかなか}来ない。', 'The bus just won’t come.'],
    ['この漢字は{なかなか}覚えられない。', 'I just can’t seem to remember this kanji.'],
  ]),
  g('にあたって / にあたり', 'ni atatte', 'On the occasion of, when starting', 'V (dict.) / N + にあたって', [
    ['新しい生活を始める{にあたって}、部屋を探した。', 'When starting my new life, I looked for a flat.'],
    ['開会{にあたり}、一言ご挨拶申し上げます。', 'On the opening of this meeting, allow me to say a few words.'],
  ]),
  g('に違いない', 'ni chigai nai', 'Must be, surely', 'Plain form (N / A-na without だ) + に違いない', [
    ['電気がついているから、彼は家にいる{に違いない}。', 'The light is on, so he must be home.'],
    ['あれは田中さん{に違いない}。', 'That must be Tanaka.'],
  ]),
  g('に反して', 'ni hanshite', 'Contrary to', 'N + に反して / に反する', [
    ['予想{に反して}、試験は簡単だった。', 'Contrary to expectations, the exam was easy.'],
    ['親の希望{に反して}、彼は歌手になった。', 'Against his parents’ wishes, he became a singer.'],
  ]),
  g('にほかならない', 'ni hoka naranai', 'Is nothing other than', 'N + にほかならない', [
    ['成功は努力の結果{にほかならない}。', 'Success is nothing other than the result of hard work.'],
    ['これは愛情{にほかならない}。', 'This is nothing but affection.'],
  ]),
  g('に限らず', 'ni kagirazu', 'Not only, not limited to', 'N + に限らず', [
    ['この店は若者{に限らず}、お年寄りにも人気だ。', 'This shop is popular not only with the young but with the elderly too.'],
    ['日本{に限らず}、多くの国で高齢化が進んでいる。', 'Not only in Japan but in many countries, populations are ageing.'],
  ]),
  g('に限り', 'ni kagiri', 'Only (for), limited to', 'N + に限り', [
    ['先着十名様{に限り}、半額です。', 'Half price, for the first ten customers only.'],
    ['本日{に限り}、入場無料。', 'Free entry, today only.'],
  ]),
  g('に限る', 'ni kagiru', 'Nothing beats, is the best', 'V (dict.) / N + に限る', [
    ['暑い日は冷たいビール{に限る}。', 'On hot days, nothing beats a cold beer.'],
    ['疲れた時は寝る{に限る}。', 'When you’re tired, sleep is the best thing.'],
  ]),
  g('にかかわらず / にかかわりなく', 'ni kakawarazu', 'Regardless of', 'N + にかかわらず · V-る V-ない + にかかわらず', [
    ['年齢{にかかわらず}、誰でも参加できる。', 'Anyone can take part, regardless of age.'],
    ['好きか嫌いか{にかかわらず}、食べなさい。', 'Whether you like it or not, eat it.'],
  ]),
  g('にかけては / にかけても', 'ni kakete wa', 'When it comes to (being the best at)', 'N + にかけては', [
    ['料理{にかけては}、彼にかなう人はいない。', 'When it comes to cooking, nobody beats him.'],
    ['足の速さ{にかけては}、自信がある。', 'When it comes to speed, I’m confident.'],
  ]),
  g('にこたえて', 'ni kotaete', 'In response to (wishes, expectations)', 'N + にこたえて', [
    ['ファンの声{にこたえて}、コンサートを追加した。', 'In response to the fans, they added a concert.'],
    ['期待{にこたえて}、優勝した。', 'Living up to expectations, they won.'],
  ]),
  g('にもかかわらず', 'ni mo kakawarazu', 'In spite of, although', 'Plain form / N + にもかかわらず', [
    ['雨{にもかかわらず}、大勢の人が集まった。', 'Despite the rain, a lot of people gathered.'],
    ['注意した{にもかかわらず}、彼はまた遅刻した。', 'Although I warned him, he was late again.'],
  ]),
  g('に基づいて', 'ni motozuite', 'Based on', 'N + に基づいて / に基づく + N', [
    ['この映画は事実{に基づいて}作られた。', 'This film was based on facts.'],
    ['データ{に基づく}判断が必要だ。', 'Decisions based on data are needed.'],
  ]),
  g('において / における', 'ni oite / ni okeru', 'In, at (formal)', 'N + において · N + における + N', [
    ['会議は大ホール{において}行われる。', 'The meeting will be held in the main hall.'],
    ['現代社会{における}問題を考える。', 'We consider problems in modern society.'],
  ]),
  g('に応じて', 'ni oujite', 'According to, depending on', 'N + に応じて / に応じた + N', [
    ['能力{に応じて}、給料が決まる。', 'Pay is decided according to ability.'],
    ['季節{に応じた}服を選ぶ。', 'Choose clothes suited to the season.'],
  ]),
];
