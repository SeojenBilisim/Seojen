# Türkçe SEO Yardımcısı

Türkçe metinler için küçük, bağımlılıksız bir JavaScript yardımcısı:

- **URL kısa adı (slug) üretir.** Türkçe harfleri doğru çevirir: `Çağrı Şöleni` → `cagri-soleni`
- **Sayfa başlığı uzunluğunu denetler.** Varsayılan aralık 30-60 karakter.
- **Meta açıklama uzunluğunu denetler.** Varsayılan aralık 120-160 karakter.

Node.js 18 ve üzerinde, ayrıca tarayıcıda çalışır.

## Neden?

Genel amaçlı slug araçları `ı`, `İ`, `ğ`, `ş` gibi harflerde hata yapabilir; özellikle büyük `I` ve `İ` harfleri sorun çıkarır. Bu yardımcı yalnızca Türkçe için yazıldı: `IĞDIR` girdisinden `igdir` üretir.

## Kullanım

Depoyu indirin ve `index.js` dosyasını projenize ekleyin:

```js
import { slug, baslikKontrol, aciklamaKontrol } from './index.js';

slug('SEO Nedir? Nasıl Yapılır!');
// 'seo-nedir-nasil-yapilir'

slug('Google Arama Sonuçları Rehberi', { azami: 15 });
// 'google-arama'  (kelime ortasından kesmez)

baslikKontrol('SEO');
// { uzunluk: 3, durum: 'kisa', uygun: false,
//   mesaj: 'Başlık kısa: 3 karakter. En az 30 karakter önerilir.' }

aciklamaKontrol(metin, { asgari: 100, azami: 155 });
// Aralığı kendiniz de belirleyebilirsiniz.
```

`durum` alanı şu değerlerden birini alır: `uygun`, `kisa`, `uzun`, `bos`.

## Test

```
npm test
```

## Katkı

Hata bildirimi ve katkılar memnuniyetle karşılanır. Bir sorun (issue) açabilir ya da değişiklik isteği (pull request) gönderebilirsiniz.

---

## English

A tiny, dependency-free JavaScript helper for Turkish SEO text. It builds URL slugs that handle Turkish letters correctly (`IĞDIR İli` → `igdir-ili`) and checks page title (30-60 characters) and meta description (120-160 characters) length. Works in Node.js 18+ and in browsers.

## Lisans

[MIT](LICENSE)
