import { ArrowDown, ArrowUp, ArrowUpRight, Copy, ExternalLink } from 'lucide-react';
import { Link } from 'react-router';
import { projects } from '../content/projects';
import { experience } from '../content/experience';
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
  return (
    <section id="experience" className="site-shell split" aria-labelledby="experience-title">
      <h2 id="experience-title" className="section-title">{t.experience.title}</h2>
      <div>
        {experience.map(entry => (
          <article key={entry.company} className="record" data-reveal="">
            <h3>{entry.company}</h3>
            <p className="record-meta">{entry.period[lang]}{entry.compact && <> · {entry.role[lang]}</>}</p>
            {entry.practice ? (
              <p>{entry.practice.detail[lang]} {lang === 'ru'
                ? 'В учебном центре также работал с базами 1С и Windows Server.'
                : 'I also worked with 1C databases and Windows Server at the training center.'}</p>
            ) : (
              <p>{entry.outcomes[0][lang]}</p>
            )}
          </article>
        ))}
        <article className="record education" data-reveal="">
          <p className="record-meta">{t.experience.educationLabel}</p>
          <h3>{t.experience.education}</h3>
        </article>
      </div>
    </section>
  );
}

export function Skills() {
  const { t, lang } = useApp();
  return (
    <section id="inventory" className="site-shell split" aria-labelledby="skills-title">
      <h2 className="section-title" id="skills-title">{t.nav.about}</h2>
      <dl>
        {skillGroups.map(group => (
          <div className="record skill-row" key={group.label.en} data-reveal="">
            <dt>{group.label[lang]}</dt>
            <dd>{group.items.map(skill => skill[lang]).join(' · ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function SelectedWork() {
  const { t, lang } = useApp();
  return (
    <section id="work" className="site-shell projects" aria-labelledby="work-title">
      <div className="split">
        <h2 id="work-title" className="section-title">{t.nav.work}</h2>
        <div className="work-intro-copy"><p>{t.work.subtitle}</p><Link className="work-demo-jump" to="/?section=project-demos">{lang === 'ru' ? 'Попробовать интерактивные демо' : 'Try the interactive demos'} <ArrowDown size={16} aria-hidden="true" /></Link></div>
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
      <ProjectDemoShowcase />
    </section>
  );
}

export function Contact() {
  const { t, lang } = useApp();
  return (
    <section id="contact" className="site-shell split" aria-labelledby="contact-title">
      <h2 id="contact-title" className="section-title">{t.contact.title}</h2>
      <div data-reveal="">
        <p>{t.contact.workFormat}</p>
        <div className="contact-email-group">
          <a href={'mailto:' + EMAIL} className="email-address">{EMAIL}</a>
          <button type="button" className="contact-copy-button" onClick={() => void copyEmail(t)}
            aria-label={t.contact.copyEmail} title={t.contact.copyEmail}>
            <Copy size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="profile-links">
          <a href="https://t.me/legionanstek" target="_blank" rel="noopener noreferrer">Telegram <ArrowUpRight size={15} aria-hidden="true" /></a>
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
