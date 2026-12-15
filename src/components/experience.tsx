import { Printer, Plus } from 'lucide-react';
import { words, inLanguage, type Lang } from '@/lib/portfolio';

const career = [
  {
    company: 'Denmer İç ve Dış Ticaret Ltd. Şti.',
    period: words('2020 – Günümüz', '2020 – Present'),
    roles: [
      {
        title: words('Firma Ortağı ve Dış Ticaret Danışmanı', 'Partner and International Trade Consultant'),
        body: words(
          'İthalatta tedarik zincirinin kurulmasından malzemenin teslimine, ihracatta ise üretim sonrası satış ve sevkiyata kadar firmalara eşlik ediyorum.',
          'I support companies from setting up import supply chains to taking delivery of materials. On the export side, I work with their teams on sales and shipping after production.',
        ),
      },
    ],
  },
  {
    company: 'BMC',
    period: words('1996 – 2019', '1996 – 2019'),
    roles: [
      {
        title: words('Dış Ticaret Müdürü', 'Foreign Trade Manager'),
        dates: words('Eylül 2015 – Nisan 2019', 'September 2015 – April 2019'),
        body: words(
          'BMC Otomotiv’de satın alma, malzeme lojistiği, ithalat ve ihracat ekiplerini yönettim. Kritik malzeme takibi, ödeme planlaması ve finansal raporlamadan sorumluydum. 2019’da emekli oldum.',
          'At BMC Otomotiv, I managed purchasing, material logistics, imports and exports. I oversaw critical supplies, payment schedules and financial reporting before retiring from BMC in 2019.',
        ),
      },
      {
        title: words('Dış Ticaret Müdür Yardımcısı', 'Deputy Foreign Trade Manager'),
        dates: words('Nisan 2007 – Eylül 2015', 'April 2007 – September 2015'),
        body: words(
          'Satın alma ve malzeme lojistiğini ithalat ve ihracat operasyonlarıyla birlikte koordine ettim.',
          'I coordinated purchasing and materials logistics alongside import and export operations.',
        ),
      },
      {
        title: words(
          'İthalat, İhracat ve Gümrüklü Antrepo Takım Lideri',
          'Team Lead, Imports, Exports and Bonded Warehouse',
        ),
        dates: words('Ağustos 1997 – Nisan 2007', 'August 1997 – April 2007'),
        body: words(
          'İthalat, ihracat ve gümrüklü antrepo operasyonlarından sorumlu ekibe liderlik ettim.',
          'I led the team handling imports, exports and bonded warehouse operations.',
        ),
      },
      {
        title: words('İhracat Sorumlusu', 'Export Specialist'),
        dates: words('Temmuz 1996 – Ağustos 1997', 'July 1996 – August 1997'),
        body: words(
          'BMC Sanayi ve Ticaret A.Ş.’de ihracat operasyonlarını yürüttüm.',
          'I handled export operations at BMC Sanayi ve Ticaret A.Ş.',
        ),
      },
    ],
  },
  {
    company: 'Ermad Madencilik',
    period: words('1993 – 1996', '1993 – 1996'),
    roles: [
      {
        title: words('Satış ve İhracat Müdürü', 'Sales and Export Manager'),
        dates: words('Ekim 1993 – Temmuz 1996', 'October 1993 – July 1996'),
        body: words(
          'İhracat satış bölümünü organize ettim. Cam ve seramik sanayisinde kullanılan feldspatın kalite yönetimiyle satış ve pazarlama çalışmalarını birlikte yürüttüm.',
          'I organised the export sales department and combined sales and marketing with quality management for feldspar used in glass and ceramics.',
        ),
      },
    ],
  },
];

export function Experience({ lang }: { lang: Lang }) {
  const t = inLanguage(lang);
  return (
    <div>
      <p className="kicker">{t('Mesleki yolculuğum', 'My career')}</p>
      <h2 id="experience-title">{t('Mühendislikten dış ticarete', 'From engineering to trade')}</h2>
      <p className="career-intro">
        {t(
          'İşe bir ham maddenin kalitesini inceleyerek başladım. Yıllar içinde o malzemenin nereden geldiği, kime ulaştığı ve aradaki her adım işimin parçası oldu. Bugün bu deneyimi firmaların kendi dış ticaret ekiplerini güçlendirmek için kullanıyorum.',
          'I started my career assessing the quality of a raw material. Over time my work grew to include where it came from, who bought it and every step in between. Today I help businesses build that knowledge into their own teams.',
        )}
      </p>
      <div className="timeline">
        {career.map((job, i) => (
          <details key={job.company} open={i === 0}>
            <summary>
              <span>{job.period[lang]}</span>
              <h3>{job.company}</h3>
              <Plus size={19} aria-hidden="true" />
            </summary>
            {job.roles.map((role) => (
              <div className="job" key={role.title.en}>
                <h4>{role.title[lang]}</h4>
                {'dates' in role && <span>{role.dates[lang]}</span>}
                <p>{role.body[lang]}</p>
              </div>
            ))}
          </details>
        ))}
      </div>
      <button className="link cv-link" type="button" onClick={() => window.print()}>
        <Printer size={17} /> {t('Özgeçmişi yazdır veya PDF kaydet', 'Print CV or save as PDF')}
      </button>
    </div>
  );
}
