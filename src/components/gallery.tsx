import Image from 'next/image';
import { useState } from 'react';
import { ArrowLeft, ArrowRight, PawPrint } from 'lucide-react';
import { asset, inLanguage, words, type SectionProps } from '@/lib/portfolio';

const notes = [
  {
    title: words('İlk görüşmede ne soralım?', 'What should we ask first?'),
    body: words(
      'Yeni bir müşteriyle konuşurken önce ürününüzü nerede ve nasıl kullanacağını sorun. Bazen tek bir ayrıntı, numunenin ölçüsünden ambalajın şekline kadar bütün teklifi değiştirir.',
      'When you meet a new customer, ask where and how they will use your product. A single detail can change the entire offer, from the size of a sample to the way it’s packed.',
    ),
    topic: 'exports',
  },
  {
    title: words('İki teklifi nasıl karşılaştıralım?', 'How do we compare two offers?'),
    body: words(
      'İki tedarikçinin fiyatını yan yana koymadan önce aynı miktarı ve aynı teslim noktasını konuştuğunuzdan emin olun. Birinin fiyatına dâhil olan nakliye, diğerinde size kalabilir.',
      'Before comparing supplier prices, check that both quotes use the same quantity and delivery point. Freight may be included in one price and left to you in the other.',
    ),
    topic: 'imports',
  },
  {
    title: words('Sevkiyattan önce son bir telefon', 'One call before shipping'),
    body: words(
      'Araç yola çıkmadan alıcıya bir telefon açın. Teslim saatini, boşaltma yerini ve malı kimin karşılayacağını birlikte teyit edin. Karşılıklı güven bazen bu küçük özenle başlar.',
      'Call the buyer before the truck sets off. Confirm the delivery time, the unloading point and who will be there. Small gestures of care can be the start of a lasting relationship.',
    ),
    topic: 'exports',
  },
  {
    title: words('Ekip masaya ne getirsin?', 'What should the team bring?'),
    body: words(
      'Bir teşvik projesinin ilk toplantısına satın alma, üretim ve dış ticaret ekiplerini birlikte davet edin. Aynı ürünün üç ayrı isimle takip edildiğini en başta fark etmek ne çok iş kolaylaştırır.',
      'Invite purchasing, production and trade colleagues to the first incentive project meeting. It’s worth discovering early that the same item goes by three different names.',
    ),
    topic: 'projects',
  },
] as const;

export function Gallery({ lang, write }: SectionProps) {
  const t = inLanguage(lang);
  const [index, setIndex] = useState(0);
  const move = (delta: number) => setIndex((i) => (i + delta + notes.length) % notes.length);
  const note = notes[index];
  return (
    <section id="gallery" className="journal section" aria-labelledby="notes-title">
      <div className="wrap notes-layout">
        <div className="courier">
          <p className="kicker">{t('İzmir’den kartpostallar', 'Postcards from İzmir')}</p>
          <h2 id="notes-title">{t('King’in postası', 'Post from King')}</h2>
          <button
            className="king"
            type="button"
            onClick={() => move(1)}
            aria-label={t(
              'Bir kart daha? King’den yeni bir kart al',
              'Another card? Get a new postcard from King',
            )}
          >
            <Image
              src={asset('king')}
              width={640}
              height={640}
              alt={t(
                'Ağzında bir zarf taşıyan golden retriever King',
                'King, a golden retriever carrying an envelope',
              )}
            />
            <span aria-hidden="true">{t('Bir kart daha?', 'Another card?')}</span>
          </button>
        </div>
        <div className="deck">
          <article className="postcard">
            <div className="postmark" aria-hidden="true">
              <svg viewBox="0 0 86 40">
                <path d="M0 6q11 -7 22 0t22 0t22 0t22 0M0 14q11 -7 22 0t22 0t22 0t22 0M0 22q11 -7 22 0t22 0t22 0t22 0M0 30q11 -7 22 0t22 0t22 0t22 0" />
              </svg>
              <span>
                <PawPrint size={29} />
              </span>
            </div>
            <div className="notes-stack" aria-live="polite" aria-atomic="true">
              {notes.map((item, i) => (
                <div key={item.title.en} className="note" aria-hidden={i !== index}>
                  <p className="note-num">
                    {t('Dış ticaret notları', 'Trade notes')} · 0{i + 1}
                  </p>
                  <h3>{item.title[lang]}</h3>
                  <p>{item.body[lang]}</p>
                </div>
              ))}
            </div>
            <span className="signature">Suna Çelik</span>
          </article>
          <div className="pager">
            <button type="button" className="link" onClick={() => write(note.topic)}>
              {t('Bu konuda yazın', 'Ask about this')}
            </button>
            <button
              type="button"
              className="round"
              aria-label={t('Önceki kart', 'Previous card')}
              onClick={() => move(-1)}
            >
              <ArrowLeft size={19} />
            </button>
            <span>
              {index + 1} / {notes.length}
            </span>
            <button
              type="button"
              className="round"
              aria-label={t('Sonraki kart', 'Next card')}
              onClick={() => move(1)}
            >
              <ArrowRight size={19} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
