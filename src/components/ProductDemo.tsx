import { useId, useState } from 'react';
import { ArrowUpRight, BookOpen, Check, ChevronRight, Circle, CalendarDays, Heart, Inbox, Laptop, Moon, Plus, RotateCcw, Search, ShieldCheck, Smartphone, Star, Sun } from 'lucide-react';
import './ProductDemo.css';

type Language = 'en' | 'ru';
type Theme = 'light' | 'dark';
type DemoSlug = 'taskfocus' | 'mindtrack' | 'cortexmap';
interface Props { slug: string; lang: Language; theme: Theme; live?: string; }
const isDemoSlug = (slug: string): slug is DemoSlug => ['taskfocus', 'mindtrack', 'cortexmap'].includes(slug);
const text = (lang: Language, en: string, ru: string) => lang === 'ru' ? ru : en;
const config = {
  taskfocus: { name: 'TaskFocus', host: 'taskfocus-eight.vercel.app', accent: '#0066cc', darkAccent: '#89bdff', link: 'https://taskfocus-eight.vercel.app/' },
  mindtrack: { name: 'MindTrack', host: 'simifar.github.io/mindtrack', accent: '#08776b', darkAccent: '#89ddd0', link: 'https://simifar.github.io/mindtrack/' },
  cortexmap: { name: 'CortexMap', host: 'simifar.github.io/CortexMap', accent: '#6953bd', darkAccent: '#c4b5fd', link: 'https://simifar.github.io/CortexMap/' },
};

const sampleTasks = [
  ['Review the project brief', 'Проверить техническое задание'],
  ['Update the documentation', 'Обновить документацию'],
  ['Prepare for tomorrow', 'Подготовиться к завтрашнему дню'],
  ['Reply to team messages', 'Ответить на сообщения команды'],
  ['Organize project files', 'Разобрать файлы проекта'],
];
function TaskFocusModel({ lang }: { lang: Language }) {
  const t = (en: string, ru: string) => text(lang, en, ru);
  const [planned, setPlanned] = useState([0, 1, 2]);
  const [done, setDone] = useState<number[]>([]);
  const [tab, setTab] = useState<'today' | 'inbox'>('today');
  const active = planned.filter(n => !done.includes(n));
  const list = tab === 'today' ? planned : sampleTasks.map((_, n) => n).filter(n => !planned.includes(n));
  return <div className="pd-app pd-taskfocus">
    <nav className="pd-side" aria-label={t('TaskFocus demo pages', 'Разделы демо TaskFocus')}>
      <span className="pd-brand"><CalendarDays size={17} /> TaskFocus</span>
      <button type="button" className="pd-nav-button" aria-pressed={tab === 'today'} onClick={() => setTab('today')}><CalendarDays size={16}/>{t('Today', 'Сегодня')}</button>
      <button type="button" className="pd-nav-button" aria-pressed={tab === 'inbox'} onClick={() => setTab('inbox')}><Inbox size={16}/>{t('Inbox', 'Входящие')}</button>
      <span className="pd-side-note">{t('A clearer day.', 'День без перегруза.')}</span>
    </nav>
    <div className="pd-main">
      <p className="pd-eyebrow">{t('MY PLAN', 'МОЙ ПЛАН')}</p>
      <div className="pd-heading"><h4>{tab === 'today' ? t('Today', 'Сегодня') : t('Inbox', 'Входящие')}</h4><span className="pd-count" aria-live="polite">{active.length} / 5</span></div>
      {tab === 'today' && <><div className="pd-progress" role="progressbar" aria-label={t('Daily task capacity', 'Место в плане дня')} aria-valuenow={active.length} aria-valuemax={5} aria-valuemin={0}><span style={{width: `${active.length / 5 * 100}%`}}/></div><div className="pd-feature"><p className="pd-eyebrow">{t('UP NEXT', 'СЛЕДУЮЩАЯ ЗАДАЧА')}</p><strong>{active.length ? sampleTasks[active[0]][lang === 'ru' ? 1 : 0] : t('All done for today', 'План на день выполнен')}</strong><span>{t('One meaningful step at a time', 'Один важный шаг за раз')}</span></div></>}
      <div className="pd-list" role="list" aria-label={tab === 'today' ? t('Daily plan', 'План дня') : t('Inbox tasks', 'Входящие задачи')}>
        {list.map(n => <div className="pd-row" role="listitem" key={n}>
          {tab === 'today' ? <button type="button" className="pd-taskbutton" aria-pressed={done.includes(n)} onClick={() => setDone(old => old.includes(n) ? (active.length < 5 ? old.filter(x => x !== n) : old) : [...old,n])}>{done.includes(n) ? <Check size={18}/> : <Circle size={18}/>}<span className={done.includes(n) ? 'pd-done' : ''}>{sampleTasks[n][lang === 'ru' ? 1 : 0]}</span></button> : <><span>{sampleTasks[n][lang === 'ru' ? 1 : 0]}</span><button type="button" className="pd-icon-button" aria-label={`${t('Add to Today:', 'Добавить на сегодня:')} ${sampleTasks[n][lang === 'ru' ? 1 : 0]}`} disabled={active.length >= 5} onClick={() => setPlanned(old => [...old,n])}><Plus size={18}/></button></>}
        </div>)}
        {!list.length && <div className="pd-empty">{t('Inbox is clear', 'Входящих задач нет')}</div>}
      </div>
      <p className="pd-help">{tab === 'today' ? t('Try marking a task as done or adding one from Inbox.', 'Отметь задачу выполненной или добавь новую из входящих.') : t('Choose tasks for your day. Up to five active tasks.', 'Добавь задачи в план. Не более пяти активных задач.')}</p>
    </div>
  </div>;
}

