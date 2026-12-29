// Ana sayfa metinlerini denetler: iki dil tam mı, sayfa ile çeviri aynı mı, vitrin sırası doğru mu.
// Çalıştırma: node .github/test/metinler.mjs
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const kok = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const oku = (yol) => readFileSync(join(kok, yol), 'utf8');
const html = oku('index.html');
const pencere = {};
new Function('window', oku('js/translations.js'))(pencere);
const ceviriler = new Map(Object.entries(pencere.TRANSLATIONS)
    .flatMap(([grup, girdiler]) => Object.entries(girdiler).map(([ad, metin]) => [`${grup}.${ad}`, metin])));

const hatalar = [];
const duz = (metin) => metin.replace(/<[^>]+>/g, '').replaceAll('&amp;', '&').replace(/\s+/g, ' ').trim();

// 1. Her metnin Türkçesi ve İngilizcesi dolu
for (const [anahtar, { tr, en }] of ceviriler) {
    if (!tr?.trim() || !en?.trim()) hatalar.push(`çeviri eksik: ${anahtar}`);
}

// 2. Sayfadaki her anahtar çeviri dosyasında var
for (const [, anahtar] of html.matchAll(/data-i18n(?:-\w+)?="([^"]+)"/g)) {
    if (!ceviriler.has(anahtar)) hatalar.push(`çevirisi olmayan anahtar: ${anahtar}`);
}

// 3. Sayfada yazan Türkçe metin çeviri dosyasındakiyle aynı
for (const [, , anahtar, icerik] of html.matchAll(/<(\w+)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>([\s\S]*?)<\/\1>/g)) {
    const beklenen = ceviriler.get(anahtar)?.tr;
    if (beklenen && duz(icerik) !== duz(beklenen)) hatalar.push(`sayfa ile çeviri farklı: ${anahtar}`);
}

// 4. İşin tek başına yapıldığını söyleyen ifade yok, yapay zekâ kullanımı iki dilde yazıyor
const yasak = /tek başıma|kendim yürüt|on my own\b(?! server)|by myself|process myself/i;
for (const [anahtar, { tr, en }] of ceviriler) {
    if (yasak.test(tr) || yasak.test(en)) hatalar.push(`"tek başıma" ifadesi: ${anahtar}`);
}
if (yasak.test(duz(html))) hatalar.push('"tek başıma" ifadesi: index.html');
const giris = ceviriler.get('hero.lead');
if (!/yapay zekâ araçları/.test(giris.tr) || !/AI tools/.test(giris.en)) hatalar.push('hero.lead yapay zekâ kullanımını söylemiyor');

// 5. İlk üç proje vitrin projeleri
const vitrin = [...html.matchAll(/<article class="feature[^"]*" id="([^"]+)"/g)].map((e) => e[1]).slice(0, 3).join(', ');
if (vitrin !== 'hatirla, restoran, tarifly') hatalar.push(`ilk üç proje: ${vitrin}`);

// 6. Sayfadaki görseller klasörde var
for (const [, yol] of html.matchAll(/<img\b[^>]*?\bsrc="([^"]+)"/g)) {
    if (!existsSync(join(kok, yol))) hatalar.push(`görsel yok: ${yol}`);
}

if (hatalar.length) {
    console.error(`HATA (${hatalar.length}):\n  ${hatalar.join('\n  ')}`);
    process.exit(1);
}
console.log(`Metinler tamam: ${ceviriler.size} çeviri, vitrin: ${vitrin}.`);
