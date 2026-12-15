import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import Image from 'next/image';
import { asset, inLanguage, type Lang } from '@/lib/portfolio';

export function Hero({ lang }: { lang: Lang }) {
  const t = inLanguage(lang);
  return (
    <section id="biography" aria-labelledby="name" className="hero">
      <div className="wrap opening">
        <div className="welcome">
          <p className="hello">
            <a
              className="portrait-link"
              href="#album"
              aria-label={t('Fotoğraf albümüne git', 'Go to photo album')}
            >
              <Image
                src={(process.env.NEXT_PUBLIC_BASE_PATH || '') + '/images/previews/portfolio-01.webp'}
                alt="Suna Çelik"
                width={96}
                height={96}
                priority
              />
            </a>
            {t('Merhaba, ben', 'Hello, I’m')}
            <svg viewBox="0 0 45 40" aria-hidden="true">
              <path d="M4 21 10 4M15 26 33 12M18 35 40 32" />
            </svg>
          </p>
          <h1 id="name">Suna Çelik</h1>
          <p className="role">
            {t('Dış Ticaret Danışmanı', 'International Trade Consultant')} <i />{' '}
            {t('Kimya Mühendisi', 'Chemical Engineer')}
          </p>
          <p className="intro">
            {t(
              '25 yılı aşkın dış ticaret deneyimimle, ilk tedarikçi görüşmesinden son sevkiyata kadar ekibinizin yanında oluyorum.',
              'I bring over 25 years in international trade to your team, from the first supplier conversation to the final shipment.',
            )}
          </p>
          <div className="actions">
            <a href="#contact" className="button">
              {t('Birlikte çalışalım', 'Let’s work together')} <ArrowUpRight size={19} />
            </a>
            <a href="#skills" className="link">
              {t('Uzmanlıklarım', 'My expertise')} <ArrowDown size={17} />
            </a>
          </div>
        </div>
        <figure className="coast">
          <Image
            src={asset('izmir')}
            width={1536}
            height={1024}
            priority
            alt={t(
              'İzmir Saat Kulesi, liman ve körfezden geçen bir yük gemisinin suluboya çizimi',
              'A watercolour of İzmir’s clock tower, harbour and a cargo ship in the bay',
            )}
          />
          <figcaption>
            <MapPin size={18} /> İzmir, Türkiye
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
