import type { Metadata } from 'next';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/fraunces';
import '@fontsource-variable/caveat';
import '@fontsource/allura/400.css';
import './globals.css';
import './responsive.css';
import './album.css';
import './print.css';

export const metadata: Metadata = {
  title: 'Suna Çelik | Dış Ticaret Danışmanı ve Kimya Mühendisi',
  description:
    'İzmir’de ithalat, ihracat ve dış ticaret danışmanlığı. Suna Çelik ile ham madde tedariki, pazar araştırması, teşvikler ve YYS projeleri üzerine görüşün.',
  authors: [{ name: 'Suna Çelik' }],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
