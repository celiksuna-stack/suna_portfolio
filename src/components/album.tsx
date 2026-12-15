'use client';
import Image from 'next/image';
import { useState, useRef } from 'react';
import { ArrowLeft, ArrowRight, X, Images } from 'lucide-react';
import { inLanguage, words, type Lang } from '@/lib/portfolio';

const photos = [
  words('Suna Çelik', 'Suna Çelik'),
  words('Çalışma masamda', 'At my desk'),
  words('Çiçeklerle dolu bir gün', 'A day filled with flowers'),
  words('Dış ticarette teslim şekilleri', 'Trade delivery terms'),
  words('Sunumdan bir kare', 'During the presentation'),
  words('Ofiste ekip arkadaşlarımla', 'With colleagues at the office'),
  words('BMC’de bir hatıra', 'A moment at BMC'),
  words('Ekipçe bir arada', 'Together with the team'),
  words('Aynı sofrada', 'Around the same table'),
  words('BMC etkinliğinde', 'At a BMC event'),
  words('Başarı Ödülleri 2017', 'Achievement Awards 2017'),
  words('Ödül töreninden bir kare', 'At the awards ceremony'),
  words('Toplantı odasında', 'In the meeting room'),
  words('Birlikte çalıştığım insanlar', 'People I’ve worked with'),
  words('Toplantıdan bir hatıra', 'A meeting to remember'),
  words('Arkadaşlarla bir akşam', 'An evening with friends'),
].map((caption, index) => {
  const root = (process.env.NEXT_PUBLIC_BASE_PATH || '') + '/images/';
  const name = 'portfolio-' + String(index + 1).padStart(2, '0');
  return {
    caption,
    preview: root + 'previews/' + name + '.webp',
    original: root + (index ? 'gallery/' : 'hero/') + name + '.jpg',
  };
});
const order = [1, 3, 8, 12, 0, 2, 4, 5, 6, 7, 9, 10, 11, 13, 14, 15].map((i) => photos[i]);
export function Album({ lang }: { lang: Lang }) {
  const t = inLanguage(lang);
  const [all, setAll] = useState(false);
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<number | null>(null);
  const photo = order[index];
  const step = (delta: number) => setIndex((i) => (i + delta + order.length) % order.length);
  return (
    <section className="album wrap" id="album" aria-labelledby="album-title">
      <p className="kicker">{t('Fotoğraf albümüm', 'My photo album')}</p>
      <h2 id="album-title">{t('İş hayatımdan kareler', 'Moments from my career')}</h2>
      <div id="album-grid">
        {order.slice(0, all ? order.length : 4).map((p, i) => (
          <button
            key={p.preview}
            aria-haspopup="dialog"
            onClick={() => {
              setIndex(i);
              dialog.current?.showModal();
            }}
          >
            <Image src={p.preview} width={640} height={480} alt="" />
            {p.caption[lang]}
          </button>
        ))}
      </div>
      <button
        className="link"
        aria-controls="album-grid"
        aria-expanded={all}
        onClick={() => {
          if (all) document.getElementById('album')?.scrollIntoView();
          setAll(!all);
        }}
      >
        <Images size={19} />
        {all ? t('Albümü daralt', 'Show fewer') : t('16 fotoğrafı da göster', 'Show all 16 photos')}
      </button>
      <dialog
        ref={dialog}
        className="viewer"
        aria-labelledby="photo-caption"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1);
          if (e.key === 'ArrowLeft') step(-1);
        }}
      >
        <button className="dismiss" aria-label={t('Kapat', 'Close')} onClick={() => dialog.current?.close()}>
          <X />
        </button>
        <div
          className="photo-stage"
          onTouchStart={(e) => {
            start.current = e.touches.length === 1 ? e.touches[0].clientX : null;
          }}
          onTouchEnd={(e) => {
            if (start.current === null) return;
            const dx = e.changedTouches[0].clientX - start.current;
            if (Math.abs(dx) > 56) step(dx < 0 ? 1 : -1);
            start.current = null;
          }}
        >
          <Image
            key={photo.original}
            fill
            src={photo.original}
            alt={photo.caption[lang]}
            style={{ objectFit: 'contain' }}
          />
        </div>
        <div className="photo-controls">
          <button aria-label={t('Önceki fotoğraf', 'Previous photo')} onClick={() => step(-1)}>
            <ArrowLeft />
          </button>
          <span id="photo-caption" aria-live="polite">
            {photo.caption[lang]}{' '}
            <small>
              {index + 1} / {order.length}
            </small>
          </span>
          <button aria-label={t('Sonraki fotoğraf', 'Next photo')} onClick={() => step(1)}>
            <ArrowRight />
          </button>
        </div>
      </dialog>
    </section>
  );
}
