import { useRef, useState } from 'react';
import { ChevronDown, Cpu, CircuitBoard, Fan, PlugZap, X } from 'lucide-react';
import { useApp } from '../lib/context';

// Positions are coordinates of the visible original illustration, not invented hardware specs.
const parts = [
  { id: 'cooling', x: 33, y: 36, icon: Fan,
    title: { en: 'Cooling', ru: 'Охлаждение' },
    text: { en: 'Serviced cooling fans on classroom computers to keep them running reliably.', ru: 'Обслуживал вентиляторы системы охлаждения компьютеров в учебных аудиториях.' } },
  { id: 'components', x: 46, y: 43, icon: CircuitBoard,
    title: { en: 'PC components', ru: 'Комплектующие' },
    text: { en: 'Hands-on PC assembly and maintenance, including checking components and inventorying classroom equipment.', ru: 'Сборка, обслуживание и проверка комплектующих, инвентаризация компьютерной техники.' } },
  { id: 'power', x: 35, y: 67, icon: PlugZap,
    title: { en: 'Power supply', ru: 'Блок питания' },
    text: { en: 'Repaired power supplies as part of hands-on classroom hardware maintenance.', ru: 'Ремонтировал блоки питания в рамках обслуживания техники учебного центра.' } },
  { id: 'case', x: 68, y: 51, icon: Cpu,
    title: { en: 'Complete builds', ru: 'Сборка ПК' },
    text: { en: 'Assembled and reassembled more than 50 PCs; experience is based on actual classroom equipment.', ru: 'Собрал и пересобрал более 50 ПК на реальном оборудовании учебных аудиторий.' } },
] as const;

type PartId = typeof parts[number]['id'];

export default function PcExplorer() {
  const { lang } = useApp();
  const ru = lang === 'ru';
  const [active, setActive] = useState<PartId | null>(null);
  const [open, setOpen] = useState(false);
  const part = parts.find(p => p.id === active);
  const region = useRef<HTMLDivElement>(null);
  return (
    <div ref={region} tabIndex={-1} className="hero-visual pc-explorer" data-open={open ? 'true' : 'false'} role="region" aria-label={ru ? 'Интерактивная схема ПК' : 'Interactive PC explorer'}>
      <button className="pc-explorer__mobile-toggle" type="button" aria-expanded={open} aria-controls="pc-explorer-content" onClick={() => setOpen(v => !v)}>
        <Cpu size={18} aria-hidden="true" /> {ru ? 'Изучить ПК и мой опыт' : 'Explore my hardware experience'} <ChevronDown size={16} aria-hidden="true" />
      </button>
      <div id="pc-explorer-content" className="pc-explorer__content">
        <div className="pc-explorer__header"><span>{ru ? 'Практический опыт' : 'Hands-on experience'}</span><span>{ru ? 'Выбери компонент' : 'Explore a component'}</span></div>
        <div className="hero-visual__image">
          <div className="pc-explorer__stage">
            <img className="pc-diagram" src={import.meta.env.BASE_URL + 'pc.svg'} width="450" height="390" alt="" />
            {parts.map(({ id, x, y, title, icon: Icon }) => (
              <button key={id} type="button" className="pc-explorer__point" style={{left:`${x}%`,top:`${y}%`}} aria-label={title[lang]} aria-pressed={active === id} aria-controls="pc-explorer-detail" onPointerMove={event => { if (event.pointerType === 'mouse') setActive(id); }} onFocus={() => setActive(id)} onClick={() => setActive(id)}>
                <span className="pc-explorer__dot"><Icon size={15} strokeWidth={2} aria-hidden="true" /></span>
              </button>
            ))}
          </div>
        </div>
        <div id="pc-explorer-detail" className="pc-explorer__detail" aria-live="polite" aria-atomic="true">
          {part ? (
            <div className="pc-explorer__part" key={part.id}>
              <div><p className="pc-explorer__part-title">{part.title[lang]}</p><p className="pc-explorer__part-text">{part.text[lang]}</p></div>
              <button className="pc-explorer__reset" type="button" aria-label={ru ? 'Вернуться к обзору' : 'Return to overview'} onClick={() => {setActive(null); region.current?.focus();}}><X size={15} aria-hidden="true" /></button>
            </div>
          ) : (
            <div className="hero-visual__caption"><span className="hero-visual__metric">50<span>+</span></span><span className="hero-visual__label">{ru ? 'ПК собрано и пересобрано' : 'PCs assembled and rebuilt'}</span></div>
          )}
        </div>
      </div>
    </div>
  );
}
