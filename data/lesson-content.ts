export type LessonVocabulary = { japanese: string; kana: string; romaji: string; meaning: string };
export type LessonLevel = { label: string; jlpt: string; focus: string; grammar: string; practice: string };
export type LessonEditorial = {
  overview: string;
  culturalNote: string;
  phrase: { japanese: string; romaji: string; meaning: string };
  vocabulary: LessonVocabulary[];
  levels: { beginner: LessonLevel; intermediate: LessonLevel; advanced: LessonLevel };
  reflection: string;
};

// Original JGT learning drafts written for the member preview. These are editorial
// starting points, not transcriptions of Yurino's original Google Sites pages.
export const lessonEditorial: Record<number, LessonEditorial> = {
  1: {
    overview: "Learn how to recognise everyday food, read a simple menu and order politely in a Japanese restaurant.",
    culturalNote: "Many Japanese menus use photographs, food models or short descriptions. At busy restaurants, staff may first ask how many people are dining; wait to be guided to a table unless the restaurant clearly uses a ticket machine or self-service system.",
    phrase: { japanese: "これを一つください。", romaji: "Kore o hitotsu kudasai.", meaning: "One of these, please." },
    vocabulary: [
      { japanese: "食べ物", kana: "たべもの", romaji: "tabemono", meaning: "food" },
      { japanese: "料理", kana: "りょうり", romaji: "ryōri", meaning: "cuisine / dish" },
      { japanese: "注文", kana: "ちゅうもん", romaji: "chūmon", meaning: "order" },
      { japanese: "材料", kana: "ざいりょう", romaji: "zairyō", meaning: "ingredients" }
    ],
    levels: {
      beginner: { label: "Beginner", jlpt: "Indicative: N5–N4", focus: "Name common foods and order one item using a polite request.", grammar: "これ / それ + を + number + ください. Use が with 好きです: ご飯が好きです。", practice: "Choose three foods and say: これは何ですか。これをください。" },
      intermediate: { label: "Intermediate", jlpt: "Indicative: N3–N2", focus: "Ask about ingredients, preparation and dietary preferences.", grammar: "何が入っていますか; ～が入っています; ～抜きでお願いします。", practice: "Role-play asking whether a dish contains an ingredient and requesting it without that ingredient." },
      advanced: { label: "Advanced", jlpt: "Indicative: N2–N1", focus: "Describe flavour, texture, regional variation and food memories with nuance.", grammar: "～に比べて; ～というより; 地域によって味付けが異なります。", practice: "Give a one-minute review comparing two dishes and supporting your opinion with sensory details." }
    },
    reflection: "What food would you recommend to a first-time visitor to Japan, and how would you describe its texture?"
  },
  2: {
    overview: "Explore drinks in Japan, from water and tea to coffee, soft drinks and sake vocabulary.",
    culturalNote: "お冷 (ohiya) is commonly served water in many casual restaurants. Drink customs vary by setting; sake is often discussed by serving temperature and style, while coffee culture ranges from kissaten to modern speciality cafés.",
    phrase: { japanese: "おすすめの飲み物は何ですか。", romaji: "Osusume no nomimono wa nan desu ka?", meaning: "What drink do you recommend?" },
    vocabulary: [
      { japanese: "飲み物", kana: "のみもの", romaji: "nomimono", meaning: "drink" },
      { japanese: "お茶", kana: "おちゃ", romaji: "ocha", meaning: "tea" },
      { japanese: "コーヒー", kana: "こーひー", romaji: "kōhī", meaning: "coffee" },
      { japanese: "日本酒", kana: "にほんしゅ", romaji: "nihonshu", meaning: "Japanese sake" }
    ],
    levels: {
      beginner: { label: "Beginner", jlpt: "Indicative: N5–N4", focus: "Name drinks and order hot, iced or cold options.", grammar: "～をください; hotto / aisu; ～がいいです。", practice: "Order a tea and a coffee, specifying whether each should be hot or iced." },
      intermediate: { label: "Intermediate", jlpt: "Indicative: N3–N2", focus: "Describe sweetness, bitterness, aroma and personal preferences.", grammar: "甘さ控えめ; 香りがする; ～より～のほうが好きです。", practice: "Compare two drinks and explain which you prefer and why." },
      advanced: { label: "Advanced", jlpt: "Indicative: N2–N1", focus: "Discuss brewing, regional products and the vocabulary of sake and coffee tasting.", grammar: "～に由来する; ～を引き出す; ～として知られている。", practice: "Introduce one Japanese tea, coffee or sake tradition in a short cultural presentation." }
    },
    reflection: "Which drink best represents a place you know? Describe its aroma and the occasion when people enjoy it."
  },
  3: {
    overview: "Talk about breakfast, bread, morning routines and the language of making and smelling food.",
    culturalNote: "A Japanese breakfast may include rice, miso soup, grilled fish and pickles, but toast, pastries and café breakfasts are also familiar. Avoid presenting either style as universal: routines differ by household, region and generation.",
    phrase: { japanese: "朝ごはんは何を食べますか。", romaji: "Asagohan wa nani o tabemasu ka?", meaning: "What do you eat for breakfast?" },
    vocabulary: [
      { japanese: "朝ごはん", kana: "あさごはん", romaji: "asagohan", meaning: "breakfast" },
      { japanese: "食パン", kana: "しょくぱん", romaji: "shokupan", meaning: "Japanese milk bread loaf" },
      { japanese: "焼く", kana: "やく", romaji: "yaku", meaning: "to grill / bake" },
      { japanese: "香り", kana: "かおり", romaji: "kaori", meaning: "aroma" }
    ],
    levels: {
      beginner: { label: "Beginner", jlpt: "Indicative: N5–N4", focus: "Describe what you eat and drink in the morning.", grammar: "Time + に; ～を食べます; ～と～を飲みます。", practice: "Describe your usual breakfast in four simple sentences." },
      intermediate: { label: "Intermediate", jlpt: "Indicative: N3–N2", focus: "Explain a recipe or sequence of morning tasks.", grammar: "まず; 次に; ～てから; ～ながら。", practice: "Explain how to prepare toast or a simple Japanese breakfast using sequence words." },
      advanced: { label: "Advanced", jlpt: "Indicative: N2–N1", focus: "Compare breakfast habits and discuss how work, school and lifestyle shape them.", grammar: "一方で; ～傾向がある; ～に左右される。", practice: "Write a short comparison of two breakfast cultures without generalising about everyone." }
    },
    reflection: "What does a typical morning meal tell us about daily rhythm and local food culture?"
  },
  4: {
    overview: "Navigate convenience stores, snacks, sweets and the language used to choose, pay for and describe them.",
    culturalNote: "Japanese convenience stores are often called konbini. Their services and seasonal product ranges can make them useful everyday stops, but availability and services vary by chain and location.",
    phrase: { japanese: "温めてもらえますか。", romaji: "Atatamete moraemasu ka?", meaning: "Could you heat this up for me?" },
    vocabulary: [
      { japanese: "コンビニ", kana: "こんびに", romaji: "konbini", meaning: "convenience store" },
      { japanese: "お菓子", kana: "おかし", romaji: "okashi", meaning: "sweets / snacks" },
      { japanese: "新商品", kana: "しんしょうひん", romaji: "shinshōhin", meaning: "new product" },
      { japanese: "袋", kana: "ふくろ", romaji: "fukuro", meaning: "bag" }
    ],
    levels: {
      beginner: { label: "Beginner", jlpt: "Indicative: N5–N4", focus: "Ask for an item, a bag or reheating.", grammar: "～をください; 袋は要りますか; 温めますか。", practice: "Role-play buying a snack and answering the cashier's questions." },
      intermediate: { label: "Intermediate", jlpt: "Indicative: N3–N2", focus: "Read packaging and compare flavours, ingredients and seasonal products.", grammar: "～味; 期間限定; ～が含まれている。", practice: "Describe a snack's packaging and ingredients to a friend." },
      advanced: { label: "Advanced", jlpt: "Indicative: N2–N1", focus: "Analyse convenience-store design, consumer habits and seasonal marketing.", grammar: "～を通じて; ～を背景に; ～に応じて。", practice: "Give a balanced presentation on how konbini fit into contemporary urban life." }
    },
    reflection: "Choose a seasonal snack and explain how its packaging communicates its appeal."
  },
  5: {
    overview: "Use Japanese to choose songs, navigate karaoke and talk about music and performance.",
    culturalNote: "Karaoke is commonly enjoyed in private rooms with friends, colleagues or family. Song selection, turn-taking and the atmosphere vary by group; it is not necessary to be a confident singer to participate.",
    phrase: { japanese: "次はこの曲を歌いたいです。", romaji: "Tsugi wa kono kyoku o utaitai desu.", meaning: "I'd like to sing this song next." },
    vocabulary: [
      { japanese: "歌", kana: "うた", romaji: "uta", meaning: "song" },
      { japanese: "曲", kana: "きょく", romaji: "kyoku", meaning: "piece / track" },
      { japanese: "歌詞", kana: "かし", romaji: "kashi", meaning: "lyrics" },
      { japanese: "音程", kana: "おんてい", romaji: "ontei", meaning: "pitch" }
    ],
    levels: {
      beginner: { label: "Beginner", jlpt: "Indicative: N5–N4", focus: "Say what music you like and ask someone to choose a song.", grammar: "～が好きです; ～たいです; 何を歌いますか。", practice: "Introduce one favourite song and say why you like it." },
      intermediate: { label: "Intermediate", jlpt: "Indicative: N3–N2", focus: "Talk about lyrics, mood, genre and memories connected with a song.", grammar: "～気分になる; ～を思い出す; ～という印象がある。", practice: "Explain the mood of a song without translating its lyrics word for word." },
      advanced: { label: "Advanced", jlpt: "Indicative: N2–N1", focus: "Discuss music as cultural expression and compare performance contexts.", grammar: "～を象徴する; ～に影響を与える; ～と受け止められる。", practice: "Deliver a short introduction to a Japanese artist or music trend, with cultural context." }
    },
    reflection: "How can a song communicate a feeling or memory that is difficult to explain directly?"
  },
  6: {
    overview: "Explore Tōhoku through regional geography, travel planning, landscapes and local culture.",
    culturalNote: "Tōhoku refers to the northeastern region of Honshū and includes six prefectures. It is not one single cultural or linguistic experience: coastlines, mountains, festivals, food and dialects differ across the region.",
    phrase: { japanese: "東北を旅行してみたいです。", romaji: "Tōhoku o ryokō shite mitai desu.", meaning: "I'd like to travel around Tōhoku." },
    vocabulary: [
      { japanese: "東北", kana: "とうほく", romaji: "Tōhoku", meaning: "northeastern Japan" },
      { japanese: "県", kana: "けん", romaji: "ken", meaning: "prefecture" },
      { japanese: "海岸", kana: "かいがん", romaji: "kaigan", meaning: "coast" },
      { japanese: "祭り", kana: "まつり", romaji: "matsuri", meaning: "festival" }
    ],
    levels: {
      beginner: { label: "Beginner", jlpt: "Indicative: N5–N4", focus: "Name destinations and say where you want to go.", grammar: "～へ行きたいです; ～にあります; どこですか。", practice: "Choose one Tōhoku prefecture and make a simple two-stop travel plan." },
      intermediate: { label: "Intermediate", jlpt: "Indicative: N3–N2", focus: "Describe a route, travel time and seasonal reason for visiting.", grammar: "～を経由して; ～に向かう; ～に合わせて。", practice: "Explain how to travel from one city to a festival or coastal area." },
      advanced: { label: "Advanced", jlpt: "Indicative: N2–N1", focus: "Discuss regional identity, depopulation, tourism and recovery with sensitivity.", grammar: "～を背景として; ～が課題となっている; ～に取り組む。", practice: "Present a balanced regional profile using reliable facts and avoiding stereotypes." }
    },
    reflection: "What makes a regional destination distinctive beyond its most famous tourist attraction?"
  },
  7: {
    overview: "Discover Mount Fuji and Shizuoka through geography, tea landscapes, walking routes and responsible travel language.",
    culturalNote: "Mount Fuji straddles Shizuoka and Yamanashi prefectures and is a cultural and natural landmark. Weather, access rules and trail arrangements change by season, so travellers should check current official guidance before climbing.",
    phrase: { japanese: "富士山がきれいに見えます。", romaji: "Fujisan ga kirei ni miemasu.", meaning: "Mount Fuji is beautifully visible." },
    vocabulary: [
      { japanese: "富士山", kana: "ふじさん", romaji: "Fujisan", meaning: "Mount Fuji" },
      { japanese: "景色", kana: "けしき", romaji: "keshiki", meaning: "scenery" },
      { japanese: "茶畑", kana: "ちゃばたけ", romaji: "chabatake", meaning: "tea field" },
      { japanese: "登山", kana: "とざん", romaji: "tozan", meaning: "mountain climbing" }
    ],
    levels: {
      beginner: { label: "Beginner", jlpt: "Indicative: N5–N4", focus: "Describe landscapes and say what you can see.", grammar: "～が見えます; ～はきれいです; ～から～まで。", practice: "Describe a photograph of Mount Fuji using three adjectives and one location phrase." },
      intermediate: { label: "Intermediate", jlpt: "Indicative: N3–N2", focus: "Explain a walking route, transport choice and weather conditions.", grammar: "～によって; ～場合は; ～ておく。", practice: "Give a visitor a simple route plan and explain what to prepare." },
      advanced: { label: "Advanced", jlpt: "Indicative: N2–N1", focus: "Discuss heritage, conservation and tourism pressure around iconic landscapes.", grammar: "～と同時に; ～が求められる; ～を維持する。", practice: "Write a short responsible-travel guide to a nature destination." }
    },
    reflection: "How can visitors enjoy a famous natural site while helping protect it?"
  },
  8: {
    overview: "Travel through Kansai and compare regional speech, food, history and city-to-city travel.",
    culturalNote: "Kansai includes several prefectures and cities, not just Osaka and Kyoto. The region has varied dialects and local identities; avoid treating Kansai-ben as a single uniform way of speaking.",
    phrase: { japanese: "関西では何を食べるのがおすすめですか。", romaji: "Kansai de wa nani o taberu no ga osusume desu ka?", meaning: "What do you recommend eating in Kansai?" },
    vocabulary: [
      { japanese: "関西", kana: "かんさい", romaji: "Kansai", meaning: "Kansai region" },
      { japanese: "方言", kana: "ほうげん", romaji: "hōgen", meaning: "dialect" },
      { japanese: "名物", kana: "めいぶつ", romaji: "meibutsu", meaning: "local speciality" },
      { japanese: "乗り換え", kana: "のりかえ", romaji: "norikae", meaning: "transfer" }
    ],
    levels: {
      beginner: { label: "Beginner", jlpt: "Indicative: N5–N4", focus: "Ask for recommendations and identify destinations.", grammar: "～で有名です; ～に行きます; おすすめは何ですか。", practice: "Plan a simple day in one Kansai city with two places and one local food." },
      intermediate: { label: "Intermediate", jlpt: "Indicative: N3–N2", focus: "Compare places and recognise a few common regional expressions.", grammar: "～と比べて; ～らしい; ～と言われている。", practice: "Compare Osaka and Kyoto as visitor destinations without reducing either to a stereotype." },
      advanced: { label: "Advanced", jlpt: "Indicative: N2–N1", focus: "Discuss how dialect, history and tourism shape regional identity.", grammar: "～に根ざす; ～を反映する; ～という側面がある。", practice: "Explain one regional language feature and its social context." }
    },
    reflection: "How does language help communicate a sense of local identity?"
  },
  9: {
    overview: "Understand kanji as one part of the Japanese writing system and build a strategy for reading unfamiliar characters.",
    culturalNote: "Japanese writing combines kanji, hiragana and katakana. A kanji can have multiple readings depending on the word and context; learning it only as a single English meaning can be misleading.",
    phrase: { japanese: "この漢字は何と読みますか。", romaji: "Kono kanji wa nan to yomimasu ka?", meaning: "How do you read this kanji?" },
    vocabulary: [
      { japanese: "漢字", kana: "かんじ", romaji: "kanji", meaning: "kanji characters" },
      { japanese: "音読み", kana: "おんよみ", romaji: "onyomi", meaning: "Sino-Japanese reading" },
      { japanese: "訓読み", kana: "くんよみ", romaji: "kunyomi", meaning: "native Japanese reading" },
      { japanese: "熟語", kana: "じゅくご", romaji: "jukugo", meaning: "compound word" }
    ],
    levels: {
      beginner: { label: "Beginner", jlpt: "Indicative: N5–N4", focus: "Recognise high-frequency kanji in signs, dates and everyday words.", grammar: "Notice kanji inside complete vocabulary items; practise readings in context.", practice: "Make five vocabulary cards with the full word, kana reading and one example sentence." },
      intermediate: { label: "Intermediate", jlpt: "Indicative: N3–N2", focus: "Use radicals, compounds and context to infer meaning.", grammar: "～という意味; ～と読む; ～から成る。", practice: "Compare two compounds that share a kanji and explain how their meanings differ." },
      advanced: { label: "Advanced", jlpt: "Indicative: N2–N1", focus: "Analyse register, historical layers and reading choices in complex text.", grammar: "文脈に依存する; 語源; 表記上の選択。", practice: "Annotate a short paragraph, explaining why its kanji and kana choices matter." }
    },
    reflection: "Which strategy helps you remember a kanji more reliably: shape, sound, meaning or a complete word?"
  },
  10: {
    overview: "Practise polite Japanese for greetings, apologies, requests and everyday social situations.",
    culturalNote: "Politeness in Japanese depends on relationship, setting and purpose. Keigo is not simply a more polite version of every sentence; choose expressions that fit the context and avoid assuming that one formula works everywhere.",
    phrase: { japanese: "お手数をおかけして申し訳ありません。", romaji: "Otesū o okake shite mōshiwake arimasen.", meaning: "I'm sorry for the trouble I've caused." },
    vocabulary: [
      { japanese: "礼儀", kana: "れいぎ", romaji: "reigi", meaning: "manners / courtesy" },
      { japanese: "敬語", kana: "けいご", romaji: "keigo", meaning: "honorific language" },
      { japanese: "謝る", kana: "あやまる", romaji: "ayamaru", meaning: "to apologise" },
      { japanese: "遠慮", kana: "えんりょ", romaji: "enryo", meaning: "restraint / consideration" }
    ],
    levels: {
      beginner: { label: "Beginner", jlpt: "Indicative: N5–N4", focus: "Use greetings, thank-you phrases and simple apologies.", grammar: "すみません; ありがとうございます; ～てもいいですか。", practice: "Practise asking permission and apologising for a small everyday mistake." },
      intermediate: { label: "Intermediate", jlpt: "Indicative: N3–N2", focus: "Adjust requests for service, school and workplace contexts.", grammar: "～ていただけますか; ～てもよろしいでしょうか; 恐れ入りますが。", practice: "Rewrite a direct request into a considerate, natural request." },
      advanced: { label: "Advanced", jlpt: "Indicative: N2–N1", focus: "Distinguish sonkeigo, kenjōgo and teineigo and discuss pragmatic nuance.", grammar: "尊敬語・謙譲語・丁寧語; 立場と場面に応じた表現。", practice: "Explain why a particular honorific choice fits one scenario but not another." }
    },
    reflection: "When does being considerate matter more than using the most formal expression?"
  },
  11: {
    overview: "Explore Japanese comedy (owarai), performance formats and the language of humour.",
    culturalNote: "Manzai often features a boke and a tsukkomi, but Japanese comedy includes many other formats, performers and regional traditions. Humour is context-sensitive; timing, shared knowledge and wordplay can be as important as vocabulary.",
    phrase: { japanese: "その言い方がおもしろいですね。", romaji: "Sono iikata ga omoshiroi desu ne.", meaning: "That's an interesting/funny way to put it." },
    vocabulary: [
      { japanese: "お笑い", kana: "おわらい", romaji: "owarai", meaning: "comedy" },
      { japanese: "漫才", kana: "まんざい", romaji: "manzai", meaning: "comic duo routine" },
      { japanese: "ボケ", kana: "ぼけ", romaji: "boke", meaning: "comic fool / setup role" },
      { japanese: "ツッコミ", kana: "つっこみ", romaji: "tsukkomi", meaning: "straight-man retort" }
    ],
    levels: {
      beginner: { label: "Beginner", jlpt: "Indicative: N5–N4", focus: "React to something funny and describe a simple situation.", grammar: "おもしろい; びっくりしました; ～と思います。", practice: "Describe a funny everyday misunderstanding in three short sentences." },
      intermediate: { label: "Intermediate", jlpt: "Indicative: N3–N2", focus: "Identify setup, punchline, exaggeration and contrast in a short comedy exchange.", grammar: "～のに; まさか; つまり; それに対して。", practice: "Summarise a short, rights-cleared comedy clip and explain where the humour comes from." },
      advanced: { label: "Advanced", jlpt: "Indicative: N2–N1", focus: "Analyse wordplay, timing, social context and the limits of direct translation.", grammar: "含み; 皮肉; 語呂合わせ; 文脈に依存する笑い。", practice: "Explain why a joke may not translate directly and propose a culturally sensitive explanation." }
    },
    reflection: "What gets lost when a joke is translated literally?"
  },
  12: {
    overview: "Use Japanese for train travel, Shinkansen journeys, station navigation and practical announcements.",
    culturalNote: "Japan's rail network includes different operators, ticket types and service categories. Shinkansen is a high-speed rail system, while local and limited express services have different stopping patterns and ticket requirements.",
    phrase: { japanese: "この電車は東京に行きますか。", romaji: "Kono densha wa Tōkyō ni ikimasu ka?", meaning: "Does this train go to Tokyo?" },
    vocabulary: [
      { japanese: "電車", kana: "でんしゃ", romaji: "densha", meaning: "train" },
      { japanese: "新幹線", kana: "しんかんせん", romaji: "shinkansen", meaning: "bullet train" },
      { japanese: "駅", kana: "えき", romaji: "eki", meaning: "station" },
      { japanese: "乗り場", kana: "のりば", romaji: "noriba", meaning: "boarding area / platform" }
    ],
    levels: {
      beginner: { label: "Beginner", jlpt: "Indicative: N5–N4", focus: "Ask where a platform is and confirm a destination.", grammar: "～番線; ～行き; どこで乗りますか。", practice: "Ask for the platform and confirm whether a train goes to your destination." },
      intermediate: { label: "Intermediate", jlpt: "Indicative: N3–N2", focus: "Explain transfers, service types and arrival times.", grammar: "乗り換える; ～に間に合う; ～の次に。", practice: "Explain a two-transfer journey and what to do if you miss a connection." },
      advanced: { label: "Advanced", jlpt: "Indicative: N2–N1", focus: "Interpret formal announcements and discuss rail systems and accessibility.", grammar: "運行状況; 遅延; 振替輸送; ～に伴い。", practice: "Paraphrase a service disruption announcement in clear, calm Japanese." }
    },
    reflection: "What information do you need to feel confident changing trains in an unfamiliar station?"
  },
  13: {
    overview: "Learn language for Japanese workplaces, companies, introductions and professional communication.",
    culturalNote: "Japanese workplaces vary widely by industry, company size and generation. Traditional business etiquette remains relevant in some settings, while other organisations use more informal and international practices.",
    phrase: { japanese: "いつもお世話になっております。", romaji: "Itsumo osewa ni natte orimasu.", meaning: "A conventional polite business greeting." },
    vocabulary: [
      { japanese: "会社", kana: "かいしゃ", romaji: "kaisha", meaning: "company" },
      { japanese: "仕事", kana: "しごと", romaji: "shigoto", meaning: "work / job" },
      { japanese: "会議", kana: "かいぎ", romaji: "kaigi", meaning: "meeting" },
      { japanese: "担当", kana: "たんとう", romaji: "tantō", meaning: "person in charge" }
    ],
    levels: {
      beginner: { label: "Beginner", jlpt: "Indicative: N5–N4", focus: "Introduce your job, company and daily tasks.", grammar: "～で働いています; ～を担当しています; ～が得意です。", practice: "Give a short self-introduction for a first meeting." },
      intermediate: { label: "Intermediate", jlpt: "Indicative: N3–N2", focus: "Make requests, arrange meetings and report progress.", grammar: "～について; ～までに; ～ことになりました。", practice: "Write a concise meeting request and a follow-up message." },
      advanced: { label: "Advanced", jlpt: "Indicative: N2–N1", focus: "Manage register, negotiation and indirect disagreement.", grammar: "差し支えなければ; ～という認識です; ～を踏まえて。", practice: "Respond diplomatically to a proposal you partly disagree with." }
    },
    reflection: "How can you sound clear and professional without making a message unnecessarily complicated?"
  },
  14: {
    overview: "Build vocabulary for Japanese history and learn to discuss periods, events and historical interpretation.",
    culturalNote: "Japan's history spans many periods and regions. Historical accounts may differ in emphasis and interpretation; distinguish a date or event from the way later generations remember it.",
    phrase: { japanese: "この建物はいつ建てられましたか。", romaji: "Kono tatemono wa itsu tateraremashita ka?", meaning: "When was this building constructed?" },
    vocabulary: [
      { japanese: "歴史", kana: "れきし", romaji: "rekishi", meaning: "history" },
      { japanese: "時代", kana: "じだい", romaji: "jidai", meaning: "period / era" },
      { japanese: "文化財", kana: "ぶんかざい", romaji: "bunkazai", meaning: "cultural property" },
      { japanese: "資料", kana: "しりょう", romaji: "shiryō", meaning: "source material / document" }
    ],
    levels: {
      beginner: { label: "Beginner", jlpt: "Indicative: N5–N4", focus: "Ask when something was built or what period it belongs to.", grammar: "いつ; ～年に; ～時代です。", practice: "Describe one historical place using its name, location and approximate period." },
      intermediate: { label: "Intermediate", jlpt: "Indicative: N3–N2", focus: "Explain a sequence of events and distinguish cause from result.", grammar: "その後; ～によって; ～ために; ～結果。", practice: "Create a short timeline with three events and connecting expressions." },
      advanced: { label: "Advanced", jlpt: "Indicative: N2–N1", focus: "Compare historical interpretations and evaluate sources.", grammar: "史料によれば; ～と解釈されている; 一概には言えない。", practice: "Compare two accounts of one historical topic and identify their differing perspectives." }
    },
    reflection: "What is the difference between remembering a historical event and explaining it?"
  },
  15: {
    overview: "Explore onsen vocabulary, bathing etiquette and ways to describe relaxation and wellbeing.",
    culturalNote: "Onsen are hot springs, while sentō are public bathhouses that are not necessarily supplied by natural hot springs. Facilities have their own rules; check signs, washing arrangements, tattoo policies and bathing guidance before entering.",
    phrase: { japanese: "入浴する前に体を洗います。", romaji: "Nyūyoku suru mae ni karada o araimasu.", meaning: "Wash your body before bathing." },
    vocabulary: [
      { japanese: "温泉", kana: "おんせん", romaji: "onsen", meaning: "hot spring" },
      { japanese: "銭湯", kana: "せんとう", romaji: "sentō", meaning: "public bathhouse" },
      { japanese: "露天風呂", kana: "ろてんぶろ", romaji: "rotenburo", meaning: "open-air bath" },
      { japanese: "脱衣所", kana: "だついじょ", romaji: "datsuijo", meaning: "changing room" }
    ],
    levels: {
      beginner: { label: "Beginner", jlpt: "Indicative: N5–N4", focus: "Recognise bathhouse areas and understand simple instructions.", grammar: "～の前に; ～てから; ～ないでください。", practice: "Put five basic bathing steps in order and describe them." },
      intermediate: { label: "Intermediate", jlpt: "Indicative: N3–N2", focus: "Ask about facilities, water temperature and house rules.", grammar: "～ても大丈夫ですか; ～ことができます; ～場合があります。", practice: "Ask a staff member about towels, lockers and facility rules." },
      advanced: { label: "Advanced", jlpt: "Indicative: N2–N1", focus: "Discuss the history, regional variation and contemporary challenges of hot-spring tourism.", grammar: "～に支えられている; ～をめぐって; ～が見直されている。", practice: "Write a thoughtful introduction to an onsen town for an international visitor." }
    },
    reflection: "How do shared spaces balance personal comfort with consideration for other visitors?"
  },
  16: {
    overview: "Learn words for good fortune, wishes, omikuji and seasonal customs without treating beliefs as universal.",
    culturalNote: "Omikuji are written fortunes often found at shrines and temples. Interpretations and practices vary; some visitors tie a fortune at the site, while others take it home. Present these customs respectfully rather than as guarantees of future events.",
    phrase: { japanese: "今年はいい年になりますように。", romaji: "Kotoshi wa ii toshi ni narimasu yō ni.", meaning: "May this year be a good one." },
    vocabulary: [
      { japanese: "幸運", kana: "こううん", romaji: "kōun", meaning: "good fortune" },
      { japanese: "おみくじ", kana: "おみくじ", romaji: "omikuji", meaning: "fortune slip" },
      { japanese: "願い", kana: "ねがい", romaji: "negai", meaning: "wish" },
      { japanese: "縁起", kana: "えんぎ", romaji: "engi", meaning: "luck / auspiciousness" }
    ],
    levels: {
      beginner: { label: "Beginner", jlpt: "Indicative: N5–N4", focus: "Express a wish and describe a simple hope for the future.", grammar: "～たいです; ～になりますように; 今年は～。", practice: "Write one wish for the coming year in Japanese." },
      intermediate: { label: "Intermediate", jlpt: "Indicative: N3–N2", focus: "Describe omikuji and explain what a fortune slip says.", grammar: "～と書いてあります; ～という意味です; ～ように願う。", practice: "Summarise a sample fortune and explain its advice in your own words." },
      advanced: { label: "Advanced", jlpt: "Indicative: N2–N1", focus: "Discuss symbolism, belief, custom and personal interpretation sensitively.", grammar: "象徴する; 信仰の有無にかかわらず; ～として親しまれている。", practice: "Write a cultural note distinguishing a common custom from an individual belief." }
    },
    reflection: "How can you describe a tradition respectfully to someone who may not share its beliefs?"
  },
  17: {
    overview: "Explore clothing, vintage shopping and kimono vocabulary, from everyday garments to traditional dress.",
    culturalNote: "Kimono is not one single outfit or style. Patterns, fabrics, accessories and formality vary by occasion, season, age conventions and region. Vintage shops may use specialist condition and measurement descriptions.",
    phrase: { japanese: "試着してもいいですか。", romaji: "Shichaku shite mo ii desu ka?", meaning: "May I try this on?" },
    vocabulary: [
      { japanese: "着物", kana: "きもの", romaji: "kimono", meaning: "kimono" },
      { japanese: "古着", kana: "ふるぎ", romaji: "furugi", meaning: "second-hand clothing" },
      { japanese: "柄", kana: "がら", romaji: "gara", meaning: "pattern" },
      { japanese: "帯", kana: "おび", romaji: "obi", meaning: "kimono sash" }
    ],
    levels: {
      beginner: { label: "Beginner", jlpt: "Indicative: N5–N4", focus: "Name clothing and ask about size, colour and trying something on.", grammar: "～を着ます; ～色; ～てもいいですか。", practice: "Describe an outfit using colour, item and one adjective." },
      intermediate: { label: "Intermediate", jlpt: "Indicative: N3–N2", focus: "Discuss fabric, fit, condition and occasions.", grammar: "～に合う; ～向け; ～に使われる。", practice: "Ask a shop assistant about a garment's material, size and condition." },
      advanced: { label: "Advanced", jlpt: "Indicative: N2–N1", focus: "Discuss fashion history, reuse and the changing role of traditional dress.", grammar: "～を受け継ぐ; ～を再解釈する; ～に伴って。", practice: "Present a balanced comparison of contemporary fashion and kimono culture." }
    },
    reflection: "What can clothing communicate about occasion, identity and personal taste?"
  },
  18: {
    overview: "Describe fragrance, perfume notes and the sensory language of scent.",
    culturalNote: "Fragrance preferences are personal and shaped by context. In shared spaces, subtlety may be appreciated by some people, but avoid claiming there is one universal Japanese attitude toward perfume.",
    phrase: { japanese: "落ち着いた香りが好きです。", romaji: "Ochitsuita kaori ga suki desu.", meaning: "I like a calm, understated scent." },
    vocabulary: [
      { japanese: "香水", kana: "こうすい", romaji: "kōsui", meaning: "perfume" },
      { japanese: "香り", kana: "かおり", romaji: "kaori", meaning: "scent / aroma" },
      { japanese: "柑橘系", kana: "かんきつけい", romaji: "kankitsukei", meaning: "citrus-based" },
      { japanese: "ほのか", kana: "ほのか", romaji: "honoka", meaning: "faint / subtle" }
    ],
    levels: {
      beginner: { label: "Beginner", jlpt: "Indicative: N5–N4", focus: "Say whether you like a scent and describe it with simple adjectives.", grammar: "～が好きです; いい香り; 強い / 弱い。", practice: "Describe a familiar smell using three simple adjectives." },
      intermediate: { label: "Intermediate", jlpt: "Indicative: N3–N2", focus: "Describe fragrance families and how a scent changes over time.", grammar: "最初は～ですが、後から～; ～のような香り。", practice: "Give a short fragrance review using top, middle and base note vocabulary." },
      advanced: { label: "Advanced", jlpt: "Indicative: N2–N1", focus: "Use metaphor and nuance to describe an intangible sensory experience.", grammar: "～を思わせる; ～が漂う; 余韻が残る。", practice: "Write a refined product description without relying on vague praise." }
    },
    reflection: "How can you describe a scent clearly when the experience itself is difficult to measure?"
  },
  19: {
    overview: "Discover matsuri, seasonal festivals, local traditions and practical language for joining public celebrations.",
    culturalNote: "Matsuri differ widely: some are connected to shrines or temples, others to local history, seasonal events or community organisations. Check local guidance for crowd management, photography and participation.",
    phrase: { japanese: "この祭りは何のために行われますか。", romaji: "Kono matsuri wa nan no tame ni okonawaremasu ka?", meaning: "What is this festival held for?" },
    vocabulary: [
      { japanese: "祭り", kana: "まつり", romaji: "matsuri", meaning: "festival" },
      { japanese: "屋台", kana: "やたい", romaji: "yatai", meaning: "festival food stall" },
      { japanese: "神輿", kana: "みこし", romaji: "mikoshi", meaning: "portable shrine" },
      { japanese: "伝統", kana: "でんとう", romaji: "dentō", meaning: "tradition" }
    ],
    levels: {
      beginner: { label: "Beginner", jlpt: "Indicative: N5–N4", focus: "Name festival activities and ask where things are.", grammar: "どこで; 何時から; ～があります。", practice: "Describe a festival scene and ask where to find a food stall." },
      intermediate: { label: "Intermediate", jlpt: "Indicative: N3–N2", focus: "Explain the schedule, origin and etiquette of a local festival.", grammar: "～に合わせて; ～を祝う; ～として知られる。", practice: "Introduce a festival to a visitor in a one-minute explanation." },
      advanced: { label: "Advanced", jlpt: "Indicative: N2–N1", focus: "Discuss community identity, preservation and the pressures of tourism.", grammar: "継承; 地域の担い手; ～をめぐる課題。", practice: "Write an editorial paragraph about sustaining a local festival respectfully." }
    },
    reflection: "What role do local festivals play in connecting people across generations?"
  },
  20: {
    overview: "Talk about Japanese films, cinema-going and the language of storytelling and film criticism.",
    culturalNote: "Japanese cinema includes many genres, periods and production traditions. When discussing films, separate your personal interpretation from factual production history and avoid reproducing copyrighted scripts or dialogue.",
    phrase: { japanese: "この映画は実話に基づいていますか。", romaji: "Kono eiga wa jitsuwa ni motozuite imasu ka?", meaning: "Is this film based on a true story?" },
    vocabulary: [
      { japanese: "映画", kana: "えいが", romaji: "eiga", meaning: "film" },
      { japanese: "監督", kana: "かんとく", romaji: "kantoku", meaning: "director" },
      { japanese: "脚本", kana: "きゃくほん", romaji: "kyakuhon", meaning: "screenplay" },
      { japanese: "場面", kana: "ばめん", romaji: "bamen", meaning: "scene" }
    ],
    levels: {
      beginner: { label: "Beginner", jlpt: "Indicative: N5–N4", focus: "Say what kind of films you like and describe a character.", grammar: "～が好きです; ～に出ています; おもしろかったです。", practice: "Give a spoiler-free three-sentence film recommendation." },
      intermediate: { label: "Intermediate", jlpt: "Indicative: N3–N2", focus: "Summarise a plot and describe mood, character and setting.", grammar: "～を通して; ～という展開; ～に気づく。", practice: "Write a short review with one strength and one reservation." },
      advanced: { label: "Advanced", jlpt: "Indicative: N2–N1", focus: "Analyse cinematic technique, themes and historical context.", grammar: "象徴的に描く; 視点; 暗示する; 解釈の余地。", practice: "Compare how two films portray a shared theme without relying on plot summary alone." }
    },
    reflection: "How can a director communicate a theme through images and sound rather than dialogue?"
  },
  21: {
    overview: "Understand lottery vocabulary and discuss chance, probability and public campaigns in a neutral, non-promotional way.",
    culturalNote: "Japan has several forms of regulated lottery and prize campaigns. This lesson treats them as a cultural and mathematical topic, not a recommendation to spend money. Outcomes are uncertain and no strategy can guarantee a win.",
    phrase: { japanese: "当選確率はどのくらいですか。", romaji: "Tōsen kakuritsu wa dono kurai desu ka?", meaning: "What is the probability of winning?" },
    vocabulary: [
      { japanese: "宝くじ", kana: "たからくじ", romaji: "takarakuji", meaning: "lottery ticket" },
      { japanese: "当選", kana: "とうせん", romaji: "tōsen", meaning: "winning / being selected" },
      { japanese: "確率", kana: "かくりつ", romaji: "kakuritsu", meaning: "probability" },
      { japanese: "賞金", kana: "しょうきん", romaji: "shōkin", meaning: "prize money" }
    ],
    levels: {
      beginner: { label: "Beginner", jlpt: "Indicative: N5–N4", focus: "Understand basic words for tickets, prizes and results.", grammar: "～があります; ～が当たりました; いくらですか。", practice: "Explain the difference between a ticket, a prize and a result." },
      intermediate: { label: "Intermediate", jlpt: "Indicative: N3–N2", focus: "Describe probability and distinguish possibility from certainty.", grammar: "～可能性がある; ～とは限らない; ～に当たる。", practice: "Explain in simple Japanese why a low probability does not become a guarantee after repeated attempts." },
      advanced: { label: "Advanced", jlpt: "Indicative: N2–N1", focus: "Discuss expected value, risk and responsible public communication.", grammar: "期待値; 統計的に; 誤解を招く; ～を前提とする。", practice: "Write a neutral explanation of a probability claim and identify misleading wording." }
    },
    reflection: "Why is it important to distinguish a possibility from a likely outcome?"
  },
  22: {
    overview: "Build confidence reading Japanese news headlines and identifying who, what, where and when.",
    culturalNote: "News headlines often omit grammatical elements that would appear in a full sentence. Compare multiple reputable sources, check publication dates and distinguish reporting from commentary.",
    phrase: { japanese: "このニュースの要点は何ですか。", romaji: "Kono nyūsu no yōten wa nan desu ka?", meaning: "What is the main point of this news story?" },
    vocabulary: [
      { japanese: "ニュース", kana: "にゅーす", romaji: "nyūsu", meaning: "news" },
      { japanese: "報道", kana: "ほうどう", romaji: "hōdō", meaning: "reporting" },
      { japanese: "発表", kana: "はっぴょう", romaji: "happyō", meaning: "announcement" },
      { japanese: "見出し", kana: "みだし", romaji: "midashi", meaning: "headline" }
    ],
    levels: {
      beginner: { label: "Beginner", jlpt: "Indicative: N5–N4", focus: "Recognise common news topics, dates and place names.", grammar: "いつ; どこで; だれが; 何がありましたか。", practice: "Use a short, accessible news item to identify who, what, where and when." },
      intermediate: { label: "Intermediate", jlpt: "Indicative: N3–N2", focus: "Summarise a report and distinguish fact, quote and opinion.", grammar: "～によると; ～と発表した; ～とみられる。", practice: "Summarise a short article in three sentences, attributing claims to their source." },
      advanced: { label: "Advanced", jlpt: "Indicative: N2–N1", focus: "Evaluate framing, uncertainty and source reliability.", grammar: "報道によれば; 断定を避ける; 情報源を検証する。", practice: "Compare two headlines about the same event and explain differences in framing." }
    },
    reflection: "What checks should you make before sharing a news claim?"
  },
  23: {
    overview: "Talk about summer activities, weather, heat, outdoor plans and seasonal safety.",
    culturalNote: "Japanese summers can be hot and humid, but conditions vary by region and year. Seasonal advice should be practical: check forecasts, stay hydrated, plan shade breaks and follow local heat alerts.",
    phrase: { japanese: "暑い日は無理をしないでください。", romaji: "Atsui hi wa muri o shinaide kudasai.", meaning: "Please don't overdo it on hot days." },
    vocabulary: [
      { japanese: "夏", kana: "なつ", romaji: "natsu", meaning: "summer" },
      { japanese: "湿度", kana: "しつど", romaji: "shitsudo", meaning: "humidity" },
      { japanese: "花火", kana: "はなび", romaji: "hanabi", meaning: "fireworks" },
      { japanese: "水分補給", kana: "すいぶんほきゅう", romaji: "suibun hokyū", meaning: "hydration" }
    ],
    levels: {
      beginner: { label: "Beginner", jlpt: "Indicative: N5–N4", focus: "Describe the weather and say what you do in summer.", grammar: "暑い / 涼しい; ～たいです; ～へ行きます。", practice: "Describe your ideal summer day in five simple sentences." },
      intermediate: { label: "Intermediate", jlpt: "Indicative: N3–N2", focus: "Make plans and explain how weather changes activities.", grammar: "雨が降ったら; ～予定です; ～ようにする。", practice: "Create an outdoor plan and a weather-related alternative." },
      advanced: { label: "Advanced", jlpt: "Indicative: N2–N1", focus: "Discuss heat adaptation, climate and seasonal customs.", grammar: "～に備える; ～の影響を受ける; ～が課題となる。", practice: "Write a short guide to enjoying summer safely in one Japanese region." }
    },
    reflection: "How does weather influence the rhythm of everyday life and public events?"
  },
  24: {
    overview: "Explore asobigokoro: playfulness, wordplay, creative expression and the joy of experimentation.",
    culturalNote: "遊び心 can describe a playful touch or creative spirit. It appears in design, advertising, language and everyday interaction, but what feels playful depends on audience and context.",
    phrase: { japanese: "遊び心のあるデザインですね。", romaji: "Asobigokoro no aru dezain desu ne.", meaning: "That's a playful design." },
    vocabulary: [
      { japanese: "遊び心", kana: "あそびごころ", romaji: "asobigokoro", meaning: "playfulness" },
      { japanese: "冗談", kana: "じょうだん", romaji: "jōdan", meaning: "joke" },
      { japanese: "工夫", kana: "くふう", romaji: "kufū", meaning: "creative ingenuity" },
      { japanese: "発想", kana: "はっそう", romaji: "hassō", meaning: "idea / way of thinking" }
    ],
    levels: {
      beginner: { label: "Beginner", jlpt: "Indicative: N5–N4", focus: "React to playful ideas and describe what is fun.", grammar: "楽しい; おもしろい; ～してみたい。", practice: "Invent a playful name for an imaginary café or product." },
      intermediate: { label: "Intermediate", jlpt: "Indicative: N3–N2", focus: "Explain wordplay, creative choices and unexpected combinations.", grammar: "～を組み合わせる; ～という工夫; 意外と。", practice: "Explain a Japanese pun or playful design choice to a learner." },
      advanced: { label: "Advanced", jlpt: "Indicative: N2–N1", focus: "Analyse creativity, audience and cultural references.", grammar: "発想の転換; 暗示; 受け手によって解釈が異なる。", practice: "Pitch a culturally informed creative concept and explain its intended audience." }
    },
    reflection: "When does a small unexpected detail make an experience memorable?"
  },
  25: {
    overview: "Connect games with traditional poetry through Hyakunin Isshu and uta-garuta.",
    culturalNote: "Hyakunin Isshu is an anthology of one hundred poems by one hundred poets. In competitive karuta, players listen for a poem and identify the matching card; familiarity with the poem's opening and sound patterns is important.",
    phrase: { japanese: "上の句を聞いて、下の句の札を取ります。", romaji: "Kami no ku o kiite, shimo no ku no fuda o torimasu.", meaning: "Listen to the opening verse and take the card with the closing verse." },
    vocabulary: [
      { japanese: "百人一首", kana: "ひゃくにんいっしゅ", romaji: "Hyakunin Isshu", meaning: "One Hundred Poets, One Poem Each" },
      { japanese: "和歌", kana: "わか", romaji: "waka", meaning: "classical Japanese poetry" },
      { japanese: "札", kana: "ふだ", romaji: "fuda", meaning: "card / card slip" },
      { japanese: "競技", kana: "きょうぎ", romaji: "kyōgi", meaning: "competition" }
    ],
    levels: {
      beginner: { label: "Beginner", jlpt: "Indicative: N5–N4", focus: "Recognise key words for poems, cards and simple game instructions.", grammar: "～を聞く; ～を取る; ～が好きです。", practice: "Explain the basic aim of the card game in four short sentences." },
      intermediate: { label: "Intermediate", jlpt: "Indicative: N3–N2", focus: "Understand the structure of waka and describe game rules.", grammar: "上の句 / 下の句; ～に分かれる; ～をもとにする。", practice: "Explain how a poem is divided and how a matching card is selected." },
      advanced: { label: "Advanced", jlpt: "Indicative: N2–N1", focus: "Interpret poetic imagery, historical language and the modern life of classical literature.", grammar: "掛詞; 季語; 本歌取り; ～を読み解く。", practice: "Choose a poem and discuss its imagery, historical context and one possible interpretation." }
    },
    reflection: "How does turning poetry into a game change the way people remember and experience it?"
  },
  26: {
    overview: "Explore Studio Ghibli as a doorway into Japanese animation, visual storytelling and film vocabulary.",
    culturalNote: "Studio Ghibli is one important part of a much wider animation industry. Discuss its films through themes, production context and visual language; avoid treating all Japanese animation as stylistically or culturally identical.",
    phrase: { japanese: "この作品の世界観が好きです。", romaji: "Kono sakuhin no sekaikan ga suki desu.", meaning: "I like the world and atmosphere of this work." },
    vocabulary: [
      { japanese: "アニメーション", kana: "あにめーしょん", romaji: "animēshon", meaning: "animation" },
      { japanese: "作品", kana: "さくひん", romaji: "sakuhin", meaning: "work / production" },
      { japanese: "世界観", kana: "せかいかん", romaji: "sekaikan", meaning: "worldview / fictional world" },
      { japanese: "背景", kana: "はいけい", romaji: "haikei", meaning: "background / setting" }
    ],
    levels: {
      beginner: { label: "Beginner", jlpt: "Indicative: N5–N4", focus: "Describe a character, place and favourite scene.", grammar: "～に出てきます; ～が好きです; ～と思います。", practice: "Introduce a favourite animated film without revealing its ending." },
      intermediate: { label: "Intermediate", jlpt: "Indicative: N3–N2", focus: "Explain themes, character development and visual details.", grammar: "～を通して; ～ように見える; ～ことに気づく。", practice: "Describe how a setting changes the mood of a scene." },
      advanced: { label: "Advanced", jlpt: "Indicative: N2–N1", focus: "Analyse symbolism, environmental themes and authorship.", grammar: "象徴として; ～を問いかける; 多義的な表現。", practice: "Write a short critical response to a film's central theme using specific visual evidence." }
    },
    reflection: "What can animation express that might be harder to communicate in live action?"
  },
  27: {
    overview: "Talk about health, daily routines, rest, movement and describing how you feel.",
    culturalNote: "Health language can be personal and context-dependent. This lesson focuses on everyday communication, not diagnosis; for medical concerns, use qualified healthcare services and clear, accurate information.",
    phrase: { japanese: "少し休んだほうがいいと思います。", romaji: "Sukoshi yasunda hō ga ii to omoimasu.", meaning: "I think you should rest a little." },
    vocabulary: [
      { japanese: "健康", kana: "けんこう", romaji: "kenkō", meaning: "health" },
      { japanese: "体調", kana: "たいちょう", romaji: "taichō", meaning: "physical condition" },
      { japanese: "睡眠", kana: "すいみん", romaji: "suimin", meaning: "sleep" },
      { japanese: "休憩", kana: "きゅうけい", romaji: "kyūkei", meaning: "break / rest" }
    ],
    levels: {
      beginner: { label: "Beginner", jlpt: "Indicative: N5–N4", focus: "Describe simple feelings and daily routines.", grammar: "元気です; 眠いです; ～をします; ～たいです。", practice: "Describe three healthy habits in your daily routine." },
      intermediate: { label: "Intermediate", jlpt: "Indicative: N3–N2", focus: "Explain symptoms in simple language and make suggestions.", grammar: "～たほうがいい; ～ので; ～かもしれません。", practice: "Role-play explaining that you feel unwell and asking for help." },
      advanced: { label: "Advanced", jlpt: "Indicative: N2–N1", focus: "Discuss wellbeing, routines and public-health information carefully.", grammar: "～を心がける; ～につながる; 個人差がある。", practice: "Write an accessible wellbeing tip while avoiding medical overclaims." }
    },
    reflection: "How can you communicate discomfort clearly while respecting personal boundaries?"
  },
  28: {
    overview: "Explore sports and martial arts vocabulary, school clubs and the language of practice and teamwork.",
    culturalNote: "Japan has a wide range of team sports, individual sports and martial arts. School bukatsu (club activities) are important in many students' experiences, but participation and schedules vary across schools and communities.",
    phrase: { japanese: "週に二回、弓道を練習しています。", romaji: "Shū ni nikai, kyūdō o renshū shite imasu.", meaning: "I practise kyūdō twice a week." },
    vocabulary: [
      { japanese: "野球", kana: "やきゅう", romaji: "yakyū", meaning: "baseball" },
      { japanese: "柔道", kana: "じゅうどう", romaji: "jūdō", meaning: "judo" },
      { japanese: "弓道", kana: "きゅうどう", romaji: "kyūdō", meaning: "Japanese archery" },
      { japanese: "部活動", kana: "ぶかつどう", romaji: "bukatsudō", meaning: "school club activities" }
    ],
    levels: {
      beginner: { label: "Beginner", jlpt: "Indicative: N5–N4", focus: "Name sports and say which ones you play or watch.", grammar: "～をします; ～ができます; ～が好きです。", practice: "Introduce a sport and say how often you practise or watch it." },
      intermediate: { label: "Intermediate", jlpt: "Indicative: N3–N2", focus: "Explain rules, training routines and team roles.", grammar: "～ように練習する; ～に参加する; ～に勝つ / 負ける。", practice: "Explain the basic rules of a sport to someone who has never watched it." },
      advanced: { label: "Advanced", jlpt: "Indicative: N2–N1", focus: "Discuss sportsmanship, martial-arts philosophy and school-club culture.", grammar: "礼節; 継続的な鍛錬; ～を重んじる。", practice: "Compare one modern sport and one martial art, including their aims and etiquette." }
    },
    reflection: "What can sport teach us about discipline, cooperation and respect?"
  }
};
