import { ArrowUpRight, Plus } from 'lucide-react';
import { inLanguage, type SectionProps } from '@/lib/portfolio';

export function References({ lang, write }: SectionProps) {
  const t = inLanguage(lang);
  return (
    <details id="references">
      <summary>
        {t('Referanslar', 'References')} <Plus size={18} aria-hidden="true" />
      </summary>
      <dl>
        <dt>Cüneyt Targotay</dt>
        <dd>{t('Planlama ve üretim süreçleri danışmanı', 'Planning and production consultant')}</dd>
        <dt>Hüseyin Darıcı</dt>
        <dd>
          {t(
            'Genel Müdür Yardımcısı, Çukurova Makine İmalat ve Tic. A.Ş.',
            'Deputy General Manager, Çukurova Makine İmalat ve Tic. A.Ş.',
          )}
        </dd>
        <dt>Ercüment Yetki</dt>
        <dd>{t('Genel Müdür, Ashok Leyland', 'General Manager, Ashok Leyland')}</dd>
      </dl>
      <button type="button" className="link" onClick={() => write('references')}>
        {t('Referans talep edin', 'Request references')} <ArrowUpRight size={17} />
      </button>
    </details>
  );
}
