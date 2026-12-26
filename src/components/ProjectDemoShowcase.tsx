import { useState } from 'react';
import { useApp } from '../lib/context';
import { projects } from '../content/projects';
import ProductDemo from './ProductDemo';

export default function ProjectDemoShowcase() {
  const { lang, theme } = useApp();
  const ru = lang === 'ru';
  const [selected, setSelected] = useState(projects[0].slug);
  const project = projects.find(p => p.slug === selected) ?? projects[0];
  return (
    <section id="project-demos" className="project-demos" aria-labelledby="project-demos-title">
      <div className="project-demos__intro"><div><p>{ru ? 'Вживую' : 'Hands-on'}</p><h2 className="section-title" id="project-demos-title">{ru ? 'Попробовать проекты' : 'Try the projects'}</h2></div><p>{ru ? 'Переключай экраны, устройство, тему и тестируй ключевые сценарии прямо здесь. Это отдельные модели интерфейса с примерами, а не реальные аккаунты.' : 'Switch screens, device and theme, and try key interactions right here. These are isolated interface models with sample data, not real accounts.'}</p></div>
      <div className="project-demos__tabs" role="group" aria-label={ru ? 'Выбор проекта для демо' : 'Choose a project demo'}>{projects.map(p => <button key={p.slug} type="button" className="project-demos__tab" aria-pressed={selected === p.slug} onClick={() => setSelected(p.slug)}>{p.name}</button>)}</div>
      <ProductDemo key={project.slug} slug={project.slug} lang={lang} theme={theme} live={project.live} />
    </section>
  );
}