const moods = [ ['😔','Low','Грустно'], ['😕','Uneasy','Тревожно'], ['😐','Neutral','Ровно'], ['🙂','Good','Хорошо'], ['😊','Great','Отлично'] ];
function MindTrackModel({ lang }: { lang: Language }) {
  const t = (en: string, ru: string) => text(lang, en, ru);
  const [tab, setTab] = useState<'diary' | 'tests'>('diary');
  const [mood, setMood] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);
  return <div className="pd-app pd-mindtrack">
    <nav className="pd-side" aria-label={t('MindTrack demo pages', 'Разделы демо MindTrack')}>
      <span className="pd-brand"><Heart size={17}/> MindTrack</span>
      <button type="button" className="pd-nav-button" aria-pressed={tab === 'diary'} onClick={() => setTab('diary')}><Heart size={16}/>{t('Diary', 'Дневник')}</button>
      <button type="button" className="pd-nav-button" aria-pressed={tab === 'tests'} onClick={() => setTab('tests')}><BookOpen size={16}/>{t('Questionnaires', 'Опросники')}</button>
      <span className="pd-side-note"><ShieldCheck size={13}/> {t('No account needed', 'Без аккаунта')}</span>
    </nav>
    <div className="pd-main">
      <p className="pd-eyebrow">{t('SELF-OBSERVATION', 'САМОНАБЛЮДЕНИЕ')}</p>
      <div className="pd-heading"><h4>{tab === 'diary' ? t('Mood diary', 'Дневник настроения') : t('Questionnaires', 'Опросники')}</h4></div>
      {tab === 'diary' ? <>
        <div className="pd-feature pd-mood"><p className="pd-eyebrow">{t('SAMPLE CHECK-IN', 'ПРИМЕР ЗАПИСИ')}</p><strong>{t('Choose a sample mood', 'Выбери пример настроения')}</strong><div className="pd-moods" role="group" aria-label={t('Sample mood', 'Пример настроения')}>{moods.map(([emoji,en,ru],n)=><button type="button" key={n} onClick={() => {setMood(n);setSaved(false)}} aria-label={t(en,ru)} aria-pressed={mood === n}>{emoji}<span>{t(en,ru)}</span></button>)}</div><button type="button" className="pd-primary" disabled={mood === null} onClick={() => setSaved(true)}>{saved ? t('Saved in this demo', 'Сохранено в демо') : t('Save sample', 'Сохранить пример')}{saved && <Check size={14}/>}</button></div>
        <div className="pd-row"><ShieldCheck size={18}/><span><strong>{t('Private by design', 'Приватность по умолчанию')}</strong><small>{t('This demo does not store or transmit your selection.', 'Демо не сохраняет и не передаёт выбранное значение.')}</small></span></div>
        {saved && mood !== null && <p className="pd-help" role="status">{t('Sample entry:', 'Пример записи:')} {moods[mood][0]} {t(moods[mood][1],moods[mood][2])}</p>}
      </> : <><div className="pd-list">{[['WHO-5', 'Well-being', 'Благополучие'], ['PSS-10', 'Perceived stress', 'Воспринимаемый стресс'], ['ASRS', 'Attention and activity', 'Внимание и активность']].map(([name,en,ru])=><div className="pd-row" key={name}><span className="pd-badge">{name}</span><strong>{t(en,ru)}</strong></div>)}</div><p className="pd-help">{t('Questionnaires are for self-observation, not a medical diagnosis. Open the full app to use them.', 'Опросники предназначены для самонаблюдения, а не для диагноза. Пройти их можно в полном приложении.')}</p></>}
    </div>
  </div>;
}

