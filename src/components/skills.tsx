import { ArrowUpRight, Plus } from 'lucide-react';
import { asset, inLanguage, words, type SectionProps } from '@/lib/portfolio';

const services = [
  {
    id: 'imports',
    title: words('İthalat ve tedarik', 'Imports and sourcing'),
    summary: words(
      'Ham madde seçiminden teslimata kadar maliyetleri ve tedarik sürecini birlikte planlayalım.',
      'Plan sourcing and costs together, from choosing raw materials to taking delivery.',
    ),
    scope: [
      words(
        'Yerli ve ithal malzemelerin toplam maliyetini karşılaştırma',
        'Compare total costs for local and imported materials',
      ),
      words(
        'Tedarikçi, termin ve kritik malzeme takibi',
        'Track suppliers, delivery dates and critical materials',
      ),
      words(
        'Nakliye, ithalat ve antrepo süreçlerini koordine etme',
        'Coordinate freight, imports and bonded warehousing',
      ),
    ],
  },
  {
    id: 'exports',
    title: words('İhracat ve yeni pazarlar', 'Exports and new markets'),
    summary: words(
      'Ürününüz için doğru pazarı araştıralım, müşteri talebini ilk siparişe ve sevkiyata taşıyalım.',
      'Research the right markets for your product and take buyer enquiries through to first orders and shipment.',
    ),
    scope: [
      words(
        'Hedef pazar ve potansiyel müşteri araştırması',
        'Research target markets and prospective buyers',
      ),
      words(
        'Yurt dışı taleplerini ve satış koşullarını değerlendirme',
        'Review international enquiries and sales terms',
      ),
      words(
        'Üretim, satış ve ihracat ekipleri arasında sevkiyat planı oluşturma',
        'Plan shipments with production, sales and export teams',
      ),
    ],
  },
  {
    id: 'projects',
    title: words('Teşvikler ve YYS', 'Incentives and AEO'),
    summary: words(
      'Dış ticaret teşvikleri ve Yetkilendirilmiş Yükümlü Statüsü (YYS) için ekibinizle çalışalım.',
      'Work with your team on trade incentives and Authorised Economic Operator (AEO) projects.',
    ),
    scope: [
      words(
        'Üretim planı ve kapasite raporuna göre D1 ve D3 başvuru hazırlığı',
        'Prepare D1 and D3 applications using production plans and capacity reports',
      ),
      words(
        'Teşviklerin kullanımını ve kapanış işlemlerini takip etme',
        'Monitor the use and closure of incentives',
      ),
      words(
        'YYS çalışmalarında fabrika genelinde proje koordinasyonu',
        'Coordinate AEO preparation across factory departments',
      ),
    ],
  },
] as const;

export function Spot({ name }: { name: 'imports' | 'exports' | 'projects' | 'coffee' }) {
  return (
    <span
      className={'spot ' + name}
      aria-hidden="true"
      style={{ backgroundImage: 'url("' + asset('trade') + '")' }}
    />
  );
}

export function Skills({ lang, write }: SectionProps) {
  const t = inLanguage(lang);
  return (
    <section id="skills" className="expertise section" aria-labelledby="expert-title">
      <div className="wrap">
        <h2 className="center-title" id="expert-title">
          {t('Uzmanlık alanlarım', 'How I can help')}
        </h2>
        <div className="services">
          {services.map((service) => (
            <article key={service.id}>
              <Spot name={service.id} />
              <h3>{service.title[lang]}</h3>
              <p>{service.summary[lang]}</p>
              <details>
                <summary
                  className="link"
                  aria-label={t('Detayları gör, ', 'View details, ') + service.title[lang]}
                >
                  {t('Detayları gör', 'View details')} <Plus size={17} aria-hidden="true" />
                </summary>
                <ul>
                  {service.scope.map((point) => (
                    <li key={point.en}>{point[lang]}</li>
                  ))}
                </ul>
                <button className="link" onClick={() => write(service.id)}>
                  {t('Bu konuyu görüşelim', 'Discuss this topic')} <ArrowUpRight size={17} />
                </button>
              </details>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
