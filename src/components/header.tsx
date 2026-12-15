import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { inLanguage, navigation, type Lang } from '@/lib/portfolio';

export function Signature() {
  return (
    <span className="signature" lang="tr">
      Suna Çelik
    </span>
  );
}

export function Header({ lang, change }: { lang: Lang; change: (lang: Lang) => void }) {
  const t = inLanguage(lang);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('biography');
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = [...navigation.map(({ id }) => id), 'contact'].map((id) =>
      document.getElementById(id)!,
    );
    const update = () => {
      const above = sections.filter((s) => s.getBoundingClientRect().top <= window.innerHeight * 0.32);
      setActive(above.at(-1)?.id || 'biography');
    };
    const close = () => setOpen(false);
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', close);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', close);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const outside = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [open]);

  return (
    <header
      className="mast"
      ref={header}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="wrap mast-row">
        <a className="brand" href="#biography" onClick={() => setOpen(false)}>
          <Signature />
        </a>
        <button
          className="menu"
          type="button"
          ref={toggle}
          aria-controls="nav"
          aria-expanded={open}
          aria-label={open ? t('Menüyü kapat', 'Close menu') : t('Menüyü aç', 'Open menu')}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" className={open ? 'expanded' : ''} aria-label={t('Ana menü', 'Main menu')}>
          {navigation.map(({ name, id }) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {name[lang]}
            </a>
          ))}
        </nav>
        <div className="languages" role="group" aria-label={t('Dil', 'Language')}>
          {(['tr', 'en'] as const).map((l) => (
            <button
              type="button"
              key={l}
              lang={l}
              aria-label={l === 'tr' ? 'TR Türkçe' : 'EN English'}
              aria-pressed={l === lang}
              onClick={() => change(l)}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
        <a className="button mast-contact" href="#contact" onClick={() => setOpen(false)}>
          {t('İletişim', 'Contact')} <ArrowUpRight size={17} />
        </a>
      </div>
    </header>
  );
}
