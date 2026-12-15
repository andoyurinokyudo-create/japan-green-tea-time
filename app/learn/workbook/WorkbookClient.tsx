'use client';

import { useEffect, useMemo, useState } from 'react';
import { siteData } from '../../../data/site';

type Entry = {
  id: string;
  day: number;
  japanese: string;
  reading: string;
  romaji: string;
  meaning: string;
  example: string;
  stage: number;
  dueAt: string;
  createdAt: string;
};

const intervals = [1, 3, 7, 14, 28];
function dateAfter(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString();
}

function isEntry(value: unknown): value is Entry {
  if (!value || typeof value !== 'object') return false;
  const item = value as Partial<Entry>;
  return typeof item.id === 'string'
    && Number.isInteger(item.day) && Number(item.day) >= 1 && Number(item.day) <= 28
    && typeof item.japanese === 'string'
    && typeof item.reading === 'string'
    && typeof item.romaji === 'string'
    && typeof item.meaning === 'string'
    && typeof item.example === 'string'
    && Number.isInteger(item.stage) && Number(item.stage) >= 0 && Number(item.stage) < intervals.length
    && typeof item.dueAt === 'string' && Number.isFinite(Date.parse(item.dueAt))
    && typeof item.createdAt === 'string';
}

export default function WorkbookClient({ storageScope }: { storageScope: string }) {
  const storageKey = `jgt-workbook-v1-${storageScope}`;
  const [entries, setEntries] = useState<Entry[]>([]);
  const [day, setDay] = useState('1');
  const [japanese, setJapanese] = useState('');
  const [reading, setReading] = useState('');
  const [romaji, setRomaji] = useState('');
  const [meaning, setMeaning] = useState('');
  const [example, setExample] = useState('');
  const [filter, setFilter] = useState('due');
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    setEntries([]);
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as { version?: number; entries?: unknown[] };
        if (parsed.version === 1 && Array.isArray(parsed.entries)) setEntries(parsed.entries.filter(isEntry));
      }
      setMessage('Your workbook is stored on this device only.');
    } catch {
      setMessage('Local storage is unavailable. Export your workbook regularly to keep a copy.');
    }
    setReady(true);
  }, [storageKey]);

  const persist = (next: Entry[]) => {
    setEntries(next);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify({ version: 1, entries: next }));
      setMessage('Saved on this device.');
    } catch {
      setMessage('Could not save locally. Export a copy of your workbook.');
    }
  };

  const dueEntries = useMemo(() => entries.filter(entry => new Date(entry.dueAt).getTime() <= Date.now()), [entries]);
  const visibleEntries = useMemo(() => {
    if (filter === 'due') return dueEntries;
    if (filter === 'all') return entries;
    return entries.filter(entry => String(entry.day) === filter);
  }, [entries, dueEntries, filter]);

  const addEntry = () => {
    if (!japanese.trim() || !meaning.trim()) {
      setMessage('Add at least the Japanese word or phrase and its meaning.');
      return;
    }
    const now = new Date().toISOString();
    const next: Entry = {
      id: typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : String(Date.now()),
      day: Number(day), japanese: japanese.trim(), reading: reading.trim(), romaji: romaji.trim(),
      meaning: meaning.trim(), example: example.trim(), stage: 0, dueAt: dateAfter(1), createdAt: now,
    };
    persist([next, ...entries]);
    setJapanese(''); setReading(''); setRomaji(''); setMeaning(''); setExample('');
  };

  const markRecall = (entry: Entry, remembered: boolean) => {
    const stage = remembered ? Math.min(entry.stage + 1, intervals.length - 1) : 0;
    const next = entries.map(item => item.id === entry.id
      ? { ...item, stage, dueAt: dateAfter(remembered ? intervals[stage] : 1) }
      : item);
    persist(next);
  };

  const removeEntry = (id: string) => persist(entries.filter(entry => entry.id !== id));

  const exportWorkbook = () => {
    const body = entries.map(entry => {
      const theme = siteData.themes.find(item => item.day === entry.day);
      return [
        'DAY ' + entry.day + ' · ' + (theme?.title || ''),
        entry.japanese,
        entry.reading,
        entry.romaji,
        entry.meaning,
        entry.example,
        'Review stage: ' + entry.stage + ' · Next review: ' + new Date(entry.dueAt).toLocaleDateString(),
        '',
      ].join('\n');
    }).join('\n');
    const blob = new Blob(['Japan Green Tea Time · Personal Vocabulary Workbook\n\n' + body], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'jgt-personal-vocabulary-workbook.txt';
    document.body.appendChild(anchor); anchor.click(); anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return <div className="jgt-workbook">
    <section className="member-panel workbook-summary">
      <div><span className="member-kicker">YOUR PERSONAL VOCABULARY BANK</span><h2>{entries.length} saved item{entries.length === 1 ? '' : 's'}</h2><p>{dueEntries.length} item{dueEntries.length === 1 ? '' : 's'} due for review today. Reviews follow a 1 · 3 · 7 · 14 · 28-day retrieval schedule.</p></div>
      <button type="button" onClick={exportWorkbook} disabled={!entries.length}>Export workbook</button>
    </section>

    <section className="member-panel workbook-form">
      <span className="member-kicker">ADD A WORD OR EXPRESSION</span>
      <h2>Build your vocabulary notebook.</h2>
      <label>JGT theme<select value={day} onChange={event => setDay(event.target.value)}>{siteData.themes.map(theme => <option key={theme.day} value={theme.day}>Day {theme.day} · {theme.title}</option>)}</select></label>
      <label>Japanese (kanji / kana)<input value={japanese} onChange={event => setJapanese(event.target.value)} placeholder="例：おすすめ" maxLength={100}/></label>
      <div className="workbook-fields">
        <label>Reading (kana)<input value={reading} onChange={event => setReading(event.target.value)} placeholder="おすすめ" maxLength={100}/></label>
        <label>Romaji<input value={romaji} onChange={event => setRomaji(event.target.value)} placeholder="osusume" maxLength={100}/></label>
      </div>
      <label>Meaning in context<input value={meaning} onChange={event => setMeaning(event.target.value)} placeholder="recommendation" maxLength={240}/></label>
      <label>Example sentence (optional)<textarea value={example} onChange={event => setExample(event.target.value)} rows={3} placeholder="おすすめは何ですか。"/></label>
      <button type="button" onClick={addEntry}>Save vocabulary item</button>
      <p className="workbook-note">Romaji is a support tool. Prioritise reading and recalling the kana or kanji.</p>
    </section>

    <section className="workbook-review">
      <div className="workbook-review-head"><div><span className="member-kicker">SPACED RETRIEVAL</span><h2>Review your vocabulary.</h2></div><select aria-label="Filter vocabulary" value={filter} onChange={event => setFilter(event.target.value)}><option value="due">Due today</option><option value="all">All saved items</option>{siteData.themes.map(theme => <option key={theme.day} value={String(theme.day)}>Day {theme.day} · {theme.title}</option>)}</select></div>
      {!ready && <p>Loading your workbook…</p>}
      {ready && visibleEntries.length === 0 && <div className="member-panel"><h3>{filter === 'due' ? 'You are up to date.' : 'No vocabulary here yet.'}</h3><p>{filter === 'due' ? 'Add a new word or switch to all saved items to review your notebook.' : 'Save words from your JGT lessons to start building a personal vocabulary bank.'}</p></div>}
      <div className="workbook-cards">{visibleEntries.map(entry => {
        const theme = siteData.themes.find(item => item.day === entry.day);
        return <article className="member-panel workbook-card" key={entry.id}>
          <div className="workbook-card-top"><span className="member-kicker">DAY {entry.day} · {theme?.title}</span><button className="workbook-remove" type="button" onClick={() => removeEntry(entry.id)} aria-label={'Delete ' + entry.japanese}>Delete</button></div>
          <h3 lang="ja">{entry.japanese}</h3>
          {entry.reading && <p>{entry.reading}</p>}
          {entry.romaji && <p className="workbook-romaji">{entry.romaji}</p>}
          <p><strong>Meaning:</strong> {entry.meaning}</p>
          {entry.example && <p lang="ja" className="workbook-example">{entry.example}</p>}
          <p className="workbook-due">Review {entry.stage + 1} · Next: {new Date(entry.dueAt).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'})}</p>
          <div className="workbook-actions"><button type="button" onClick={() => markRecall(entry, true)}>I remembered it</button><button type="button" className="secondary" onClick={() => markRecall(entry, false)}>Practise again tomorrow</button></div>
        </article>;
      })}</div>
    </section>
    <p className="workbook-note" role="status">{message} This notebook is not synced to your JGT account or shared with Yurino.</p>
  </div>;
}