const resources = [
  {level:'A1', title:'Basic phrases', titleRu:'Базовые фразы', kind:'Vocabulary', kindRu:'Лексика'},
  {level:'A2', title:'Everyday listening', titleRu:'Аудирование на каждый день', kind:'Listening', kindRu:'Аудирование'},
  {level:'B1', title:'Reading practice', titleRu:'Практика чтения', kind:'Reading', kindRu:'Чтение'},
  {level:'B2', title:'Speaking practice', titleRu:'Разговорная практика', kind:'Speaking', kindRu:'Разговорный язык'},
  {level:'C1', title:'Advanced grammar', titleRu:'Продвинутая грамматика', kind:'Grammar', kindRu:'Грамматика'},
  {level:'C2', title:'Academic texts', titleRu:'Академические тексты', kind:'Reading', kindRu:'Чтение'}
];
function CortexMapModel({ lang }: { lang: Language }) {
  const t = (en: string, ru: string) => text(lang, en, ru);
  const [level,setLevel] = useState('all');
  const [query,setQuery] = useState('');
  const [favorites,setFavorites] = useState<string[]>([]);
  const [onlyFavorites,setOnlyFavorites] = useState(false);
  const id = useId();
  const shown = resources.filter(r => (level === 'all' || level === r.level) && (!onlyFavorites || favorites.includes(r.level)) && `${r.title} ${r.titleRu} ${r.kind} ${r.kindRu}`.toLowerCase().includes(query.trim().toLowerCase()));
  return <div className="pd-app pd-cortexmap"><div className="pd-main">
    <p className="pd-brand"><BookOpen size={19}/> CortexMap</p><p className="pd-eyebrow">{t('ENGLISH LEARNING', 'ИЗУЧЕНИЕ АНГЛИЙСКОГО')}</p><div className="pd-heading"><h4>{t('Find your next step','Найди следующий шаг')}</h4></div>
    <div className="pd-search"><Search size={17}/><label className="pd-sr-only" htmlFor={id}>{t('Search sample resources','Поиск примеров материалов')}</label><input id={id} type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder={t('Search sample resources','Поиск примеров')}/><button type="button" className="pd-icon-button" aria-label={t('Show favorites only','Только избранное')} aria-pressed={onlyFavorites} onClick={() => setOnlyFavorites(x=>!x)}><Star size={18} fill={onlyFavorites?'currentColor':'none'}/></button></div>
    <div className="pd-levels" role="group" aria-label={t('Filter CEFR level','Фильтр по уровню CEFR')}>{['all','A1','A2','B1','B2','C1','C2'].map(n=><button type="button" key={n} aria-pressed={n===level} onClick={()=>setLevel(n)}>{n === 'all' ? t('All','Все') : n}</button>)}</div>
    <div className="pd-list pd-resource-list" aria-live="polite">{shown.length ? shown.map(r=><div className="pd-row" key={r.level}><span className="pd-badge">{r.level}</span><div><strong>{t(r.title,r.titleRu)}</strong><small>{t(r.kind,r.kindRu)}</small></div><button type="button" className="pd-icon-button" aria-label={`${t('Favorite', 'В избранное')}: ${t(r.title,r.titleRu)}`} aria-pressed={favorites.includes(r.level)} onClick={()=>setFavorites(old=>old.includes(r.level)?old.filter(x=>x!==r.level):[...old,r.level])}><Star size={18} fill={favorites.includes(r.level)?'currentColor':'none'}/></button></div>) : <div className="pd-empty">{t('No matching samples','Нет подходящих примеров')}</div>}</div><p className="pd-help">{t('Sample materials demonstrate search, level filters and favorites.', 'Примеры показывают поиск, фильтры по уровню и избранное.')}</p>
  </div></div>;
}

