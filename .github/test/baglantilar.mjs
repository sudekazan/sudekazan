// Sitedeki bütün bağlantıları oturumsuz bir ziyaretçi gibi dener.
// Çalıştırma: node .github/test/baglantilar.mjs
// .github klasörü sunucuya kopyalanmadığı için bu dosya sitede yayınlanmaz.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const kok = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const sayfalar = readdirSync(kok, { recursive: true })
    .filter((yol) => yol.endsWith('.html') && !yol.startsWith('.'));

const disBaglantilar = new Map(); // adres -> geçtiği sayfalar
const kirik = [];

for (const sayfa of sayfalar) {
    const html = readFileSync(join(kok, sayfa), 'utf8');
    for (const [, ham] of html.matchAll(/<a\b[^>]*?\bhref="([^"]+)"/g)) {
        const adres = ham.replaceAll('&amp;', '&');
        if (/^https?:/.test(adres)) {
            disBaglantilar.set(adres, [...(disBaglantilar.get(adres) ?? []), sayfa]);
        } else if (!/^(mailto:|tel:|#)/.test(adres)) {
            const yol = adres.split(/[?#]/)[0];
            const hedef = yol.startsWith('/') ? join(kok, yol) : join(kok, dirname(sayfa), yol);
            if (!existsSync(hedef)) kirik.push(`dosya yok  ${adres}  (${sayfa})`);
        }
    }
}

async function dene(adres) {
    let sonuc;
    for (let deneme = 0; deneme < 2; deneme++) {
        try {
            const yanit = await fetch(adres, {
                headers: { 'User-Agent': 'Mozilla/5.0' },
                signal: AbortSignal.timeout(12000),
            });
            sonuc = yanit.status;
            await yanit.body?.cancel();
            if (sonuc < 500 || sonuc === 999) break;
        } catch (hata) {
            sonuc = hata.cause?.code ?? hata.name;
        }
    }
    return sonuc;
}

await Promise.all([...disBaglantilar].map(async ([adres, yerler]) => {
    const sonuc = await dene(adres);
    const yer = [...new Set(yerler)].join(', ');
    // LinkedIn otomatik istekleri 999 ile reddeder; bağlantının durumu buradan anlaşılamaz.
    if (sonuc === 999) console.log(`ELLE BAK  ${adres}  (${yer})`);
    else if (!(sonuc >= 200 && sonuc < 400)) kirik.push(`${sonuc}  ${adres}  (${yer})`);
}));

console.log(`${sayfalar.length} sayfa, ${disBaglantilar.size} dış bağlantı denendi.`);
if (kirik.length) {
    console.error(`KIRIK (${kirik.length}):\n  ${kirik.sort().join('\n  ')}`);
    process.exit(1);
}
console.log('Kırık bağlantı yok.');
