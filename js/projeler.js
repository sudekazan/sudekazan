// ============================================================
//  SUDE KAZAN — Proje sayfalarının TR / EN metinleri
//  translations.js'den sonra yüklenir
// ============================================================

Object.assign(window.TRANSLATIONS, {

    proje: {
        back: { tr: '← Uygulamalar', en: '← Apps' },
        sorun: { tr: 'Sorun', en: 'Problem' },
        cozum: { tr: 'Çözüm', en: 'Solution' },
        mimari: { tr: 'Mimari', en: 'Architecture' },
        karar: { tr: 'Bir zor karar', en: 'One hard decision' },
        sonuc: { tr: 'Sonuç', en: 'Result' },
        ai: { tr: 'Bu projeyi geliştirirken yapay zekâ araçları kullandım.', en: 'I used AI tools while building this project.' },
    },

    hatirla: {
        ad: {
            tr: 'Hatırla',
            en: 'Hatırla',
        },
        lead: {
            tr: 'Evde yapılan kısa görevlerle bilişsel değişimi ölçen araştırma uygulaması.',
            en: 'A research app that measures cognitive change through short tasks done at home.',
        },
        sorun: {
            tr: 'Tek seferlik bir testin puanı, kişinin o günkü uykusundan ve yorgunluğundan etkilenebilir. Okuma ya da rakam bilgisi isteyen testler de herkes için uygun değildir.',
            en: 'The score of a one-off test can be affected by how the person slept or how tired they are that day. Tests that need reading or number skills do not suit everyone either.',
        },
        cozum: {
            tr: '60 yaş ve üzeri kişiler için tasarlanan uygulamada 14 gün boyunca, günde yaklaşık 5 dakika süren dört kısa görev var. Yönergeler sesli ve görsel. Tek bir puan yerine kişinin 14 gün içindeki değişimi ölçülüyor. Doktor ya da araştırmacı ölçümleri web panelinde ve PDF raporda görüyor.',
            en: 'Designed for people aged 60 and over, the app has four short tasks that take about 5 minutes a day for 14 days. Instructions are spoken and visual. Instead of a single score, it measures how the person changes over the 14 days. Doctors or researchers see the measurements in a web panel and a PDF report.',
        },
        kararBaslik: {
            tr: 'İlk prototipi bırakıp baştan başlamak',
            en: 'Dropping the first prototype and starting over',
        },
        karar: {
            tr: 'İlk prototipte görevler okuma ve rakam bilgisi gerektiriyordu, ayrıca üçüncü taraf bir yapay zekâ servisi kullanılıyordu. Onu düzeltmek yerine bıraktım. Görevler okuma gerektirmeyecek şekilde yeniden tasarlandı; üçüncü taraf yapay zekâ, analitik ya da reklam servisi kullanılmadı. Bedeli, eski koddan hiçbir şey taşımadan yeniden başlamaktı.',
            en: 'The first prototype had tasks that needed reading and number skills, and it relied on a third-party AI service. Instead of patching it, I dropped it. The tasks were redesigned to need no reading, with no third-party AI, analytics or ad services. The cost was starting again without carrying over any of the old code.',
        },
        sonuc: {
            tr: 'Sunucu, mobil uygulama, dört görev, web paneli ve PDF rapor tamamlandı. Telefonlardaki son denemeler ve mağaza test sürümleri sırada; bitirme projesinin teslimi Mayıs 2027. Ölçümler henüz klinik olarak doğrulanmadı ve uygulama tanı koymaz.',
            en: 'The server, mobile app, four tasks, web panel and PDF report are done. Final trials on phones and store test builds come next; the graduation project is due in May 2027. The measurements are not clinically validated yet, and the app does not diagnose.',
        },
        k1Ad: {
            tr: 'Flutter uygulaması',
            en: 'Flutter app',
        },
        k1: {
            tr: 'Görevler, internetsiz kayıt ve gönderim kuyruğu',
            en: 'Tasks, offline storage and upload queue',
        },
        k2Ad: {
            tr: 'Web paneli',
            en: 'Web panel',
        },
        k2: {
            tr: 'Doktor ve araştırmacı için',
            en: 'For doctors and researchers',
        },
        k3Ad: {
            tr: 'FastAPI sunucusu',
            en: 'FastAPI server',
        },
        k3: {
            tr: 'Mobil API, panel, PDF rapor ve analiz',
            en: 'Mobile API, panel, PDF report and analysis',
        },
        k4Ad: {
            tr: 'PostgreSQL',
            en: 'PostgreSQL',
        },
        k4: {
            tr: 'Ad ya da telefon yok, yalnızca rastgele kod',
            en: 'No names or phone numbers, only a random code',
        },
    },

    restoran: {
        ad: {
            tr: 'QR Restoran Sipariş Sistemi',
            en: 'QR Restaurant Ordering System',
        },
        lead: {
            tr: 'Masadaki QR koddan sipariş, garson çağırma ve ödeme.',
            en: 'Ordering, calling the waiter and paying from the QR code on the table.',
        },
        sorun: {
            tr: 'Müşteri sipariş vermek ve hesabı ödemek için garsonu bekliyor. Sipariş mutfağa elden ele ulaştığı için kimin neyi beklediğini görmek zorlaşıyor.',
            en: 'Guests wait for the waiter to order and to pay. Orders reach the kitchen by hand, so it is hard to see who is waiting for what.',
        },
        cozum: {
            tr: 'Müşteri QR kodu okutunca menü tarayıcıda açılıyor; sipariş veriyor, garson çağırıyor ve ödüyor. Personel siparişleri aşamalarına göre ayrılmış bir ekranda canlı izliyor. Yönetici menüyü, masaları, kullanıcıları ve raporları kendi panelinden yönetiyor.',
            en: 'When a guest scans the QR code, the menu opens in the browser; they order, call the waiter and pay. Staff follow orders live on a board split by stage. Managers run the menu, tables, users and reports from their own panel.',
        },
        kararBaslik: {
            tr: 'İki kişi aynı hesabı aynı anda öderse?',
            en: 'What if two people pay the same bill at once?',
        },
        karar: {
            tr: 'Önce kalan borcu okuyup sonra ödemeyi yazmak yetmez; arada başka bir ödeme girebilir. Kasada alınan ödemede "kalan borç yetiyor mu" kontrolü ile ödenen tutarı artırma veritabanında tek adımda yapılıyor, geç kalan istek reddediliyor. Müşteri online öderken kasada da ödeme alınırsa kayıt engellenmiyor: kasiyer uyarılıyor, fazla tahsilat yöneticinin listesine düşüyor.',
            en: 'Reading the remaining balance first and then writing the payment is not enough; another payment can slip in between. For payments at the till, checking the balance and increasing the paid amount happen in a single database step, and the late request is rejected. If the till takes a payment while a guest is paying online, it is not blocked: the cashier is warned and any overpayment lands on the manager\'s list.',
        },
        sonuc: {
            tr: 'Sistem demo veri ve sahte ödemeyle çalışıyor; sunucu ve uçtan uca testler GitHub\'a her gönderimde otomatik koşuyor. Yayında değil: gerçek müşteriyle ve canlı ödeme hesabıyla kullanılmadı, yük testi yapılmadı.',
            en: 'The system runs with demo data and simulated payments; server and end-to-end tests run automatically on every push to GitHub. It is not live: it has not been used with real guests or a live payment account, and it has not been load tested.',
        },
        k1Ad: {
            tr: 'React arayüzü',
            en: 'React interface',
        },
        k1: {
            tr: 'Müşteri, personel ve yönetici ekranları',
            en: 'Guest, staff and manager screens',
        },
        k2Ad: {
            tr: 'Express sunucusu',
            en: 'Express server',
        },
        k2: {
            tr: 'REST API, Socket.IO ile canlı bildirim',
            en: 'REST API, live updates with Socket.IO',
        },
        k3Ad: {
            tr: 'MongoDB',
            en: 'MongoDB',
        },
        k3: {
            tr: 'Sipariş, hesap ve menü verileri',
            en: 'Order, bill and menu data',
        },
        k4Ad: {
            tr: 'iyzico',
            en: 'iyzico',
        },
        k4: {
            tr: 'Ödeme; demoda sahte',
            en: 'Payments; simulated in the demo',
        },
    },

    tarifly: {
        ad: {
            tr: 'Tarifly',
            en: 'Tarifly',
        },
        lead: {
            tr: 'Klasörlü tarif defteri, yemek yapma modu ve yapay zekâyla tarif üretme.',
            en: 'A recipe book with folders, a cooking mode and AI recipe generation.',
        },
        sorun: {
            tr: 'Tarifler ekran görüntülerine, notlara ve mesajlara dağılıyor. Yemek yaparken aradığını bulmak ve kaldığın adımı takip etmek zorlaşıyor.',
            en: 'Recipes end up scattered across screenshots, notes and messages. While cooking, it is hard to find the one you want and keep track of the step you are on.',
        },
        cozum: {
            tr: 'Tarifler klasörlerde duruyor ve yemek yapma modunda adım adım izleniyor. Alışveriş listesi aynı uygulamada. Dolaptaki malzemelerden yapay zekâyla yeni tarif üretilebiliyor. Uygulama 6 dilde.',
            en: 'Recipes live in folders and can be followed step by step in cooking mode. The shopping list is in the same app. AI can generate new recipes from what is in the fridge. The app comes in 6 languages.',
        },
        kararBaslik: {
            tr: 'Girişte iki taraftaki tarifleri birleştirmek',
            en: 'Merging recipes from both sides at sign-in',
        },
        karar: {
            tr: 'Uygulama giriş yapmadan da kullanılabiliyor. Önceden giriş yapınca buluttaki veriler telefondakilerin üzerine yazılıyor, girişten önce eklenen tarifler kayboluyordu. Üzerine yazmak yerine birleştirmeyi seçtim: yalnızca bir tarafta olan tarif korunuyor, iki tarafta da varsa son değiştirilen kalıyor. Bedeli, daha karmaşık bir giriş akışı.',
            en: 'The app can be used without signing in. Signing in used to overwrite the data on the phone with the cloud copy, so recipes added before sign-in were lost. I chose to merge instead of overwrite: a recipe that exists on only one side is kept, and if both sides have it, the most recently changed one wins. The cost is a more complex sign-in flow.',
        },
        sonuc: {
            tr: 'Tarifly App Store ve Google Play\'de yayında. Uygulamanın ve sunucunun otomatik testleri var.',
            en: 'Tarifly is live on the App Store and Google Play. Both the app and the server have automated tests.',
        },
        k1Ad: {
            tr: 'Flutter uygulaması',
            en: 'Flutter app',
        },
        k1: {
            tr: 'Tarifler önce cihaza yazılır',
            en: 'Recipes are saved on the device first',
        },
        k2Ad: {
            tr: 'Firebase',
            en: 'Firebase',
        },
        k2: {
            tr: 'Giriş, bulut yedeği ve fotoğraflar',
            en: 'Sign-in, cloud backup and photos',
        },
        k3Ad: {
            tr: 'Express sunucusu',
            en: 'Express server',
        },
        k3: {
            tr: 'Kimlik kontrolü ve kullanım sınırı',
            en: 'Identity check and usage limits',
        },
        k4Ad: {
            tr: 'Yapay zekâ modeli',
            en: 'AI model',
        },
        k4: {
            tr: 'OpenRouter üzerinden, yalnızca sunucudan',
            en: 'Through OpenRouter, only from the server',
        },
    },
});
