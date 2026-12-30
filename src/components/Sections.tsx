import { ArrowDown, ArrowUp, ArrowUpRight, Copy, ExternalLink, ChevronDown, Send } from 'lucide-react';
import { Link } from 'react-router';
import { projects } from '../content/projects';
import { employerCases, auditSample } from '../content/employer';
import { WebinarWorkflow } from './PortfolioProof';
import PcExplorer from './PcExplorer';
import { skillGroups } from '../content/skills';
import { useApp } from '../lib/context';
import TransitionLink from './TransitionLink';
import { EMAIL, copyEmail } from './Toast';
import ProjectDemoShowcase from './ProjectDemoShowcase';

function ProjectActions({ project }: { project: (typeof projects)[number] }) {
  const { t } = useApp();

  return (
    <div className="project-actions">
      <TransitionLink
        to={`/work/${project.slug}`}
        className="project-action project-action--primary"
      >
        {project.caseStudy ? t.work.viewCase : t.work.viewOverview}
        <ArrowUpRight size={16} aria-hidden="true" />
      </TransitionLink>
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="project-action"
        >
          {project.slug === 'cortexmap'
            ? t.work.openCatalog
            : t.work.openProduct}
          <ExternalLink size={14} aria-hidden="true" />
        </a>
      )}
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="project-action project-action--quiet"
      >
        {t.work.repository}
        <ExternalLink size={12} aria-hidden="true" />
      </a>
    </div>
  );
}

export function Experience() {
  const { t, lang } = useApp();
  const ru = lang === 'ru';
  return (
    <section id="experience" className="site-shell hire-experience" aria-labelledby="experience-title">
      <header className="hire-section-intro">
        <div><p className="hire-kicker">{ru ? 'Профессиональный опыт' : 'Selected experience'}</p><h2 id="experience-title" className="section-title">{ru ? 'Реальные рабочие кейсы' : 'Professional experience'}</h2></div>
        <p>{ru ? 'Три разных направления работы: техническое сопровождение, продукт и взаимодействие с клиентами.' : 'Three areas of real work: technical operations, product documentation and client research.'}</p>
      </header>
      <div className="hire-case-grid">
        {employerCases.map((entry, index) => (
          <article key={entry.id} className="hire-case" id={'case-'+entry.id} data-reveal="">
            <div className="hire-case-top"><span className="hire-case-index">0{index+1}</span><span>{entry.period[lang]}</span></div>
            <h3>{entry.company[lang]}</h3>
            <p className="hire-case-role">{entry.role[lang]}</p>
            <dl className="hire-case-details">
              <div><dt>{ru ? 'Задача' : 'Task'}</dt><dd>{entry.task[lang]}</dd></div>
              <div><dt>{ru ? 'Что сделал' : 'What I did'}</dt><dd>{entry.actions[lang]}</dd></div>
              <div className="hire-case-result"><dt>{ru ? 'Результат' : 'Result'}</dt><dd>{entry.result[lang]}</dd></div>
            </dl>
            {entry.id === 'potencial' && <Link className="hire-proof-link" to="/?section=webinar-workflow">{entry.proof[lang]} <ArrowDown size={15} aria-hidden="true" /></Link>}
            {entry.id === 'otask' && <a className="hire-proof-link" href="https://otask.ru/tx_cat_support/roli/" target="_blank" rel="noopener noreferrer">{entry.proof[lang]} <ExternalLink size={15} aria-hidden="true" /></a>}
            {entry.id === 'webdo' && <details className="hire-sample"><summary>{entry.proof[lang]} <ChevronDown size={16} aria-hidden="true" /></summary><p className="hire-disclaimer">{auditSample.disclaimer[lang]}</p><dl><div><dt>{ru ? 'Проблема' : 'Problem'}</dt><dd>{auditSample.problem[lang]}</dd></div><div><dt>{ru ? 'Решение' : 'Recommendation'}</dt><dd>{auditSample.recommendation[lang]}</dd></div><div><dt>{ru ? 'Проверка' : 'Validation'}</dt><dd>{auditSample.check[lang]}</dd></div></dl></details>}
          </article>
        ))}
      </div>
      <details className="hire-disclosure" id="technical-proof">
        <summary><span><strong>{ru ? 'Технический кейс «Потенциала»' : 'Potencial technical case'}</strong><small>{ru ? 'Процесс вебинаров и интерактивная схема ПК' : 'Webinar workflow and interactive PC explorer'}</small></span><ChevronDown size={20} aria-hidden="true" /></summary>
        <div className="hire-technical-content"><WebinarWorkflow /><div className="hire-hardware"><div><p className="hire-kicker">{ru ? 'Компьютерное оборудование' : 'Computer equipment'}</p><h3>{ru ? 'Практика на рабочих станциях' : 'Hands-on workstation maintenance'}</h3><p>{ru ? 'Ремонтировал блоки питания и обслуживал вентиляторы. Схема поясняет подтверждённый опыт, а не характеристики конкретного ПК.' : 'Repaired power supplies and serviced cooling fans. The explorer illustrates confirmed experience, not specifications of a particular computer.'}</p></div><PcExplorer /></div></div>
      </details>
      <div className="hire-education record education"><p className="record-meta">{t.experience.educationLabel}</p><h3>{t.experience.education}</h3></div>
    </section>
  );
}

