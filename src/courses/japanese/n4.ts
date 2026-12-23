import { g } from './types.ts';

// JLPT N4, in the order of the user's sheet. Explanations and examples are original.
export default [
  g('ようになる', 'you ni naru', 'Come to be able to, end up doing (a gradual change)', 'V (dict. / potential) + ようになる · V-ない + ようになる', [
    ['日本語の新聞が読める{ようになりました}。', 'I have become able to read Japanese newspapers.'],
    ['毎朝走る{ようになりました}。', 'I have started running every morning (it became a habit).'],
  ], { wrong: ['ことにしました', 'てしまいました', 'ばかりです'] }),
  g('条件形: ば / たら / と / なら', 'ba / tara / to / nara', 'Conditionals: if, when', 'V-ば · V-たら · V (dict.) + と · N / plain form + なら', [
    ['春になる{と}、桜が咲きます。', 'When spring comes, the cherry trees bloom.'],
    ['安けれ{ば}、買います。', 'If it is cheap, I will buy it.'],
  ], { note: 'と = automatic result; ば = condition; たら = if/once (the most general, also for one-off events); なら = “if that is the case” (reacting to what was said).', wrong: ['ても', 'のに', 'ので'] }),
  g('つづける', 'tsuzukeru', 'Continue doing', 'V-stem + 続ける', [
    ['三時間も歩き{続けました}。', 'I kept walking for three hours.'],
    ['雨が降り{続けて}います。', 'It keeps raining.'],
  ], { wrong: ['出しました', '始めます', 'すぎて'] }),
  g('ことにする / ことになる', 'koto ni suru / koto ni naru', 'Decide to / it has been decided that', 'V (dict. / ない) + ことにする · ことになる', [
    ['来年から日本で働く{ことにしました}。', 'I have decided to work in Japan from next year.'],
    ['来月、大阪に転勤する{ことになりました}。', 'It has been decided that I’ll be transferred to Osaka next month.'],
  ], { note: 'ことにする = my own decision; ことになる = decided by others or by circumstances.', wrong: ['ようになりました', 'つもりでした', 'はずでした'] }),
  g('べき / はず', 'beki / hazu', 'Should (duty) / should be (expectation)', 'V (dict.) + べきだ (する → すべき) · plain form + はずだ', [
    ['約束は守る{べき}です。', 'You should keep your promises.'],
    ['彼はもう着いている{はず}です。', 'He should have arrived by now.'],
  ], { note: 'べき is a moral or logical duty; はず is the speaker’s confident expectation.', wrong: ['そう', 'よう', 'ため'] }),
  g('あげる / くれる / もらう', 'ageru / kureru / morau', 'Giving and receiving (things and favours)', 'N を あげる / くれる / もらう · V-て + あげる / くれる / もらう', [
    ['母が私にセーターを{くれました}。', 'My mother gave me a sweater.'],
    ['友だちに駅まで送って{もらいました}。', 'A friend kindly drove me to the station (I received that favour).'],
  ], { note: 'あげる: I/we give outward. くれる: someone gives to me/my group. もらう: I receive from someone (に or から).', wrong: ['あげました', 'みました', 'おきました'] }),
  g('し…し', 'shi … shi', 'And what’s more (listing reasons)', 'Plain form + し', [
    ['この部屋は広い{し}、駅にも近いです。', 'This room is spacious, and it’s close to the station too.'],
    ['お金もない{し}、今日は出かけません。', 'I have no money, among other things, so I’m not going out today.'],
  ], { wrong: ['から', 'けど', 'のに'] }),
  g('てみる / ようにする', 'te miru / you ni suru', 'Try doing / make an effort to', 'V-て + みる · V (dict. / ない) + ようにする', [
    ['この服を着{てみても}いいですか。', 'May I try these clothes on?'],
    ['毎日野菜を食べる{ようにして}います。', 'I make a point of eating vegetables every day.'],
  ], { wrong: ['てしまっても', 'ておいても', 'ことにして'] }),
  g('てよかった', 'te yokatta', 'I’m glad that', 'V-て + よかった · V-なくて + よかった', [
    ['この大学に入っ{てよかった}です。', 'I’m glad I entered this university.'],
    ['けががなく{てよかった}ですね。', 'Good thing nobody was hurt.'],
  ], { wrong: ['てすみません', 'てはいけない', 'てもいい'] }),
  g('させられる (使役受身)', 'saserareru', 'Be made to do (against one’s will)', 'Group 1: V-a + される / せられる · Group 2: V + させられる', [
    ['子どものころ、毎日ピアノを練習{させられました}。', 'As a child I was made to practise piano every day.'],
    ['先輩にお酒を飲ま{された}。', 'My senior made me drink.'],
  ], { wrong: ['させました', 'られました', 'しました'] }),
  g('てすみません', 'te sumimasen', 'Sorry for (doing)', 'V-て + すみません', [
    ['遅れ{てすみません}。', 'Sorry I’m late.'],
    ['お待たせし{てすみません}。', 'Sorry to have kept you waiting.'],
  ], { wrong: ['てよかった', 'てください', 'てもいい'] }),
  g('気にする / 気になる', 'ki ni suru / ki ni naru', 'Worry about, mind / be on one’s mind', 'N を 気にする · N が 気になる', [
    ['小さいことを{気にしない}でください。', 'Don’t worry about little things.'],
    ['試験の結果が{気になります}。', 'The exam results are on my mind.'],
  ], { note: '気にする is active (you choose to worry); 気になる happens to you.', wrong: ['気をつけて', '気がつきます', '気に入ります'] }),
  g('やすい / にくい', 'yasui / nikui', 'Easy to / hard to', 'V-stem + やすい / にくい', [
    ['このペンは書き{やすい}です。', 'This pen is easy to write with.'],
    ['先生の字は読み{にくい}です。', 'The teacher’s handwriting is hard to read.'],
  ], { wrong: ['すぎ', 'たい', 'そう'] }),
  g('させる (使役)', 'saseru', 'Make or let someone do (causative)', 'Group 1: V-a + せる · Group 2: V + させる · する → させる, くる → こさせる', [
    ['母は弟に野菜を食べ{させました}。', 'My mother made my little brother eat vegetables.'],
    ['少し休ま{せて}ください。', 'Please let me rest a little.'],
  ], { note: 'させてください = “please let me”, a polite way to ask permission.', wrong: ['られ', 'させられ', 'てあげ'] }),
  g('がる', 'garu', 'Show signs of (feelings of others)', 'A-い (drop い) / A-na + がる', [
    ['妹は犬を怖{がって}います。', 'My little sister is scared of dogs.'],
    ['子どもが新しいゲームをほし{がって}います。', 'The child wants the new game.'],
  ], { note: 'Japanese avoids stating someone else’s feelings directly: がる describes what they show.', wrong: ['すぎて', 'そうで', 'ながら'] }),
  g('ながら', 'nagara', 'While (doing two things at once)', 'V-stem + ながら', [
    ['音楽を聞き{ながら}勉強します。', 'I study while listening to music.'],
    ['歩き{ながら}スマホを見ないでください。', 'Don’t look at your phone while walking.'],
  ], { note: 'The main action comes last; both actions are done by the same person.', wrong: ['たり', 'てから', 'まえに'] }),
  g('命令形 / なさい', 'meirei-kei / nasai', 'Imperative and requests', 'Plain imperative: 書け, 食べろ · V-stem + なさい · V-て + ください / くれ', [
    ['早く寝{なさい}。', 'Go to bed early. (parent to child)'],
    ['ここで{止まれ}!', 'Stop here! (road sign, emergency)'],
  ], { note: 'The bare imperative is harsh; なさい is used by parents and teachers; てください is the normal polite request.', wrong: ['ました', 'ません', 'たい'] }),
  g('ても', 'te mo', 'Even if, even though', 'V-て + も · A-い (くて) + も · N / A-na + でも', [
    ['雨が降っ{ても}、試合はあります。', 'Even if it rains, the match will take place.'],
    ['いくら食べ{ても}、太りません。', 'No matter how much I eat, I don’t put on weight.'],
  ], { wrong: ['たら', 'ので', 'ながら'] }),
  g('られる (可能形)', 'rareru', 'Potential form: can', 'Group 1: V-e + る (書ける) · Group 2: V + られる · する → できる, くる → こられる', [
    ['この漢字が{読めます}か。', 'Can you read this kanji?'],
    ['朝早く{起きられません}。', 'I can’t get up early in the morning.'],
  ], { note: 'Casual speech often drops ら in group 2: 食べれる (ら抜き言葉).' }),
  g('意向形', 'ikou-kei', 'Volitional: let’s (casual), I’ll …', 'Group 1: V-o + う (行こう) · Group 2: V + よう (食べよう) · しよう, こよう', [
    ['一緒に{帰ろう}。', 'Let’s go home together.'],
    ['今晩は何を{食べよう}かな。', 'I wonder what I’ll eat tonight.'],
  ], { note: 'Volitional + とする = try to, be about to: 出かけようとした時、電話が鳴った.' }),
  g('あう', 'au', 'Do to each other', 'V-stem + 合う', [
    ['困ったときは助け{合いましょう}。', 'Let’s help each other when we are in trouble.'],
    ['二人は毎日電話で話し{合って}います。', 'The two of them talk things over on the phone every day.'],
  ], { wrong: ['始めましょう', '出して', '続けましょう'] }),
  g('にする / くする', 'ni suru / ku suru', 'Make something (become) …', 'A-い (い → く) + する · A-na / N + に する', [
    ['テレビの音を小さ{く}してください。', 'Please turn the TV down.'],
    ['部屋をきれい{に}しました。', 'I tidied up the room.'],
  ], { note: 'する = someone makes the change; なる = the change happens.', wrong: ['で', 'を', 'が'] }),
  g('しか / だけ / ばかり', 'shika / dake / bakari', 'Only, nothing but', 'N + しか + negative · N + だけ · N / V-て + ばかり', [
    ['財布に百円{しか}ありません。', 'I have only 100 yen in my wallet.'],
    ['弟はゲーム{ばかり}しています。', 'My little brother does nothing but play games.'],
  ], { note: 'しか always takes a negative verb and stresses “no more than”. ばかり often criticises. Written style: のみ.', wrong: ['まで', 'から', 'ほど'] }),
  g('ないで / ずに', 'naide / zu ni', 'Without doing', 'V-ない + で · V-ない (drop ない) + ずに (する → せずに)', [
    ['朝ご飯を食べ{ないで}学校へ行きました。', 'I went to school without eating breakfast.'],
    ['辞書を使わ{ずに}読んでみてください。', 'Try reading it without using a dictionary.'],
  ], { note: 'ずに is a little more formal. With a noun: なしで (砂糖なしで).', wrong: ['なくて', 'ながら', 'てから'] }),
  g('によると / によって', 'ni yoru to / ni yotte', 'According to / depending on, by', 'N + によると · N + によって', [
    ['天気予報{によると}、明日は晴れるそうです。', 'According to the forecast, it will be sunny tomorrow.'],
    ['国{によって}習慣が違います。', 'Customs differ from country to country.'],
  ], { note: 'によると is usually followed by そうだ or らしい (hearsay).', wrong: ['について', 'にとって', 'として'] }),
  g('かどうか', 'ka dou ka', 'Whether or not', 'Plain form (N / A-na without だ) + かどうか', [
    ['明日来られる{かどうか}、まだわかりません。', 'I don’t know yet whether I can come tomorrow.'],
    ['この答えが正しい{かどうか}調べてください。', 'Please check whether this answer is right.'],
  ], { note: 'With a question word, use か alone: 何時に来るか教えてください.', wrong: ['のに', 'から', 'ので'] }),
  g('そうだ / らしい / ようだ / みたい', 'sou da / rashii / you da / mitai', 'Hearsay, appearance, supposition', 'Plain form + そうだ (I heard) · V-stem / A + そうだ (looks like) · plain + らしい / ようだ / みたいだ', [
    ['このケーキはおいし{そう}ですね。', 'This cake looks delicious.'],
    ['ニュースによると、事故があった{そう}です。', 'According to the news, there was an accident.'],
  ], { note: 'そう after the stem = it looks like; そう after the plain form = I heard. ようだ / みたいだ = it seems (from what I observe); らしい = apparently (from what I heard).', wrong: ['ばかり', 'ところ', 'はず'] }),
  g('たところ / たばかり', 'ta tokoro / ta bakari', 'Have just done', 'V-た + ところだ · V-た + ばかりだ', [
    ['今、家に着い{たところ}です。', 'I have just got home.'],
    ['先月日本に来{たばかり}です。', 'I only came to Japan last month.'],
  ], { note: 'たところ = the moment right after; たばかり = recently, from the speaker’s point of view (can be weeks).', wrong: ['たことがある', 'たほうがいい', 'てもいい'] }),
  g('てある', 'te aru', 'Has been done (resulting state, done on purpose)', 'N が + transitive V-て + ある', [
    ['壁に地図が貼っ{てあります}。', 'A map has been put up on the wall.'],
    ['ドアが開け{てあります}。', 'The door has been left open (on purpose).'],
  ], { note: 'Compare ドアが開いています (the door is open — no one in particular).', wrong: ['ています', 'てしまいます', 'てみます'] }),
  g('ておく', 'te oku', 'Do in advance; leave as is', 'V-て + おく (casual: とく)', [
    ['旅行の前にホテルを予約し{ておきます}。', 'I’ll book the hotel before the trip.'],
    ['窓は開け{ておいて}ください。', 'Please leave the window open.'],
  ], { wrong: ['てあげて', 'てもらって', 'てしまって'] }),
  g('てしまう', 'te shimau', 'Do completely; do by accident (regret)', 'V-て + しまう (casual: ちゃう / じゃう)', [
    ['宿題を全部やっ{てしまいました}。', 'I finished all my homework.'],
    ['電車に傘を忘れ{てしまいました}。', 'I (sadly) left my umbrella on the train.'],
  ], { wrong: ['ておきました', 'てみました', 'てありました'] }),
  g('とき', 'toki', 'When, at the time of', 'Plain form + とき · A-na な / N の + とき', [
    ['子どもの{とき}、北海道に住んでいました。', 'When I was a child, I lived in Hokkaido.'],
    ['日本へ行く{とき}、カメラを買いました。', 'I bought a camera when I was going to Japan (before going).'],
  ], { note: '行くとき = on the way / before going; 行ったとき = once there.', wrong: ['まで', 'ので', 'のに'] }),
  g('とても / あまり', 'totemo / amari', 'Very / not very', 'とても + positive · あまり + negative', [
    ['この映画は{とても}おもしろかったです。', 'This film was very interesting.'],
    ['今日は{あまり}寒くないです。', 'It’s not very cold today.'],
  ], { note: 'あまり with a negative = not very. あまりに(も) with a positive = too much.', wrong: ['もう', 'まだ', 'ずっと'] }),
  g('たい / ほしい / たがる', 'tai / hoshii / tagaru', 'Want (to do) — for me and for others', 'V-stem + たい · N が ほしい · V-て + ほしい · others: たがっている / ほしがっている', [
    ['新しいパソコンが{ほしい}です。', 'I want a new computer.'],
    ['弟は外国へ行き{たがっています}。', 'My little brother wants to go abroad.'],
  ], { note: 'V-て + ほしい = I want someone to do: 手伝ってほしい.', wrong: ['たいです', 'すぎです', 'やすいです'] }),
  g('てくる / ていく', 'te kuru / te iku', 'Change coming towards now / going on from now; go and come back', 'V-て + くる · V-て + いく', [
    ['だんだん暖かくなっ{てきました}。', 'It has been getting gradually warmer.'],
    ['ちょっとコンビニに行っ{てきます}。', 'I’m popping out to the convenience store (and coming back).'],
  ], { note: 'てくる = up to now (or towards the speaker); ていく = from now on (or away from the speaker).', wrong: ['てあります', 'ておきます', 'てみます'] }),
];
