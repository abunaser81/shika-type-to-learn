'use client';
import { useEffect, useMemo, useState } from 'react';

const EN_VERBS = new Set('am is are was were be been being has have had do does did will would can could should may might reads writes practises goes studies walks runs plays eats likes keeps travels helps learns teaches speaks listens types typed finished visited bought returned arrived arrives crossed reached chose prepared checked sent written given taken made said asked answered describes shows replaces joins separates ends begins happens happening study read write practise go walk run play eat like keep travel help learn teach speak listen type finish visit buy return arrive cross reach choose prepare check send'.split(' '));
const EN_PRON = new Set('i you he she it we they me him her us them my your his its our their this that these those who what where when why'.split(' '));
const EN_PREP = new Set('in on at under beside near over through before after with without for from to of by into about between among during'.split(' '));
const EN_CONJ = new Set('and but or because although however yet so if when while'.split(' '));
const EN_ART = new Set(['a','an','the']);
const EN_ADJ = new Set('good new red warm bright small wooden fresh blue soft kind happy quiet busy green tall useful careful polite honest steady specific singular plural future past present'.split(' '));
const PHONETIC = { a:'ə', an:'ən', the:'ðə', noun:'naʊn', pronoun:'ˈprəʊnaʊn', verb:'vɜːb', adjective:'ˈædʒɪktɪv', adverb:'ˈædvɜːb', preposition:'ˌprepəˈzɪʃn', conjunction:'kənˈdʒʌŋkʃn', sentence:'ˈsentəns', grammar:'ˈɡræmə', example:'ɪɡˈzɑːmpl', person:'ˈpɜːsn', place:'pleɪs', thing:'θɪŋ', action:'ˈækʃn', describes:'dɪˈskraɪbz', replaces:'rɪˈpleɪsɪz', shows:'ʃəʊz', every:'ˈevri', day:'deɪ', home:'həʊm', school:'skuːl', book:'bʊk', friend:'frend', morning:'ˈmɔːnɪŋ', carefully:'ˈkeəfəli', quickly:'ˈkwɪkli' };
function phoneticEn(word) {
  const w = word.toLowerCase().replace(/[^a-z'-]/g, '');
  if (!w) return '';
  if (PHONETIC[w]) return '/' + PHONETIC[w] + '/';
  let p = w.replace(/ph/g, 'f').replace(/tion/g, 'shn').replace(/ough/g, 'ʌf').replace(/ight/g, 'aɪt').replace(/ee/g, 'iː').replace(/ea/g, 'iː').replace(/oo/g, 'uː').replace(/ch/g, 'tʃ').replace(/sh/g, 'ʃ').replace(/th/g, 'θ').replace(/ng/g, 'ŋ').replace(/y$/, 'i').replace(/e$/, '');
  return '/' + p + '/';
}
const BN_ROMAN = {'অ':'o','আ':'a','ই':'i','ঈ':'i','উ':'u','ঊ':'u','ঋ':'ri','এ':'e','ঐ':'oi','ও':'o','ঔ':'ou','ক':'k','খ':'kh','গ':'g','ঘ':'gh','ঙ':'ng','চ':'ch','ছ':'chh','জ':'j','ঝ':'jh','ঞ':'n','ট':'t','ঠ':'th','ড':'d','ঢ':'dh','ণ':'n','ত':'t','থ':'th','দ':'d','ধ':'dh','ন':'n','প':'p','ফ':'f','ব':'b','ভ':'bh','ম':'m','য':'j','র':'r','ল':'l','শ':'sh','ষ':'sh','স':'s','হ':'h','ড়':'r','ঢ়':'rh','য়':'y','ৎ':'t','ং':'ng','ঃ':'h','ঁ':'','া':'a','ি':'i','ী':'i','ু':'u','ূ':'u','ৃ':'ri','ে':'e','ৈ':'oi','ো':'o','ৌ':'ou','্':'','০':'0','১':'1','২':'2','৩':'3','৪':'4','৫':'5','৬':'6','৭':'7','৮':'8','৯':'9'};
function phoneticBn(word) {
  const clean = word.replace(/[।,.!?"'()]/g, '');
  let out = '';
  for (const ch of clean) out += BN_ROMAN[ch] !== undefined ? BN_ROMAN[ch] : ch;
  return out ? '/' + out + '/' : '';
}
const BN_PRON = new Set(['আমি','তুমি','সে','তারা','আমরা','আপনি','তার','আমার','তোমার','তাদের','এটি','সেটি','কে','কী','কোথায়','কখন','কেন']);
const BN_VERB = new Set(['করে','যায়','পড়ে','লেখে','আছে','ছিল','হবে','খায়','দেখে','শেখে','আসে','দেয়','নেয়','থাকে','হয়','করল','গেল','পেল','বলল','শুনল','দিলেন','করলেন','যাবে','করবে','পড়বে','খেলবে','ঘুরবে','পৌঁছাবে','প্রকাশ','করায়','রাখে','খেলে','হাঁটে','বসে','দাঁড়ায়','চলে','ফোটে','জ্বলে','বলে','শোনে','জানে','চায়','পারে','হয়েছে','গিয়েছিল','কিনেছিল','ফিরেছিল','পড়ছিল','করছিল']);
const BN_ADJ = new Set(['ভালো','সুন্দর','বড়','ছোট','নতুন','দয়ালু','শান্ত','ব্যস্ত','সবুজ','লাল','নীল','তাজা','গরম','ঠান্ডা','উজ্জ্বল','নরম','কাজের','সাধারণ','আনুষ্ঠানিক','জটিল','কঠিন','সহজ']);
const BN_FUNC = new Set(['এবং','ও','কিন্তু','তবু','কারণ','সঙ্গে','জন্য','থেকে','মধ্যে','আগে','পরে','দিয়ে','কাছে','প্রতি','যদি','তবে','আর','বা','না','কি','তো']);
const POS_LABEL = {
  en: { noun:'Noun', pronoun:'Pronoun', verb:'Verb', adjective:'Adjective', adverb:'Adverb', preposition:'Preposition', conjunction:'Conjunction', article:'Article', other:'Word' },
  bn: { noun:'বিশেষ্য', pronoun:'সর্বনাম', verb:'ক্রিয়া', adjective:'বিশেষণ', adverb:'ক্রিয়া-বিশেষণ', preposition:'অব্যয়', conjunction:'অব্যয়', article:'নির্দেশক', other:'শব্দ' },
};
function posOf(word, lang) {
  const w = word.replace(/[।,.!?"'()]/g, '');
  const lower = w.toLowerCase();
  if (lang === 'bn') {
    if (BN_PRON.has(w)) return 'pronoun';
    if (BN_VERB.has(w) || /(করে|যায়|পড়ে|লেখে|খায়|দেখে|শেখে|আসে|থাকে|হয়)$/.test(w)) return 'verb';
    if (BN_ADJ.has(w)) return 'adjective';
    if (BN_FUNC.has(w)) return 'conjunction';
    if (/(ভাবে|দ্রুত|যত্নে|ধীরে|প্রতিদিন)$/.test(w)) return 'adverb';
    return 'noun';
  }
  if (EN_ART.has(lower)) return 'article';
  if (EN_PRON.has(lower)) return 'pronoun';
  if (EN_PREP.has(lower)) return 'preposition';
  if (EN_CONJ.has(lower)) return 'conjunction';
  if (EN_VERBS.has(lower) || /(ed|ing)$/.test(lower)) return 'verb';
  if (/ly$/.test(lower)) return 'adverb';
  if (EN_ADJ.has(lower) || /(ous|ful|ive|able|ible|al|ic)$/.test(lower)) return 'adjective';
  return 'noun';
}
function splitExample(text, lang) {
  const parts = text.split(lang === 'bn' ? /।\s*/ : /\.\s+/).map((s) => s.trim()).filter(Boolean);
  if (parts.length < 2) return { rule: '', example: text };
  return { rule: parts[0] + (lang === 'bn' ? '।' : '.'), example: parts.slice(1).join(lang === 'bn' ? '। ' : '. ') };
}

export default function GrammarLesson({ lesson, typed, elapsed, soundOn, onNext, onRestart }) {
  const bn = lesson.lang === 'bn';
  const { rule, example } = useMemo(() => splitExample(lesson.text, lesson.lang), [lesson]);
  const firstSentence = useMemo(() => example.split(bn ? /।/ : /[.!?]/)[0].trim(), [example, bn]);
  const words = useMemo(() => firstSentence.split(/\s+/).filter(Boolean).map((w) => ({ word: w, pos: posOf(w, lesson.lang), phonetic: bn ? phoneticBn(w) : phoneticEn(w) })), [firstSentence, lesson.lang, bn]);
  const verbIndex = words.findIndex((w) => w.pos === 'verb');
  const groups = verbIndex > 0
    ? [{ label: bn ? 'কর্তা (Subject)' : 'Subject', items: words.slice(0, verbIndex), cls: 'subject' }, { label: bn ? 'ক্রিয়া (Verb)' : 'Verb', items: words.slice(verbIndex, verbIndex + 1), cls: 'verb' }, { label: bn ? 'কর্ম (Object)' : 'Object', items: words.slice(verbIndex + 1), cls: 'object' }]
    : [{ label: bn ? 'কর্তা (Subject)' : 'Subject', items: words.slice(0, Math.ceil(words.length / 3)), cls: 'subject' }, { label: bn ? 'ক্রিয়া (Verb)' : 'Verb', items: words.slice(Math.ceil(words.length / 3), Math.ceil(words.length * 2 / 3)), cls: 'verb' }, { label: bn ? 'কর্ম (Object)' : 'Object', items: words.slice(Math.ceil(words.length * 2 / 3)), cls: 'object' }];
  const target = [...lesson.text]; const typedChars = [...typed];
  const correct = typedChars.filter((c, i) => c === target[i]).length;
  let combo = 0; for (let i = typedChars.length - 1; i >= 0; i--) { if (typedChars[i] === target[i]) combo++; else break; }
  const score = correct * 10 + combo * 5;
  const pct = Math.round((typedChars.length / Math.max(1, target.length)) * 100);
  const [selected, setSelected] = useState(words[0]?.word || '');
  const [saved, setSaved] = useState([]);
  const [note, setNote] = useState('');
  const [noteMsg, setNoteMsg] = useState('');
  useEffect(() => {
    setSelected(words[0]?.word || ''); setNoteMsg('');
    try {
      setSaved(JSON.parse(localStorage.getItem('shika-saved-words') || '[]'));
      setNote(localStorage.getItem('shika-note-' + lesson.id) || '');
    } catch {}
  }, [lesson.id]);
  function saveWord() {
    const w = selected.replace(/[।,.!?"'()]/g, '');
    if (!w || saved.includes(w)) return;
    const next = [...saved, w]; setSaved(next); localStorage.setItem('shika-saved-words', JSON.stringify(next));
  }
  function removeWord(w) { const next = saved.filter((x) => x !== w); setSaved(next); localStorage.setItem('shika-saved-words', JSON.stringify(next)); }
  function saveNote() { localStorage.setItem('shika-note-' + lesson.id, note); setNoteMsg(bn ? 'নোট সংরক্ষিত হয়েছে ✓' : 'Note saved ✓'); }
  function replay() {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(example);
    u.lang = bn ? 'bn-BD' : 'en-GB'; u.rate = 0.92;
    window.speechSynthesis.speak(u);
  }
  const time = Math.floor(elapsed / 60) + ':' + String(Math.floor(elapsed % 60)).padStart(2, '0');
  return (
    <section className="grammar-dark" aria-label={bn ? 'ব্যাকরণ পাঠ' : 'Grammar lesson'}>
      <div className="g-top">
        <div><div className="g-kicker">{bn ? 'ব্যাকরণ অনুশীলন' : 'GRAMMAR PRACTICE'}</div><h3>{lesson.title}</h3></div>
        <div className="g-stats">
          <div><small>{bn ? 'সময়' : 'Time'}</small><b>⏱ {time}</b></div>
          <div><small>{bn ? 'স্কোর' : 'Score'}</small><b>⭐ {score}</b></div>
          <div><small>{bn ? 'কম্বো' : 'Combo'}</small><b>🔥 x{combo}</b></div>
        </div>
      </div>
      <div className="g-progress" role="progressbar" aria-valuenow={pct} aria-valuemin="0" aria-valuemax="100"><i style={{ width: pct + '%' }} /></div>
      <div className="g-progress-label">{pct}% {bn ? 'সম্পূর্ণ' : 'complete'}</div>
      {rule && <p className="g-rule">📘 {rule}</p>}
      <div className="g-svo">
        {groups.map((g) => (
          <div className={'g-box ' + g.cls} key={g.cls}>
            <div className="g-box-label">{g.label}</div>
            <div className="g-words">
              {g.items.map((w, i) => (
                <button type="button" key={i} className={'g-word pos-' + w.pos + (selected === w.word ? ' selected' : '')} onClick={() => setSelected(w.word)} title={bn ? 'শব্দ নির্বাচন করুন' : 'Select word'}>
                  <span className="g-phonetic">{w.phonetic}</span>
                  <span className="g-text">{w.word}</span>
                  <span className="g-pos">{POS_LABEL[lesson.lang][w.pos]}</span>
                </button>
              ))}
              {g.items.length === 0 && <span className="g-empty">—</span>}
            </div>
          </div>
        ))}
      </div>
      <div className="g-legend">
        {['noun','pronoun','verb','adjective','adverb','preposition','conjunction','article'].map((p) => <span key={p} className={'g-legend-item pos-' + p}><i />{POS_LABEL[lesson.lang][p]}</span>)}
      </div>
      <div className="g-actions">
        <button type="button" className="g-btn" onClick={replay}>🔁 {bn ? 'আবার শুনুন' : 'Replay'}</button>
        <button type="button" className="g-btn" onClick={onRestart}>↻ {bn ? 'আবার শুরু' : 'Restart'}</button>
        <button type="button" className="g-btn primary" onClick={saveWord}>🔖 {bn ? 'শব্দ সংরক্ষণ' : 'Save Word'}: {selected}</button>
        <button type="button" className="g-btn next" onClick={onNext}>{bn ? 'পরের পাঠ' : 'Next'} →</button>
      </div>
      {saved.length > 0 && <div className="g-saved"><b>{bn ? 'সংরক্ষিত শব্দ:' : 'Saved words:'}</b>{saved.map((w) => <button type="button" key={w} className="g-chip" onClick={() => removeWord(w)} title={bn ? 'মুছতে ক্লিক করুন' : 'Click to remove'}>{w} ✕</button>)}</div>}
      <div className="g-note">
        <label htmlFor="grammar-note">{bn ? 'আমার নোট' : 'My note'}</label>
        <textarea id="grammar-note" rows="2" value={note} onChange={(e) => { setNote(e.target.value); setNoteMsg(''); }} placeholder={bn ? 'এই পাঠ সম্পর্কে নোট লিখুন…' : 'Write a note about this lesson…'} />
        <div className="g-note-row"><button type="button" className="g-btn primary" onClick={saveNote}>📝 {bn ? 'নোট সংরক্ষণ করুন' : 'Add Note'}</button>{noteMsg && <span className="g-note-msg">{noteMsg}</span>}</div>
      </div>
      <p className="g-hint">{bn ? 'নিচের বাক্সে পুরো পাঠটি টাইপ করুন। প্রতিটি শব্দে ক্লিক করে তা নির্বাচন ও সংরক্ষণ করা যায়।' : 'Type the full lesson in the box below. Click any word above to select and save it.'}{soundOn ? '' : (bn ? ' শব্দ বন্ধ আছে।' : ' Sound is muted.')}</p>
    </section>
  );
}
