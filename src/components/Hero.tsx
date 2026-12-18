import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useApp } from '../lib/context';
import { EMAIL } from './Toast';

export default function Hero() {
  const { t, lang } = useApp();
  const { hero } = t;
  return (
    <section id="hero" className="hero site-shell" aria-labelledby="hero-title">
      <div className="hero-identity">
        <p className="availability">{hero.available}<span aria-hidden="true">/</span>{hero.location}</p>
        <h1 id="hero-title">{t.nav.brand}</h1>
        <p className="hero-role">{hero.headline}</p>
        <p className="hero-summary">{hero.intro}<strong>{hero.proof}</strong>{hero.supporting}</p>
        <div className="hero-actions">
          <a className="button-primary" href={import.meta.env.BASE_URL + 'resume/egor-matafonov-' + lang + '.pdf'} download>
            {hero.resume}<ArrowDown size={18} aria-hidden="true" />
          </a>
          <a className="email-link" href={'mailto:' + EMAIL}>
            {hero.contactLink}<ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
      <img className="pc-diagram" src={import.meta.env.BASE_URL + 'pc.svg'} width="450" height="390" alt="" />
    </section>
  );
}
