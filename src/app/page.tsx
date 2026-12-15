'use client';

import { useEffect, useRef, useState } from 'react';
import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { Album } from '@/components/album';
import { Skills } from '@/components/skills';
import { Experience } from '@/components/experience';
import { Education } from '@/components/education';
import { Gallery } from '@/components/gallery';
import { References } from '@/components/references';
import { Contact, Letter } from '@/components/contact';
import { Footer } from '@/components/footer';
import type { Lang, Topic } from '@/lib/portfolio';

export default function Home() {
  const [lang, setLang] = useState<Lang>('tr');
  const [topic, setTopic] = useState<Topic>('general');
  const letter = useRef<HTMLDialogElement>(null);
  const initialAnchor = useRef(true);

  function write(next: Topic) {
    setTopic(next);
    letter.current?.showModal();
  }

  // Expand the career history for printing, then return to the visitor's view.
  useEffect(() => {
    let expanded: HTMLDetailsElement[] = [];
    function prepare() {
      for (const row of document.querySelectorAll<HTMLDetailsElement>(
        '.timeline details:not([open]),.training:not([open])',
      )) {
        row.open = true;
        expanded.push(row);
      }
    }
    function restore() {
      for (const row of expanded) row.open = false;
      expanded = [];
    }
    window.addEventListener('beforeprint', prepare);
    window.addEventListener('afterprint', restore);
    return () => {
      window.removeEventListener('beforeprint', prepare);
      window.removeEventListener('afterprint', restore);
    };
  }, []);

  function changeLanguage(next: Lang) {
    setLang(next);
    const url = new URL(window.location.href);
    if (next === 'en') url.searchParams.set('lang', 'en');
    else url.searchParams.delete('lang');
    if (url.protocol !== 'file:') window.history.replaceState(window.history.state, '', url.href);
  }

  // The pre-rendered document is Turkish. Align a deep link once the
  // requested translation and local fonts have settled on first visit.
  useEffect(() => {
    if (!initialAnchor.current) return;
    if (lang === 'tr' && new URLSearchParams(window.location.search).get('lang') === 'en') {
      setLang('en');
      return;
    }
    const id = window.location.hash.slice(1);
    let cancelled = false;
    const frame = requestAnimationFrame(async () => {
      await document.fonts.ready;
      if (cancelled) return;
      initialAnchor.current = false;
      if (id && window.location.hash.slice(1) === id) {
        document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
      }
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [lang]);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'tr'
        ? 'Suna Çelik | Dış Ticaret Danışmanı ve Kimya Mühendisi'
        : 'Suna Çelik | International Trade Consultant and Chemical Engineer';
  }, [lang]);

  return (
    <>
      <a href="#main" className="skip">
        {lang === 'tr' ? 'İçeriğe geç' : 'Skip to content'}
      </a>
      <Header lang={lang} change={changeLanguage} />
      <main id="main">
        <Hero lang={lang} />
        <Skills lang={lang} write={write} />
        <section className="career" id="experience" aria-labelledby="experience-title">
          <div className="wrap career-layout">
            <Experience lang={lang} />
            <aside>
              <Education lang={lang} />
              <References lang={lang} write={write} />
            </aside>
          </div>
        </section>
        <Album lang={lang} />
        <Gallery lang={lang} write={write} />
        <Contact lang={lang} write={write} />
      </main>
      <Footer lang={lang} />
      <Letter dialog={letter} lang={lang} topic={topic} setTopic={setTopic} />
    </>
  );
}