export function Skills() {
  const { t, lang } = useApp();
  return (
    <section id="inventory" className="site-shell split" aria-labelledby="skills-title">
      <h2 className="section-title" id="skills-title">{lang === 'ru' ? 'Чем могу быть полезен' : 'How I can help'}</h2>
      <dl>
        {skillGroups.map(group => (
          <div className="record skill-row" key={group.label.en} data-reveal="">
            <dt>{group.label[lang]}</dt>
            <dd><ul>{group.items.map(skill => <li key={skill.en}>{skill[lang]}</li>)}</ul><p className="hire-tools">{group.tools[lang]}</p></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function SelectedWork() {
  const { t, lang } = useApp();
  return (
    <section id="work" className="site-shell projects hire-projects" aria-labelledby="work-title">
      <div className="split">
        <h2 id="work-title" className="section-title">{lang === 'ru' ? 'Личные проекты' : 'Personal projects'}</h2>
        <div className="work-intro-copy"><p>{lang === 'ru' ? 'Самостоятельные проекты с помощью ИИ-агентов. TaskFocus — дипломный проект; это не клиентские заказы.' : 'Personal projects built with AI agents. TaskFocus is my diploma project; these are not client commissions.'}</p></div>
      </div>
      <div className="project-list">
        {projects.map(project => {
          const shot = project.cardScreenshot;
          return (
            <article key={project.slug} aria-labelledby={'project-' + project.slug} data-morph-scope={'project-' + project.slug}>
              <div className="project-image-frame" data-reveal="media">
                <img src={import.meta.env.BASE_URL + shot.src} alt={shot.alt[lang]} width={shot.width}
                  height={shot.height} loading="lazy" decoding="async" data-morph="image" />
              </div>
              <div className="project-copy" data-reveal="">
                <p className="project-category">{project.category[lang]}</p>
                <h3 data-morph="title" id={'project-' + project.slug}>{project.name}</h3>
                <p>{project.presentation === 'additional' ? project.subtitle[lang] + '. ' + project.cardFocus[lang] : project.description[lang]}</p>
                <ProjectActions project={project} />
              </div>
            </article>
          );
        })}
      </div>
      <details className="hire-disclosure hire-demos"><summary><span><strong>{lang === 'ru' ? 'Попробовать интерактивные демо' : 'Try the interactive demos'}</strong><small>{lang === 'ru' ? 'Три модели с тестовыми данными' : 'Three models with sample data'}</small></span><ChevronDown size={20} aria-hidden="true" /></summary><ProjectDemoShowcase /></details>
    </section>
  );
}

export function Contact() {
  const { t, lang } = useApp();
  return (
    <section id="contact" className="site-shell split" aria-labelledby="contact-title">
      <h2 id="contact-title" className="section-title">{t.contact.title}</h2>
      <div data-reveal="">
        <p>{t.contact.subtitle}</p><p className="contact-format">{t.contact.workFormat}</p>
        <a className="button-primary hire-contact-telegram" href="https://t.me/legionanstek" target="_blank" rel="noopener noreferrer"><Send size={17} aria-hidden="true" />{lang === 'ru' ? 'Написать в Telegram' : 'Message on Telegram'}</a>
        <div className="contact-email-group">
          <a href={'mailto:' + EMAIL} className="email-address">{EMAIL}</a>
          <button type="button" className="contact-copy-button" onClick={() => void copyEmail(t)}
            aria-label={t.contact.copyEmail} title={t.contact.copyEmail}>
            <Copy size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="profile-links">
          <a href="https://github.com/Simifar" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
          <a href="https://www.linkedin.com/in/egor-matafonov-764620300/" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
          <a href={import.meta.env.BASE_URL + 'resume/egor-matafonov-' + lang + '.pdf'} download>{t.contact.resumeBtn} <ArrowDown size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { t, lang } = useApp();
  return (
    <footer className="site-shell site-footer">
      <p>{t.footer.copyright.replace('{year}', String(new Date().getFullYear()))}</p>
      <Link to="/">{lang === 'ru' ? 'Наверх' : 'Back to top'} <ArrowUp size={16} aria-hidden="true" /></Link>
    </footer>
  );
}
