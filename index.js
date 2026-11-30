/**
 * Türkçe SEO Yardımcısı
 * Türkçe metinler için URL kısa adı (slug) üretir, sayfa başlığı ve
 * meta açıklama uzunluğunu denetler. Bağımlılığı yoktur.
 *
 * @license MIT
 */

const TURKCE_HARFLER = {
  ç: 'c', Ç: 'c',
  ğ: 'g', Ğ: 'g',
  ı: 'i', I: 'i', İ: 'i',
  ö: 'o', Ö: 'o',
  ş: 's', Ş: 's',
  ü: 'u', Ü: 'u',
};

const HARF_DESENI = /[çÇğĞıIİöÖşŞüÜ]/g;
const BIRLESEN_ISARETLER = /[̀-ͯ]/g;

/**
 * Metni görünen karakter sayısıyla ölçer (emoji ve Türkçe harfler tek sayılır).
 * @param {string} metin
 * @returns {number}
 */
export function uzunluk(metin) {
  return Array.from(String(metin ?? '').trim()).length;
}

/**
 * Türkçe metinden URL kısa adı üretir.
 * @param {string} metin
 * @param {{ azami?: number }} [secenekler] azami: en fazla karakter sayısı (kelime ortasından kesmez)
 * @returns {string}
 */
export function slug(metin, secenekler = {}) {
  let sonuc = String(metin ?? '')
    .replace(HARF_DESENI, (harf) => TURKCE_HARFLER[harf])
    .normalize('NFD')
    .replace(BIRLESEN_ISARETLER, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  const azami = secenekler.azami;
  if (Number.isInteger(azami) && azami > 0 && sonuc.length > azami) {
    const kesik = sonuc.slice(0, azami);
    const sonTire = kesik.lastIndexOf('-');
    const kelimeOrtasi = sonuc[azami] !== '-';
    sonuc = (kelimeOrtasi && sonTire > 0 ? kesik.slice(0, sonTire) : kesik).replace(/-+$/g, '');
  }

  return sonuc;
}

function uzunlukKontrol(metin, asgari, azami, ad) {
  const sayi = uzunluk(metin);
  let durum = 'uygun';
  let mesaj = `${ad} uzunluğu uygun (${sayi} karakter).`;

  if (sayi === 0) {
    durum = 'bos';
    mesaj = `${ad} boş.`;
  } else if (sayi < asgari) {
    durum = 'kisa';
    mesaj = `${ad} kısa: ${sayi} karakter. En az ${asgari} karakter önerilir.`;
  } else if (sayi > azami) {
    durum = 'uzun';
    mesaj = `${ad} uzun: ${sayi} karakter. En fazla ${azami} karakter önerilir.`;
  }

  return { uzunluk: sayi, durum, uygun: durum === 'uygun', mesaj };
}

/**
 * Sayfa başlığının (title) uzunluğunu denetler. Varsayılan aralık 30-60 karakter.
 * @param {string} baslik
 * @param {{ asgari?: number, azami?: number }} [secenekler]
 */
export function baslikKontrol(baslik, secenekler = {}) {
  return uzunlukKontrol(baslik, secenekler.asgari ?? 30, secenekler.azami ?? 60, 'Başlık');
}

/**
 * Meta açıklamanın (description) uzunluğunu denetler. Varsayılan aralık 120-160 karakter.
 * @param {string} aciklama
 * @param {{ asgari?: number, azami?: number }} [secenekler]
 */
export function aciklamaKontrol(aciklama, secenekler = {}) {
  return uzunlukKontrol(aciklama, secenekler.asgari ?? 120, secenekler.azami ?? 160, 'Açıklama');
}

export default { slug, uzunluk, baslikKontrol, aciklamaKontrol };
