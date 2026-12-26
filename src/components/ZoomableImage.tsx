import { useEffect, useRef, useState, type ImgHTMLAttributes, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import { ExternalLink, Maximize2, X } from 'lucide-react';
import { useApp } from '../lib/context';

type Props = { href: string; className: string; label: string; image: ImgHTMLAttributes<HTMLImageElement> & { 'data-morph'?: string }; };

// The anchor remains usable without JS and for modified clicks; ordinary clicks open a native modal.
export default function ZoomableImage({ href, className, label, image }: Props) {
  const { lang } = useApp();
  const ru = lang === 'ru';
  const [open, setOpen] = useState(false);
  const link = useRef<HTMLAnchorElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!open || !dialog.current) return;
    dialog.current.showModal();
    const node = dialog.current;
    return () => { if (node.open) node.close(); };
  }, [open]);
  const close = () => { setOpen(false); requestAnimationFrame(() => link.current?.focus()); };
  const show = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) return;
    event.preventDefault(); setOpen(true);
  };
  return <>
    <a ref={link} href={href} target="_blank" rel="noopener noreferrer" className={`${className} zoomable-image`} aria-label={label} aria-haspopup="dialog" onClick={show}>
      <img {...image} />
      <span className="zoomable-image__badge" aria-hidden="true"><Maximize2 size={17} /></span>
    </a>
    {open && createPortal(<dialog className="case-lightbox" ref={dialog} aria-label={label} onClose={close} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="case-lightbox__inner">
        <div className="case-lightbox__toolbar"><p>{image.alt}</p><div className="case-lightbox__actions"><a href={href} target="_blank" rel="noopener noreferrer" aria-label={ru ? 'Открыть оригинал в новой вкладке' : 'Open original in a new tab'}><ExternalLink size={20} aria-hidden="true" /></a><button type="button" autoFocus aria-label={ru ? 'Закрыть изображение' : 'Close image'} onClick={() => dialog.current?.close()}><X size={22} aria-hidden="true" /></button></div></div>
        <img src={href} alt={image.alt} width={image.width} height={image.height} className="case-lightbox__image" />
      </div>
    </dialog>,document.body)}
  </>;
}
