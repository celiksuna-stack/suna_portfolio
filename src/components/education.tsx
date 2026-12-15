import { Plus } from 'lucide-react';
import { inLanguage, type Lang } from '@/lib/portfolio';

export function Education({ lang }: { lang: Lang }) {
  const t = inLanguage(lang);
  return (
    <section id="education" aria-labelledby="education-title">
      <h3 id="education-title">{t('Eğitim ve yetkinlikler', 'Education and skills')}</h3>
      <div className="study">
        <h4>{t('Ege Üniversitesi', 'Ege University')}</h4>
        <p>{t('Kimya Mühendisliği (İngilizce)', 'Chemical Engineering, taught in English')} · 1989–1993</p>
        <p>{t('İngilizce hazırlık', 'English preparatory programme')} · 1988</p>
      </div>
      <div className="study">
        <h4>{t('A Sınıfı İş Güvenliği Uzmanı', 'Class A Occupational Safety Specialist')}</h4>
        <p>2014</p>
      </div>
      <div className="study">
        <h4>{t('Yabancı diller', 'Languages')}</h4>
        <p>
          {t(
            'İleri düzey İngilizce, başlangıç düzeyinde İtalyanca',
            'Advanced English and beginner Italian',
          )}
        </p>
      </div>
      <details className="training">
        <summary>
          {t('SAP ve mesleki eğitimler', 'SAP and professional training')}{' '}
          <Plus size={18} aria-hidden="true" />
        </summary>
        <p>
          {t(
            'SAP kurulumunda malzeme yönetimi ve üretim planlama projelerinde görev aldım.',
            'I worked on materials management and production planning projects during SAP implementation.',
          )}
        </p>
        <ul>
          <li>{t('ISO 14000 çevre yönetim sistemi', 'ISO 14000 environmental management')}</li>
          <li>{t('Temel belge paylaşımı ve güvenlik', 'Document sharing and security')}</li>
          <li>{t('Outlook eğitimi', 'Outlook training')}</li>
          <li>{t('İnsan kaynaklarında Y kuşağı', 'Generation Y in human resources')}</li>
          <li>{t('Yeni Türk Ticaret Kanunu', 'The new Turkish Commercial Code')}</li>
        </ul>
      </details>
    </section>
  );
}
