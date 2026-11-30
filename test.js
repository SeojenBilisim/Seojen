import test from 'node:test';
import assert from 'node:assert/strict';
import { slug, uzunluk, baslikKontrol, aciklamaKontrol } from './index.js';

test('slug: Türkçe harfleri çevirir', () => {
  assert.equal(slug('Çağrı Şöleni'), 'cagri-soleni');
  assert.equal(slug('IĞDIR İli Üzüm Bağları'), 'igdir-ili-uzum-baglari');
  assert.equal(slug('ışık ÖĞRETMEN'), 'isik-ogretmen');
});

test('slug: noktalama ve fazla boşlukları temizler', () => {
  assert.equal(slug('  SEO Nedir? Nasıl Yapılır!  '), 'seo-nedir-nasil-yapilir');
  assert.equal(slug('2026 -- Yılı & Trendler'), '2026-yili-trendler');
});

test('slug: diğer aksanlı harfleri sadeleştirir', () => {
  assert.equal(slug('Kâğıt hâlâ café'), 'kagit-hala-cafe');
});

test('slug: boş ve geçersiz girdide boş döner', () => {
  assert.equal(slug(''), '');
  assert.equal(slug(null), '');
  assert.equal(slug('!!!'), '');
});

test('slug: azami uzunlukta kelime ortasından kesmez', () => {
  assert.equal(slug('Google Arama Sonuçları Rehberi', { azami: 15 }), 'google-arama');
  assert.equal(slug('Google Arama Sonuçları Rehberi', { azami: 12 }), 'google-arama');
  assert.equal(slug('Google Arama', { azami: 50 }), 'google-arama');
  assert.equal(slug('Upuzuntekkelime', { azami: 5 }), 'upuzu');
});

test('uzunluk: Türkçe harfleri ve emojiyi tek karakter sayar', () => {
  assert.equal(uzunluk('şğüöçı'), 6);
  assert.equal(uzunluk(' seo 🚀 '), 5);
});

test('baslikKontrol: kısa, uygun, uzun ve boş durumları', () => {
  assert.equal(baslikKontrol('SEO').durum, 'kisa');
  assert.equal(baslikKontrol('Türkçe SEO Rehberi: Adım Adım Başlangıç').uygun, true);
  assert.equal(baslikKontrol('a'.repeat(61)).durum, 'uzun');
  assert.equal(baslikKontrol('').durum, 'bos');
});

test('aciklamaKontrol: sınır değerleri', () => {
  assert.equal(aciklamaKontrol('a'.repeat(119)).durum, 'kisa');
  assert.equal(aciklamaKontrol('a'.repeat(120)).durum, 'uygun');
  assert.equal(aciklamaKontrol('a'.repeat(160)).durum, 'uygun');
  assert.equal(aciklamaKontrol('a'.repeat(161)).durum, 'uzun');
});

test('kontrol: özel aralık verilebilir', () => {
  assert.equal(baslikKontrol('Kısa başlık', { asgari: 5, azami: 20 }).uygun, true);
});
