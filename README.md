# Suna Çelik · Dış Ticaret Danışmanlığı

İzmir’de dış ticaret danışmanlığı yapan Suna Çelik’in Türkçe ve İngilizce portfolyosu. Türkçe sayfa varsayılan olarak açılır. İngilizce bir bölümü doğrudan paylaşmak için adresin sonuna örneğin `?lang=en#experience` eklenebilir.

## Geliştirme

Node.js 22 ve npm ile çalıştırılabilir.

```sh
npm ci
npm run dev
```

[Yerel önizlemeyi açın](http://localhost:9002). Üretim öncesinde aşağıdaki kontrolleri çalıştırın.

```sh
npm run lint
npm run typecheck
npm run build
```

## Statik çıktı

GitHub Pages, ana dalı www.sunadenmer.com.tr alan adının kökünde yayımlar. Aşağıdaki komutlar `out/` dizininde statik bir kopya hazırlar ve yerel bağlantılarla dosyaları denetler. Bu işlemler siteyi yayımlamaz.

```sh
npm run build
node scripts/check-export.mjs
python -m http.server 9002 --bind 127.0.0.1 --directory out
```

Bir alt dizinden sunmak için derlemeden ve kontrolden önce aynı kabukta `export NEXT_PUBLIC_BASE_PATH=/suna_portfolio` çalıştırın. Bu durumda sunucuda dışa aktarılan dosyalar da aynı alt dizinde bulunmalı. Kök alan adına dönerken `unset NEXT_PUBLIC_BASE_PATH` çalıştırın.

## İçerik ve kontroller

- İletişim bilgileri, konu adları ve bölüm bağlantıları [portfolio.ts](src/lib/portfolio.ts) dosyasında. İki dilin metinlerini aynı bileşende birlikte düzenleyin.
- [Uzmanlık alanları](src/components/skills.tsx), [iş deneyimi](src/components/experience.tsx) ve [eğitim](src/components/education.tsx) bilgileri yazdırma görünümünde de kullanılır. Değişiklikten sonra iki dilde de A4 önizlemesini kontrol edin. Yazdırma sırasında kapalı kariyer bölümleri açılır ve ardından eski hâline döner.
- [King’in kartpostalları](src/components/gallery.tsx) ilgili danışmanlık konusunu seçerek yazışma penceresini açar. [İletişim bileşeni](src/components/contact.tsx) taslağı tarayıcıda hazırlar. Ziyaretçi taslağını kopyalayarak LinkedIn profilinden iletişime geçebilir. Pano erişimi kapalıysa metin elle kopyalanabilir.
- İsteğe bağlı olarak derleme ortamında `NEXT_PUBLIC_BUSINESS_EMAIL` ve `NEXT_PUBLIC_BUSINESS_PHONE` tanımlanabilir. Bu değerler sayfada ve yazdırma görünümünde herkese açık olur. Sadece yayınlanması onaylanmış kurumsal iletişim bilgilerini kullanın. E-posta tanımlandığında taslak ziyaretçinin e-posta uygulamasında açılabilir.
- İllüstrasyonlar [public/art](public/art) altında. Yazı tipleri Fontsource üzerinden derlemeye dâhil edilir.
