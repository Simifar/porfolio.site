import { useState } from 'react';
import { ArrowDown, ArrowRight, BookOpen, CheckCircle2, Cloud, Film, GraduationCap, Laptop, Layers, Monitor, Video } from 'lucide-react';
import { useApp } from '../lib/context';
import TransitionLink from './TransitionLink';
import './portfolio-proof.css';

type Text = { en: string; ru: string };
const L = (en: string, ru: string): Text => ({ en, ru });

const workflow = [
  {
    title: L('Live session', 'Вебинар'),
    summary: L('Mirapolis', 'Mirapolis'),
    icon: Video,
    description: L('I prepare the classroom computer and webinar equipment, connect the instructor and support the online and in-person session.', 'Подготавливаю компьютер аудитории и оборудование, подключаю преподавателя и сопровождаю онлайн- и очных участников.'),
    outcome: L('Session running; recording started.', 'Занятие запущено, запись начата.'),
    items: [{ icon: Monitor, name: L('Classroom', 'Аудитория'), detail: L('Presenter’s workstation and equipment', 'ПК преподавателя и оборудование') }, { icon: Video, name: L('Mirapolis', 'Mirapolis'), detail: L('Online session and platform recording', 'Онлайн-занятие и запись платформы') }],
  },
  {
    title: L('Recordings', 'Резервирование'),
    summary: L('Three capture paths', 'Три источника записи'),
    icon: Layers,
    description: L('The webinar platform’s recording is supplemented by FastStone Capture on the presenter’s computer and a separate recording laptop.', 'Запись вебинара на платформе дополняется резервной записью через FastStone Capture на ПК преподавателя и отдельным ноутбуком.'),
    outcome: L('Recording files available for processing.', 'Файлы записей для дальнейшей обработки.'),
    items: [{ icon: Video, name: L('Mirapolis', 'Mirapolis'), detail: L('Platform recording', 'Запись внутри вебинара') }, { icon: Monitor, name: L('FastStone Capture', 'FastStone Capture'), detail: L('Presenter computer backup', 'Резерв на ПК преподавателя') }, { icon: Laptop, name: L('Separate laptop', 'Отдельный ноутбук'), detail: L('Additional capture path', 'Дополнительная запись') }],
  },
  {
    title: L('Processing', 'Обработка'),
    summary: L('Movavi', 'Movavi'),
    icon: Film,
    description: L('I work with the recording files in Movavi and prepare the video for distribution.', 'Работаю с файлами записи в Movavi и подготавливаю итоговое видео для выдачи.'),
    outcome: L('Processed video file.', 'Обработанный видеофайл.'),
    items: [{ icon: Film, name: L('Movavi', 'Movavi'), detail: L('Video editing and processing', 'Монтаж и обработка видео') }, { icon: CheckCircle2, name: L('Ready to distribute', 'Готово к выдаче'), detail: L('Prepared recording file', 'Подготовленный файл записи') }],
  },
  {
    title: L('Delivery', 'Выдача записи'),
    summary: L('Yandex Disk · 1C', 'Яндекс.Диск · 1С'),
    icon: Cloud,
    description: L('I upload the video to Yandex Disk, add its link to the 1C training record and hand the recording over for distribution to course participants.', 'Выгружаю видео на Яндекс.Диск, добавляю ссылку в карточку 1С и передаю запись слушателям курса.'),
    outcome: L('Recording linked and distributed.', 'Запись привязана и выдана слушателям.'),
    items: [{ icon: Cloud, name: L('Yandex Disk', 'Яндекс.Диск'), detail: L('Storage and link', 'Хранение видео и ссылка') }, { icon: BookOpen, name: L('1C', '1С'), detail: L('Recording link in the training record', 'Ссылка в карточке занятия') }, { icon: ArrowDown, name: L('Participants', 'Слушатели'), detail: L('Recording delivery', 'Выдача записи') }],
  },
] as const;

