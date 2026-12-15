'use client';

import { useState } from 'react';
import { saveDayOneQuizAttempt, saveDayOneVocabulary } from '../../actions/lesson-activities';

type Level = 'beginner' | 'intermediate' | 'advanced';

const quizzes: Record<Level, {q:string; choices:string[]; why:string}[]> = {
  beginner: [
    {q:'What does 食べ物 (tabemono) mean?',choices:['Drink','Food','Restaurant'],why:'食べ物 means food. 食べる (taberu) is the verb “to eat”.'},
    {q:'How do you politely say “This one, please”?',choices:['これをください。','おいしいです。','これは何ですか。'],why:'これをください is a useful phrase when ordering or pointing to an item.'},
    {q:'Complete: ご飯 ___ 好きです。',choices:['を','が','に'],why:'好きです is commonly paired with が to mark the thing liked.'}
  ],
  intermediate: [
    {q:'What does 材料 (zairyō) mean?',choices:['Ingredients','Dessert','Restaurant'],why:'材料 refers to the ingredients or materials used to make something.'},
    {q:'Which question asks what is inside a dish?',choices:['おすすめは何ですか。','これは何が入っていますか。','どんな料理が好きですか。'],why:'何が入っていますか asks what ingredients are included.'},
    {q:'Which means “I like cooking”?',choices:['料理を作るのが好きです。','料理を食べました。','料理は辛いです。'],why:'A dictionary-form verb + のが好きです expresses an activity you enjoy.'}
  ],
  advanced: [
    {q:'Which word means texture or mouthfeel?',choices:['産地','食感','旬'],why:'食感 (shokkan) describes the texture or mouthfeel of food.'},
    {q:'思ったよりあっさりしています means…',choices:['It is lighter than I expected.','It is more expensive than I expected.','It is hotter than I expected.'],why:'思ったより means “than I expected”; あっさり describes a light flavour.'},
    {q:'Which phrase means “depending on the region”?',choices:['地域のために','地域のように','地域によって'],why:'～によって can express variation depending on place or circumstance.'}
  ]
};

const menu = [
  ['うなぎ','unagi','freshwater eel'],['蒲焼き','kabayaki','grilled eel or fish with a sweet soy-based glaze'],
  ['かき氷','kakigōri','shaved ice'],['焼き','yaki','grilled / cooked over heat'],
  ['揚げ','age','deep-fried'],['大盛り','ōmori','large serving'],['普通','futsū','regular / normal']
];

const foodGuide = [
  {place:'Jimbocho, Tokyo',title:'Japanese curry',detail:'Explore the curry culture associated with Jimbocho, including rich spices and soup-curry-style gravy.'},
  {place:'Japan',title:'Unagi and kabayaki',detail:'Learn about grilled eel, the sweet soy-based kabayaki glaze and unagi bento.'},
  {place:'Japan',title:'Kakigōri and mochi pancakes',detail:'Discover shaved ice and fluffy, soft-textured Japanese-style pancakes.'},
  {place:'Everyday food culture',title:'Onigirazu and kyaraben',detail:'Explore rice-sandwich style onigirazu and character-themed bento presentation.'},
  {place:'Shizuoka · Suruga Bay',title:'Seafood and the sea',detail:'Connect local seafood with Shizuoka and the waters of Suruga Bay.'},
  {place:'Ramen culture',title:'Jiro-style ramen',detail:'Practise understanding custom orders for noodle firmness, oil and vegetables.'},
  {place:'Yokocho · Yokohama · Kichijoji',title:'Neighbourhood food culture',detail:'Notice how food alleys and neighbourhoods shape the experience of eating out in Japan.'}
];

const scenarios = [
  {title:'Ordering curry in Jimbocho',prompt:'You want to ask how spicy the curry is and order a regular portion.',lines:[['You','このカレーは辛いですか。','Is this curry spicy?'],['Staff','少し辛いです。','It is a little spicy.'],['You','普通の量でお願いします。','A regular portion, please.']]},
  {title:'Customising Jiro-style ramen',prompt:'You are asked about your preferences. Explain that you want less oil.',lines:[['Staff','油はどうしますか。','What would you like for the oil?'],['You','油は少なめでお願いします。','Less oil, please.'],['You','野菜は普通でお願いします。','Regular vegetables, please.']]},
  {title:'Ordering unagi',prompt:'You want to ask how the eel is prepared and then order politely.',lines:[['You','うなぎはどうやって調理しますか。','How is the eel prepared?'],['Staff','蒲焼きにします。','We prepare it kabayaki-style.'],['You','では、それをください。','In that case, I’ll have that.']]}
];

