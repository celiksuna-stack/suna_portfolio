import { ArrowUp } from 'lucide-react';
import { inLanguage, type Lang } from '@/lib/portfolio';
import { Signature } from './header';

export function Footer({ lang }: { lang: Lang }) {
  const t = inLanguage(lang);
  return (
    <footer className="wrap end">
      <Signature />
      <p>© {new Date().getFullYear()} Suna Çelik · İzmir, Türkiye</p>
      <a className="link" href="#biography">
        {t('Başa dön', 'Back to top')} <ArrowUp size={17} />
      </a>
    </footer>
  );
}