export function WebinarWorkflow() {
  const { lang } = useApp();
  const [selected, setSelected] = useState(1);
  const step = workflow[selected];
  return (
    <section id="webinar-workflow" className="site-shell portfolio-proof" aria-labelledby="webinar-workflow-title">
      <header className="proof-heading">
        <div>
          <p className="proof-eyebrow">{lang === 'ru' ? 'Потенциал · IT-практика' : 'Potencial · IT in practice'}</p>
          <h2 className="section-title" id="webinar-workflow-title">{lang === 'ru' ? 'От вебинара до записи' : 'From webinar to recording'}</h2>
        </div>
        <p>{lang === 'ru' ? 'Рабочий процесс, который я сопровождаю в учебном центре: онлайн-занятие, резервные записи, обработка и выдача.' : 'The workflow I support at the training center: online sessions, backup recordings, processing and delivery.'}</p>
      </header>
      <div className="proof-flow">
        <div className="proof-flow-nav" role="group" aria-label={lang === 'ru' ? 'Этапы рабочего процесса' : 'Workflow stages'}>
          {workflow.map((item, index) => {
            const Icon = item.icon;
            return (
              <button type="button" className="proof-flow-stage" key={item.title.en} aria-pressed={selected === index} aria-controls="webinar-workflow-detail" onClick={() => setSelected(index)}>
                <span className="proof-flow-stage__top"><span>0{index + 1}</span><Icon size={20} aria-hidden="true" /></span>
                <strong>{item.title[lang]}</strong><span className="proof-flow-stage__summary">{item.summary[lang]}</span>
              </button>
            );
          })}
        </div>
        <div className="proof-flow-detail" id="webinar-workflow-detail" aria-live="polite" aria-atomic="true">
          <div className="proof-flow-overview">
            <span className="proof-stage-index">{lang === 'ru' ? 'Этап' : 'Step'} {selected + 1} / {workflow.length}</span>
            <h3>{step.title[lang]}</h3>
            <p>{step.description[lang]}</p>
          </div>
          <div className="proof-flow-visual">
            <div className="proof-flow-nodes" aria-label={lang === 'ru' ? 'Инструменты и участники этапа' : 'Tools and participants at this stage'}>
              {step.items.map(item => {
                const Icon = item.icon;
                return <div key={item.name.en} className="proof-flow-node"><Icon size={24} aria-hidden="true" /><div><strong>{item.name[lang]}</strong><small>{item.detail[lang]}</small></div></div>;
              })}
            </div>
            <div className="proof-flow-output"><ArrowDown size={18} aria-hidden="true" /><span>{step.outcome[lang]}</span></div>
          </div>
        </div>
        <p className="proof-flow-note">{lang === 'ru' ? 'Обобщённая схема реального рабочего процесса; без записей, внутренних ссылок и данных слушателей.' : 'A simplified view of the real workflow, without recordings, internal links or participant data.'}</p>
      </div>
    </section>
  );
}

const branches = [
  { icon: Layers, title: 'O!task', period: L('6 months · remote', '6 месяцев · удалённо'), text: L('Product research and documentation', 'Исследование продукта и документация') },
  { icon: Monitor, title: 'Web Do', period: L('Separate professional experience', 'Отдельный опыт'), text: L('UX audits and presale research', 'UX-аудиты и пресейл-исследования') },
];

export function CareerTimeline() {
  const { lang } = useApp();
  return (
    <section id="career-timeline" className="site-shell portfolio-proof portfolio-proof--timeline" aria-labelledby="career-timeline-title">
      <header className="proof-heading">
        <div><p className="proof-eyebrow">{lang === 'ru' ? 'Личный путь' : 'Personal journey'}</p><h2 className="section-title" id="career-timeline-title">{lang === 'ru' ? 'Опыт и развитие' : 'Experience and growth'}</h2></div>
        <p>{lang === 'ru' ? 'Техническая работа, профильное образование и продуктовые проекты — разные направления одного пути.' : 'Technical work, formal study and personal products: distinct parts of one journey.'}</p>
      </header>
      <div className="proof-career">
        <ol className="proof-career-rail" aria-label={lang === 'ru' ? 'Подтверждённые вехи' : 'Confirmed milestones'}>
          <li>
            <div className="proof-career-date"><span className="proof-career-dot proof-career-dot--present" aria-hidden="true" /><time dateTime="2024-10">{lang === 'ru' ? 'Октябрь 2024' : 'October 2024'}</time><span>{lang === 'ru' ? 'по настоящее время' : 'to present'}</span></div>
            <div className="proof-career-card"><span className="proof-career-icon"><Monitor size={21} aria-hidden="true" /></span><div><h3>{lang === 'ru' ? 'УЦ «Потенциал»' : 'Potencial Training Centre'}</h3><p>{lang === 'ru' ? 'IT-поддержка, рабочие станции, вебинары' : 'IT support, workstations, webinars'}</p></div></div>
          </li>
          <li>
            <div className="proof-career-date"><span className="proof-career-dot" aria-hidden="true" /><time dateTime="2026">2026</time></div>
            <div className="proof-career-card"><span className="proof-career-icon"><GraduationCap size={22} aria-hidden="true" /></span><div><h3>{lang === 'ru' ? 'Диплом ЕЭТК' : 'College diploma'}</h3><p>{lang === 'ru' ? 'Информационные системы и программирование' : 'Information Systems and Programming'}</p></div></div>
          </li>
        </ol>
        <div className="proof-career-branches">
          <div className="proof-career-branch-heading">{lang === 'ru' ? 'Дополнительный профессиональный опыт' : 'Additional professional experience'}</div>
          {branches.map(({ icon: Icon, ...entry }) => <article className="proof-career-branch" key={entry.title}><Icon size={21} aria-hidden="true" /><div><h3>{entry.title}</h3><p>{entry.text[lang]}</p><small>{entry.period[lang]}</small></div></article>)}
          <div className="proof-career-branch-heading proof-career-branch-heading--projects">{lang === 'ru' ? 'Личные проекты' : 'Personal projects'}</div>
          <div className="proof-career-links">
            {['TaskFocus', 'MindTrack', 'CortexMap'].map(name => <TransitionLink key={name} to={'/work/' + name.toLowerCase()}>{name}<ArrowRight size={14} aria-hidden="true" /></TransitionLink>)}
          </div>
        </div>
      </div>
    </section>
  );
}
