import { g } from './types.ts';

// JLPT N5, in the order of the user's sheet (Guide du japonais). Explanations and examples are original.
export default [
  g('ある / いる', 'aru / iru', 'There is, to exist / to have', 'N が ある (things, plants) · N が いる (people, animals)', [
    ['机の上に本が{あります}。', 'There is a book on the desk.'],
    ['公園に子どもが{います}。', 'There are children in the park.'],
  ], { note: 'Use いる for anything that moves by itself (people, animals), ある for everything else, including events: 会議がある.', wrong: ['します', 'なります', 'できます'] }),
  g('あとで / てから', 'ato de / te kara', 'After doing', 'V-た + あとで · V-て + から · N の + あとで', [
    ['宿題をした{あとで}、テレビを見ます。', 'After doing my homework, I watch TV.'],
    ['手を洗っ{てから}、食べてください。', 'Please wash your hands before eating (after washing, eat).'],
  ], { note: 'てから stresses the order (first A, then B); あとで simply says B happens later than A.', wrong: ['まえに', 'ながら', 'ために'] }),
  g('てもいい', 'te mo ii', 'Permission: may, it is OK to', 'V-て + も いい (です)', [
    ['ここで写真を撮っ{てもいい}ですか。', 'May I take pictures here?'],
    ['もう帰っ{てもいい}ですよ。', 'You may go home now.'],
  ], { wrong: ['てはいけない', 'なければならない', 'たことがある'] }),
  g('まえに', 'mae ni', 'Before doing', 'V (dictionary form) + まえに · N の + まえに', [
    ['寝る{まえに}、歯をみがきます。', 'I brush my teeth before going to bed.'],
    ['食事の{まえに}薬を飲んでください。', 'Please take the medicine before meals.'],
  ], { note: 'The verb before まえに is always in the dictionary form, even when the sentence is in the past.', wrong: ['あとで', 'てから', 'ながら'] }),
  g('ちゅう / じゅう', 'chuu / juu', 'During (in the middle of) / throughout', 'N + 中', [
    ['父は今、会議{中}です。', 'My father is in a meeting right now.'],
    ['一日{中}雨が降っていました。', 'It rained all day long.'],
  ], { note: 'ちゅう = something is going on (会議中, 工事中). じゅう = over the whole time or place (一日中, 世界中).', wrong: ['まで', 'ごろ', 'ずつ'] }),
  g('から / ので', 'kara / node', 'Because, so', 'Plain or polite form + から · plain form + ので (な after a noun / A-na)', [
    ['雨が降っている{から}、出かけません。', 'It is raining, so I am not going out.'],
    ['頭が痛かった{ので}、早く寝ました。', 'I had a headache, so I went to bed early.'],
  ], { note: 'ので sounds softer and more objective; から is more direct and can end a sentence (… から です).', wrong: ['のに', 'けど', 'まで'] }),
  g('より / のほうが / ほど', 'yori / no hou ga / hodo', 'Comparisons: than / the one that is more / not as … as', 'A は B より … · A のほうが … · A は B ほど … ない', [
    ['東京は大阪{より}大きいです。', 'Tokyo is bigger than Osaka.'],
    ['今日は昨日{ほど}寒くないです。', 'Today is not as cold as yesterday.'],
  ], { note: 'ほど is always followed by a negative.', wrong: ['まで', 'だけ', 'しか'] }),
  g('ほうがいい', 'hou ga ii', 'Advice: you had better', 'V-た + ほうがいい · V-ない + ほうがいい', [
    ['熱があるなら、休んだ{ほうがいい}ですよ。', 'If you have a fever, you had better rest.'],
    ['夜遅く食べない{ほうがいい}です。', 'You had better not eat late at night.'],
  ], { note: 'To ask for advice: どうしたらいいですか (what should I do?).', wrong: ['つもりです', 'ことがある', 'ところです'] }),
  g('でしょう / だろう', 'deshou / darou', 'Probably; … right?', 'Plain form + でしょう (polite) / だろう (plain) · N / A-na directly', [
    ['明日は雨が降る{でしょう}。', 'It will probably rain tomorrow.'],
    ['あの人は先生{だろう}。', 'That person is probably a teacher.'],
  ], { note: 'With a rising tone, でしょう? asks for agreement: “…, right?”', wrong: ['ましょう', 'ください', 'ません'] }),
  g('だす / はじめる', 'dasu / hajimeru', 'To begin doing (suddenly / normally)', 'V-stem + 出す · V-stem + 始める', [
    ['急に雨が降り{出し}ました。', 'It suddenly started to rain.'],
    ['先月から日本語を習い{始め}ました。', 'I started learning Japanese last month.'],
  ], { note: '出す = a sudden, uncontrolled start (泣き出す, burst into tears). 始める = an ordinary start.', wrong: ['終わり', '続け', 'すぎ'] }),
  g('なければなりません', 'nakereba narimasen', 'Must, have to', 'V-ない (drop い) + ければなりません / なくてはいけません', [
    ['明日までにレポートを出さ{なければなりません}。', 'I have to hand in the report by tomorrow.'],
    ['毎日薬を飲ま{なければなりません}。', 'I must take medicine every day.'],
  ], { note: 'Casual speech shortens it: 行かなきゃ, 行かなくちゃ.', wrong: ['てもいいです', 'たことがあります', 'ないでください'] }),
  g('たことがある', 'ta koto ga aru', 'Experience: have done before', 'V-た + ことがある', [
    ['富士山に登っ{たことがあります}。', 'I have climbed Mount Fuji.'],
    ['すしを食べ{たことがありません}。', 'I have never eaten sushi.'],
  ], { wrong: ['てもいいです', 'なければなりません', 'ています'] }),
  g('て形', 'te-kei', 'The te-form: and, then (links actions)', 'Group 1: 書いて, 泳いで, 話して, 待って, 死んで, 読んで, 買って · Group 2: 食べて · する→して, くる→きて', [
    ['朝起き{て}、シャワーを浴びます。', 'I get up in the morning and take a shower.'],
    ['ちょっと待っ{て}ください。', 'Please wait a moment.'],
  ], { note: 'The te-form also builds requests (てください), ongoing actions (ている) and permission (てもいい). 行く is irregular: 行って.', wrong: ['た', 'ない', 'ます'] }),
  g('普通形', 'futsuu-kei', 'The plain form (dictionary, ない, た, なかった)', 'Used with friends and inside longer sentences', [
    ['明日、学校に{行く}?', 'Are you going to school tomorrow?'],
    ['昨日は何も{食べなかった}。', 'I didn’t eat anything yesterday.'],
  ], { note: 'Many patterns need the plain form before them: と思う, でしょう, ので, つもり.', wrong: ['行きました', '食べます', '行って'] }),
  g('ます形', 'masu-kei', 'The polite form: ます, ません, ました, ませんでした', 'V-stem + ます', [
    ['毎朝コーヒーを飲み{ます}。', 'I drink coffee every morning.'],
    ['昨日は雨が降り{ませんでした}。', 'It didn’t rain yesterday.'],
  ], { note: 'Group 1 verbs change u → i (飲む → 飲み), group 2 drop る (食べる → 食べ), する → し, くる → き.', wrong: ['ました', 'ません', 'ましょう'] }),
  g('つもり / 意向形と思う / 予定', 'tsumori / ou to omou / yotei', 'Intention, plans: I intend to / I think I will / it is planned', 'V (dict.) + つもり · V (volitional) + と思っています · N の / V + 予定', [
    ['夏休みに日本へ行く{つもり}です。', 'I intend to go to Japan in the summer holidays.'],
    ['来年、車を買お{うと思って}います。', 'I am thinking of buying a car next year.'],
  ], { note: '予定 is a fixed schedule (会議は三時の予定です); つもり is personal intention.', wrong: ['ことがある', 'ほうがいい', 'てもいい'] }),
  g('てはいけません', 'te wa ikemasen', 'Prohibition: must not', 'V-て + は いけません (casual: ちゃだめ)', [
    ['ここでたばこを吸っ{てはいけません}。', 'You must not smoke here.'],
    ['授業中に話し{てはいけません}。', 'You must not talk during class.'],
  ], { wrong: ['てもいいです', 'たことがあります', 'ています'] }),
  g('など', 'nado', 'And so on, things like', 'N + など', [
    ['りんごやバナナ{など}を買いました。', 'I bought apples, bananas and so on.'],
    ['休みの日は映画を見たり本を読んだり{など}します。', 'On days off I watch films, read books and the like.'],
  ], { wrong: ['まで', 'だけ', 'しか'] }),
  g('ないでください', 'naide kudasai', 'Please don’t', 'V-ない + でください', [
    ['ここに車を止め{ないでください}。', 'Please don’t park here.'],
    ['心配し{ないでください}。', 'Please don’t worry.'],
  ], { wrong: ['てください', 'なければなりません', 'てもいいです'] }),
  g('にいく / にくる', 'ni iku / ni kuru', 'Go / come (in order) to do', 'V-stem + に 行く / 来る · N (action noun) + に 行く', [
    ['デパートへ服を買い{に}行きます。', 'I am going to the department store to buy clothes.'],
    ['友だちが遊び{に}来ました。', 'A friend came over to hang out.'],
  ], { wrong: ['で', 'を', 'が'] }),
  g('もう / まだ', 'mou / mada', 'Already / not yet, still', 'もう + V-ました · まだ + V-ていません', [
    ['{もう}昼ご飯を食べましたか。', 'Have you already eaten lunch?'],
    ['いいえ、{まだ}食べていません。', 'No, I haven’t eaten yet.'],
  ], { note: 'The answer “not yet” uses ていません, not ませんでした.', wrong: ['とても', 'あまり', 'よく'] }),
  g('なる', 'naru', 'To become', 'A-い (い → く) + なる · A-na / N + に なる', [
    ['寒く{なりました}ね。', 'It has gotten cold, hasn’t it?'],
    ['兄は医者に{なりました}。', 'My older brother became a doctor.'],
  ], { wrong: ['しました', 'ありました', 'いました'] }),
  g('んです / のです', 'n desu / no desu', 'Explaining or asking for an explanation', 'Plain form + んです (な after N / A-na)', [
    ['どうして遅れた{んですか}。', 'Why were you late? (tell me what happened)'],
    ['頭が痛い{んです}。', 'The thing is, I have a headache.'],
  ], { note: 'It adds a nuance of explanation or interest; overusing it can sound insistent.', wrong: ['でしょうか', 'ましょうか', 'ませんか'] }),
  g('で (particle)', 'de', 'Place of an action; means; total', 'N + で', [
    ['図書館{で}勉強します。', 'I study at the library.'],
    ['バス{で}会社へ行きます。', 'I go to work by bus.'],
  ], { note: 'Place of existence uses に (図書館にいます); place of an action uses で.', wrong: ['に', 'を', 'が'] }),
  g('か (particle)', 'ka', 'Question; or', 'Sentence + か · N か N', [
    ['これはあなたの傘です{か}。', 'Is this your umbrella?'],
    ['コーヒー{か}紅茶はいかがですか。', 'Would you like coffee or tea?'],
  ], { wrong: ['よ', 'ね', 'を'] }),
  g('から (particle)', 'kara', 'From (starting point in time or space)', 'N + から', [
    ['授業は九時{から}です。', 'Class starts at nine (is from nine).'],
    ['フランス{から}来ました。', 'I came from France.'],
  ], { wrong: ['まで', 'へ', 'を'] }),
  g('まで (particle)', 'made', 'Until, as far as', 'N + まで · から … まで', [
    ['駅{まで}歩きましょう。', 'Let’s walk to the station.'],
    ['月曜日から金曜日{まで}働きます。', 'I work from Monday to Friday.'],
  ], { note: 'までに = by (a deadline): 五時までに帰ります.', wrong: ['から', 'で', 'が'] }),
  g('も (particle)', 'mo', 'Also, too; (with a negative) not … either', 'N + も (replaces は / が / を)', [
    ['私{も}学生です。', 'I am a student too.'],
    ['何{も}食べませんでした。', 'I didn’t eat anything.'],
  ], { wrong: ['は', 'を', 'で'] }),
  g('ね / よ', 'ne / yo', 'Sentence endings: … isn’t it? / I tell you', 'Sentence + ね / よ', [
    ['今日はいい天気です{ね}。', 'Nice weather today, isn’t it?'],
    ['この店のラーメンはおいしいです{よ}。', 'The ramen in this shop is good, you know.'],
  ], { note: 'ね seeks agreement about something both know; よ gives information the listener doesn’t have.', wrong: ['か', 'を', 'の'] }),
  g('に (particle)', 'ni', 'Time; destination; place of existence; target of an action', 'N + に', [
    ['七時{に}起きます。', 'I get up at seven.'],
    ['友だち{に}手紙を書きました。', 'I wrote a letter to a friend.'],
  ], { note: 'Relative times (今日, 明日, 毎朝) take no に.', wrong: ['を', 'で', 'が'] }),
  g('の (particle)', 'no', 'Possession, link between nouns', 'N + の + N', [
    ['これは私{の}かばんです。', 'This is my bag.'],
    ['日本語{の}先生はやさしいです。', 'The Japanese teacher is kind.'],
  ], { wrong: ['が', 'を', 'に'] }),
  g('は (particle)', 'wa', 'Topic marker: as for …', 'N + は (written は, read wa)', [
    ['私{は}フランス人です。', 'I am French.'],
    ['肉は食べますが、魚{は}食べません。', 'I eat meat, but fish I don’t.'],
  ], { note: 'は presents the topic or a contrast; が points at the subject, often new information.', wrong: ['を', 'へ', 'で'] }),
  g('を (particle)', 'o', 'Direct object; place passed through', 'N + を (written を, read o)', [
    ['毎朝新聞{を}読みます。', 'I read the newspaper every morning.'],
    ['この道{を}まっすぐ行ってください。', 'Go straight along this street.'],
  ], { wrong: ['に', 'が', 'の'] }),
  g('や (particle)', 'ya', 'And (incomplete list: among others)', 'N や N (など)', [
    ['かばんの中に本{や}ノートがあります。', 'In the bag there are books, notebooks and so on.'],
    ['京都{や}奈良に行きました。', 'I went to Kyoto, Nara and other places.'],
  ], { note: 'と lists everything; や lists examples.', wrong: ['を', 'で', 'へ'] }),
  g('できる / 可能形', 'dekiru / kanou-kei', 'Can, be able to', 'N が できる · V (dict.) + ことが できる · potential form: 書ける, 食べられる', [
    ['私は日本語が少し{できます}。', 'I can speak a little Japanese.'],
    ['ここで泳ぐ{ことができます}。', 'You can swim here.'],
  ], { note: 'With a potential verb, the object often takes が: 漢字が読めます.', wrong: ['なります', 'あります', 'しています'] }),
  g('ましょう / ましょうか / ませんか', 'mashou / mashou ka / masen ka', 'Let’s / shall I? / won’t you?', 'V-stem + ましょう · ましょうか · ませんか', [
    ['一緒に昼ご飯を食べ{ませんか}。', 'Won’t you have lunch with me?'],
    ['窓を開け{ましょうか}。', 'Shall I open the window?'],
  ], { note: 'ませんか is the politest invitation; ましょうか also offers help.', wrong: ['ました', 'ません', 'てください'] }),
  g('いちばん', 'ichiban', 'Superlative: the most', 'N の 中で … が いちばん …', [
    ['果物の中でりんごが{いちばん}好きです。', 'Of all fruits, I like apples the most.'],
    ['クラスで{いちばん}背が高いのは田中さんです。', 'The tallest person in the class is Tanaka.'],
  ], { note: 'Written styles use 最も (mottomo) and the prefix 最 (sai): 最高, 最新.', wrong: ['もっと', 'あまり', 'ちょっと'] }),
  g('たい', 'tai', 'Want to (do)', 'V-stem + たい (conjugates like an い-adjective)', [
    ['冷たい水が飲み{たい}です。', 'I want to drink cold water.'],
    ['今日はどこへも行き{たくない}です。', 'I don’t want to go anywhere today.'],
  ], { note: 'たい is for the speaker (or a question to the listener). For a third person, use たがっている.', wrong: ['ます', 'ました', 'ません'] }),
  g('たり…たり', 'tari … tari', 'Doing things like A and B', 'V-た + り, V-た + り する', [
    ['週末は掃除をし{たり}、買い物をしたりします。', 'On weekends I do things like cleaning and shopping.'],
    ['昨日は本を読んだり、音楽を聞い{たり}しました。', 'Yesterday I read books, listened to music and so on.'],
  ], { wrong: ['て', 'ても', 'ながら'] }),
  g('ている', 'te iru', 'Action in progress; resulting state; habit', 'V-て + いる', [
    ['今、雨が降っ{ています}。', 'It is raining now.'],
    ['姉は結婚し{ています}。', 'My older sister is married.'],
  ], { note: 'With change verbs (結婚する, 来る, 知る) ている describes the resulting state.', wrong: ['てあります', 'てしまいます', 'てみます'] }),
];