export default function ProductDemo({ slug, lang, theme, live }: Props) {
  const [device, setDevice] = useState<'desktop'|'mobile'>('desktop');
  const [chosenTheme,setChosenTheme] = useState<Theme|null>(null);
  const [reset,setReset] = useState(0);
  if (!isDemoSlug(slug)) return null;
  const t = (en: string, ru: string) => text(lang, en, ru);
  const data = config[slug];
  const activeTheme = chosenTheme ?? theme;
  const Model = slug === 'taskfocus' ? TaskFocusModel : slug === 'mindtrack' ? MindTrackModel : CortexMapModel;
  return <section className="pd-root" aria-label={`${data.name} — ${t('interactive demo','интерактивное демо')}`}>
    <div className="pd-top"><div><span className="pd-live-label"><span className="pd-dot"/>{t('INTERACTIVE DEMO','ИНТЕРАКТИВНОЕ ДЕМО')}</span><h3>{data.name}</h3></div><div className="pd-toolbar">
      <div className="pd-switch" role="group" aria-label={t('Preview device','Устройство')}><button type="button" aria-label={t('Desktop','Компьютер')} aria-pressed={device==='desktop'} onClick={()=>setDevice('desktop')}><Laptop size={18}/></button><button type="button" aria-label={t('Mobile','Телефон')} aria-pressed={device==='mobile'} onClick={()=>setDevice('mobile')}><Smartphone size={18}/></button></div>
      <div className="pd-switch" role="group" aria-label={t('Preview theme','Тема демо')}><button type="button" aria-label={t('Light theme','Светлая тема')} aria-pressed={activeTheme==='light'} onClick={()=>setChosenTheme('light')}><Sun size={18}/></button><button type="button" aria-label={t('Dark theme','Тёмная тема')} aria-pressed={activeTheme==='dark'} onClick={()=>setChosenTheme('dark')}><Moon size={18}/></button></div>
      <button type="button" className="pd-reset" aria-label={t('Reset demo','Сбросить демо')} onClick={()=>{setReset(x=>x+1);setChosenTheme(null)}}><RotateCcw size={17}/></button>
    </div></div>
    <div className="pd-stage" data-device={device} data-demo-theme={activeTheme} data-product={slug} style={{'--pd-accent-light':data.accent,'--pd-accent-dark':data.darkAccent} as React.CSSProperties}>
      <div className="pd-frame"><div className="pd-chrome" aria-hidden="true">{device==='desktop' ? <><div className="pd-dots"><i/><i/><i/></div><span>{data.host}</span><ChevronRight size={13}/></> : <span className="pd-island"/>}</div><Model key={`${slug}-${reset}`} lang={lang}/>{device==='mobile' && <div className="pd-home-indicator" aria-hidden="true"><i/></div>}</div>
    </div>
    <div className="pd-footer"><p>{t('Simplified model · fictional examples · nothing is saved or sent.','Упрощённая модель · вымышленные примеры · ничего не сохраняется и не отправляется.')}</p><a href={live || data.link} target="_blank" rel="noopener noreferrer">{t('Open actual product','Открыть приложение')} <ArrowUpRight size={15}/></a></div>
  </section>;
}
