// Ana sayfayı ve proje sayfalarını denetler: iki dil tam mı, sayfa ile çeviri aynı mı,
// vitrin sırası doğru mu, proje sayfalarının bölümleri eksiksiz mi.
// Çalıştırma: node .github/test/metinler.mjs
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const kok = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const oku = (yol) => readFileSync(join(kok, yol), 'utf8');
const html = oku('index.html');
const projeler = ['hatirla', 'restoran', 'tarifly'];
const hatalar = [];
const sayfalar = new Map([['index.html', html]]);
for (const proje of projeler) {
    const yol = `projeler/${proje}.html`;
    if (existsSync(join(kok, yol))) sayfalar.set(yol, oku(yol));
    else hatalar.push(`sayfa yok: ${yol}`);
    if (!html.includes(`href="${yol}"`)) hatalar.push(`ana sayfada bağlantısı yok: ${yol}`);
}

const pencere = {};
for (const dosya of ['js/translations.js', 'js/projeler.js']) {
    if (existsSync(join(kok, dosya))) new Function('window', oku(dosya))(pencere);
    else hatalar.push(`dosya yok: ${dosya}`);
}
const ceviriler = new Map(Object.entries(pencere.TRANSLATIONS)
    .flatMap(([grup, girdiler]) => Object.entries(girdiler).map(([ad, metin]) => [`${grup}.${ad}`, metin])));

const duz = (metin) => metin.replace(/<[^>]+>/g, '').replaceAll('&amp;', '&').replace(/\s+/g, ' ').trim();

// 1. Her metnin Türkçesi ve İngilizcesi dolu
for (const [anahtar, { tr, en }] of ceviriler) {
    if (!tr?.trim() || !en?.trim()) hatalar.push(`çeviri eksik: ${anahtar}`);
}

for (const [sayfa, icerikHtml] of sayfalar) {
    // 2. Sayfadaki her anahtar çeviri dosyasında var
    for (const [, anahtar] of icerikHtml.matchAll(/data-i18n(?:-\w+)?="([^"]+)"/g)) {
        if (!ceviriler.has(anahtar)) hatalar.push(`çevirisi olmayan anahtar: ${anahtar} (${sayfa})`);
    }

    // 3. Sayfada yazan Türkçe metin çeviri dosyasındakiyle aynı
    for (const [, , anahtar, icerik] of icerikHtml.matchAll(/<(\w+)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>([\s\S]*?)<\/\1>/g)) {
        const beklenen = ceviriler.get(anahtar)?.tr;
        if (beklenen && duz(icerik) !== duz(beklenen)) hatalar.push(`sayfa ile çeviri farklı: ${anahtar} (${sayfa})`);
    }

    // Sayfadaki görseller, stil ve betik dosyaları klasörde var
    for (const [, yol] of icerikHtml.matchAll(/(?:<img\b[^>]*?\bsrc|<script\b[^>]*?\bsrc|<link rel="(?:stylesheet|icon)" href)="((?!https?:)[^"?]+)/g)) {
        if (!existsSync(join(kok, dirname(sayfa), yol))) hatalar.push(`dosya yok: ${yol} (${sayfa})`);
    }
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

// 6. Proje sayfalarında beş bölüm var ve telefon genişliği tanımlı
for (const [sayfa, icerikHtml] of sayfalar) {
    if (sayfa === 'index.html') continue;
    for (const bolum of ['sorun', 'cozum', 'mimari', 'karar', 'sonuc']) {
        if (!icerikHtml.includes(`<section id="${bolum}"`)) hatalar.push(`bölüm yok: ${bolum} (${sayfa})`);
    }
    if (!icerikHtml.includes('name="viewport" content="width=device-width')) hatalar.push(`viewport yok (${sayfa})`);
}

// 7. "CV indir" güncel dosyayı gösteriyor, eski CV kalkmış
const cv = html.match(/<a href="([^"]+)" download/)?.[1];
if (cv !== 'sudenur-kazan-cv.pdf') hatalar.push(`CV bağlantısı eski: ${cv}`);
if (!existsSync(join(kok, 'sudenur-kazan-cv.pdf'))) hatalar.push('yeni CV dosyası yok');
if (existsSync(join(kok, 'mart_2026_cv.pdf'))) hatalar.push('eski CV hâlâ duruyor');

if (hatalar.length) {
    console.error(`HATA (${hatalar.length}):\n  ${hatalar.join('\n  ')}`);
    process.exit(1);
}
console.log(`Metinler tamam: ${sayfalar.size} sayfa, ${ceviriler.size} çeviri, vitrin: ${vitrin}.`);