export default function DayOneLesson({level}:{level:Level}) {
  const [answers,setAnswers]=useState<Record<number,number>>({});
  const [scenario,setScenario]=useState(0);
  const [showResults,setShowResults]=useState(false);
  const [quizFeedback,setQuizFeedback]=useState<boolean[]|null>(null);
  const [savingQuiz,setSavingQuiz]=useState(false);
  const [saveMessage,setSaveMessage]=useState('');
  const [savedWords,setSavedWords]=useState<string[]>([]);
  const questions=quizzes[level];
  const score=quizFeedback?.filter(Boolean).length??0;
  const speak=(text:string)=> {
    if (typeof window==='undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance=new SpeechSynthesisUtterance(text);
    utterance.lang='ja-JP';
    utterance.rate=0.88;
    window.speechSynthesis.speak(utterance);
  };
  return <div className="dayone">
    <section className="dayone-hero">
      <div className="eyebrow">DAY 01 · FOOD & DRINK</div>
      <p className="dayone-kanji">食べ物</p>
      <h2>Tabemono</h2>
      <p>One theme. One song. 28 days. A new way to experience Japanese.</p>
      <div className="dayone-meta">Your pathway: {level.charAt(0).toUpperCase()+level.slice(1)}</div>
      <div className="dayone-meta">Approximate JLPT study band: {level==='beginner'?'N5–N4 foundation':level==='intermediate'?'N3–N2 development':'N2–N1 nuance and independent use'}. Learning guide only, not an official syllabus mapping.</div>
    </section>

    <section className="dayone-section">
      <div className="eyebrow">01 · DISCOVER</div><h2>Food is a way into Japan.</h2>
      <p>Explore the food stories and places from the original JGT Food page: curry in Jimbocho, unagi and kabayaki, kakigōri, fluffy mochi pancakes, onigirazu, kyaraben, Shizuoka seafood and Suruga Bay, Jiro-style ramen, yokocho, Yokohama and Kichijoji.</p>
      <p>As you explore, notice how food connects language with place, season, preparation and everyday culture.</p>
    </section>

    <section className="dayone-section">
      <div className="eyebrow">02 · LEARN</div><h2>Read the menu.</h2>
      <p>Tap the speaker to hear each Japanese word. Speech uses your device’s available Japanese voice, if installed.</p>
      <div className="dayone-vocab">{menu.map(([jp,romaji,meaning])=><article key={jp}><div><strong>{jp}</strong><span>{romaji}</span><p>{meaning}</p></div><div className="dayone-vocab-actions"><button type="button" onClick={()=>speak(jp)} aria-label={'Hear '+jp}>▶ Listen</button><button type="button" disabled={savedWords.includes(jp)} onClick={async()=>{const result=await saveDayOneVocabulary({level,japanese:jp,romaji,meaning});setSaveMessage(result.message);if(result.ok)setSavedWords(words=>[...words,jp]);}}>{savedWords.includes(jp)?'Saved ✓':'＋ Vocabulary'}</button></div></article>)}</div>
      {level!=='beginner'&&<div className="dayone-note"><strong>Language focus</strong><p>{level==='intermediate'?'Use ～のが好きです to talk about activities: 料理を作るのが好きです。 (I like cooking). Ask about ingredients with これは何が入っていますか。':'Add nuance with ～より, ～そうです and ～によって. Example: 地域によって味付けが違います。 Food culture and seasoning differ by region.'}</p></div>}
    </section>

    <section className="dayone-section">
      <div className="eyebrow">03 · LISTEN</div><h2>Hear it. Say it.</h2>
      <p>Practise these expressions aloud. The audio button uses Japanese text-to-speech on your device; it is not a recording of Yurino or a native speaker. The original podcast and videos are linked below; separate Yurino and native-speaker studio recordings are not embedded in this draft yet.</p>
      <div className="dayone-phrases">{[['いただきます','itadakimasu','Said before eating'],['ごちそうさまでした','gochisōsama deshita','Said after a meal'],['おすすめは何ですか。','osusume wa nan desu ka','What do you recommend?'],['お会計をお願いします。','okaikei o onegaishimasu','The bill, please']].map(([jp,romaji,meaning])=><div key={jp}><div><strong>{jp}</strong><small>{romaji} · {meaning}</small></div><button type="button" onClick={()=>speak(jp)} aria-label={"Listen to "+jp}>▶</button></div>)}</div>
      <div className="dayone-podcast"><span className="eyebrow">YOUR ORIGINAL JGT PODCAST</span><h3>Episode 1 · Food / Tabemono</h3><p>Listen to your original 12-minute Day 1 episode while you follow the lesson.</p><a href="https://music.amazon.com/podcasts/61e3f442-f6ac-49d3-b613-3e9b29bf3823/episodes/176f4837-aa3e-4e43-8224-4cba52328086/japan-green-tea-time-episode-1-food-tabemono" target="_blank" rel="noreferrer">Listen to the original episode ↗</a></div>
      <div className="dayone-media"><h3>Your original Day 1 source material</h3><p><a href="https://sites.google.com/view/order-food-japanese-restaurant/food" target="_blank" rel="noreferrer">Open the original JGT Day 1 Food lesson ↗</a></p><div className="dayone-video"><iframe src="https://www.youtube-nocookie.com/embed/viQPExRmxdk" title="Day 1 Tabemono featured video 1" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div><div className="dayone-video"><iframe src="https://www.youtube-nocookie.com/embed/DX_vfm7_M_o" title="Day 1 Tabemono featured video 2" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div></div>
    </section>

    <section className="dayone-section">
      <div className="eyebrow">04 · EXPERIENCE</div><h2>Choose your restaurant moment.</h2><p>{scenarios[scenario].prompt}</p>
      <div className="dayone-tabs">{scenarios.map((s,i)=><button type="button" key={s.title} className={scenario===i?'active':''} aria-pressed={scenario===i} onClick={()=>setScenario(i)}>{s.title}</button>)}</div>
      <div className="dayone-dialogue"><h3>{scenarios[scenario].title}</h3>{scenarios[scenario].lines.map(([who,jp,en],i)=><article key={i}><small>{who}</small><div><strong>{jp}</strong><p>{en}</p></div><button type="button" onClick={()=>speak(jp)} aria-label={"Listen to "+jp}>▶</button></article>)}</div>
      <div className="dayone-guide"><div className="eyebrow">FOOD & TRAVEL GUIDE</div><h3>Follow the flavours across Japan.</h3><p>A first look at the dishes and places featured in the original JGT Food theme. Venue-specific recommendations and directions can be added when the original page details are transferred.</p><div className="dayone-guide-grid">{foodGuide.map((item)=><article key={item.title}><span>{item.place}</span><h4>{item.title}</h4><p>{item.detail}</p></article>)}</div></div>
    </section>

    <section className="dayone-section">
      <div className="eyebrow">05 · PRACTISE</div><h2>A little food culture.</h2>
      <ul className="dayone-etiquette"><li>Say いただきます before eating and ごちそうさまでした after a meal.</li><li>Avoid passing food chopstick-to-chopstick or standing chopsticks upright in rice.</li><li>Use serving chopsticks where provided for shared dishes.</li><li>Slurping noodles is commonly accepted in many ramen settings, but it is not compulsory.</li><li>Restaurant customs vary; observe the setting and follow staff guidance.</li></ul>
      <div className="dayone-note"><strong>Your turn</strong><p>{level==='beginner'?'Say one food you like and order it politely using これをください。':level==='intermediate'?'Describe a favourite dish: its ingredients, taste and how it is prepared.':'Compare two regional dishes and explain how their ingredients, flavour or preparation differ.'}</p></div>
    </section>

    <section className="dayone-section dayone-quiz">
      <div className="eyebrow">06 · CHALLENGE</div><h2>Food culture quiz.</h2><p>Choose one answer for each question. You can change your answers before checking.</p>
      {questions.map((q,i)=><fieldset key={q.q}><legend>{i+1}. {q.q}</legend>{q.choices.map((choice,j)=><label key={choice}><input type="radio" name={'q'+i} checked={answers[i]===j} onChange={()=>{setAnswers(a=>({...a,[i]:j}));setShowResults(false);setQuizFeedback(null)}} />{choice}</label>)}{quizFeedback && <div className={quizFeedback[i]?'correct':'incorrect'}>{quizFeedback[i]?'Correct. ':'Not quite. '}{q.why}</div>}</fieldset>)}
      <button className="dayone-check" type="button" disabled={Object.keys(answers).length!==questions.length||savingQuiz} onClick={async()=>{setSavingQuiz(true);setSaveMessage('');const result=await saveDayOneQuizAttempt({level,answers:questions.map((_,i)=>answers[i]),score});setSaveMessage(result.message);if(result.ok){setQuizFeedback(result.feedback??[]);setShowResults(true);}setSavingQuiz(false);}}> {savingQuiz?'Saving…':'Check answers & save result'}</button>
      <button type="button" onClick={()=>{setAnswers({});setQuizFeedback(null);setShowResults(false);setSaveMessage('');}}>Try again</button>
      {saveMessage&&<p className="dayone-save-message" role="status">{saveMessage}</p>}
      {showResults&&<p className="dayone-score" role="status">You scored {score} out of {questions.length}. {score===questions.length?'Excellent work!':'Review the explanations and give it another try.'}</p>}
    </section>
  </div>;
}
