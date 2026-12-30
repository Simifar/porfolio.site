import { ArrowDown, ArrowUpRight, Send } from 'lucide-react';
import { useApp } from '../lib/context';
import { employerHero, employerMetrics } from '../content/employer';

export default function Hero() {
  const { t, lang } = useApp();
  const { hero } = t;
  const ru = lang === 'ru';
  return (
    <section id="hero" className="hero hire-hero site-shell" aria-labelledby="hero-title">
      <div className="hero-identity">
        <p className="availability">{ru ? 'Открыт к удалённой работе' : 'Open to remote work'}<span aria-hidden="true">/</span>{ru ? 'Екатеринбург' : 'Yekaterinburg'}</p>
        <h1 id="hero-title">{t.nav.brand}</h1>
        <p className="hire-hero-label">{hero.headline}</p>
        <p className="hero-role">{employerHero.value[lang]}</p>
        <p className="hero-summary">{employerHero.summary[lang]}</p>
        <div className="hero-actions">
          <a className="button-primary" href="https://t.me/legionanstek" target="_blank" rel="noopener noreferrer"><Send size={17} aria-hidden="true" />{ru ? 'Написать в Telegram' : 'Message on Telegram'}<ArrowUpRight size={15} aria-hidden="true" /></a>
          <a className="email-link hire-resume-link" href={import.meta.env.BASE_URL + 'resume/egor-matafonov-' + lang + '.pdf'} download>{hero.resume}<ArrowDown size={18} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="hire-proof" aria-label={ru ? 'Опыт в цифрах' : 'Experience in numbers'}>
        <p className="hire-proof-label">{ru ? 'Опыт в цифрах' : 'Experience in numbers'}</p>
        <dl className="hire-metrics">
          {employerMetrics.map(metric => <div key={metric.value}><dt>{metric.value}</dt><dd>{metric.label[lang]}</dd></div>)}
        </dl>
        <p className="hire-proof-foot">{ru ? 'Техническая практика · Продукт · B2B' : 'Technical practice · Product · B2B'}</p>
      </div>
    </section>
  );
}
