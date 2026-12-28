# METE'NİN KEŞİF ADASI — CANLI İŞ TAKİBİ
Güncelleme: 2026-10-28

## Tamamlandı
- [x] Mevcut Phaser oyununda 5 dünya, temel soru ve bakım mekanikleri bulunuyor
- [x] SVG maskotlar, yıldız sistemi, temel ses düğmesi, harita var
- [x] Mevcut teknik durum incelendi; 2D ve gerçek 3D farkı belirlendi
- [x] 6 uzman rolü, üretim kalitesi ve çocuk gelişimi kapıları oluşturuldu
- [x] 3D/animasyon/ses araçları için resmi sayfa araştırması tamamlandı
- [x] Yol haritası ve araç araştırması GitHub'da saklandı
- [x] Mete Game Studio AI özel ChatGPT uzman iş akışı eklentisi oluşturuldu (v0.1.0); kullanım için kullanıcının eklentiyi açması/etkinleştirmesi gerekebilir
- [x] Özgün 3D sanat kılavuzu, beş maskot taslağı ve gerçek 3D teknik pilot kabul kriterleri belgelendi

## Üretim kanıtı (2026-10-28)
- GitHub: AGENTS.md, PROJE-YOL-HARITASI.md, UZMAN-AJAN-IS-AKISI.md, ARAC-ARASTIRMASI-2026-10.md, URETIM-TAKIBI.md, docs/3D-SANAT-KILAVUZU.md, docs/GERCEK-3D-PILOT-TEKNIK-PLANI.md dosyaları oluşturuldu.
- ChatGPT: Mete Game Studio AI v0.1.0, özel plugin, dosyaları tekrar listelenerek doğrulandı.
- Bu çalışma sırasında herhangi bir üçüncü taraf ücretli abonelik açılmadı ve gerçek 3D GLB karakter henüz üretilmedi.

## Sırada (öncelik sıralı)
- [ ] P0 Köpek 3D karakter konseptini 4 açıdan tutarlı üret ve onayla
- [ ] P0 GLB model üret, modelin gerçek kullanılabilirliğini test et
- [ ] P0 Blender'da mesh/UV/rig/topoloji/animasyon kontrolü
- [ ] P0 Three.js küçük pilotu oluştur, animasyonları test et
- [ ] P0 Orta seviye Android + iPhone Safari gerçek cihaz testi
- [ ] P1 Tam hayvan bakım mini oyunu 3D pilot entegrasyonu
- [ ] P1 Türkçe yönerge ve özel ses efektleri
- [ ] P1 Çocuk gelişi̇mi kontrolü ve aile kullanım denemesi
- [ ] P2 Dört ek dünyayı aynı kaliteye taşıma
- [ ] P2 Yayın, güvenlik, lisans, erişilebilirlik ve performans denetimi

## Durum sözlüğü
PLANLANDI = henüz yapılmadı
ÜRETİMDE = mevcut sohbet veya tanımlı dış görev içinde aktif olarak çalışılıyor
TESTTE = ürün var, kabul kriterleri ölçülüyor
TAMAMLANDI = kod ve varlık gerçekten üretildi, kaydedildi, test edildi
BLOKE = kullanıcı izni, hesap, ödeme veya teknik erişim gerekiyor

## Açık kararlar
- Birinci 3D aracı: Meshy vs Tripo, ücretsiz deneme çıktılarına göre
- 3D vs 2.5D dağıtım: gerçek performans verisi sonrası
- Ücretli abonelik: Pilot modeli mevcut ortamda üretmek mümkün olmazsa kullanıcı onayıyla

## Her görevde kaydedilecekler
Tarih / görev / araç / kaynak varlık / commit SHA / test cihazı / test sonucu / lisans / yeni durum.

## 27 Aralık 2026 • Macera Adası sürüm notları
- macera 1267941 ve yerel ekleri temel alındı. Tam ses kaydı varsa korunur, yoksa cümleler ayrı işlenir.
- Önbellek site kapsamına ayrıldı. Ses dosyaları değişince sürüm yenilenir.
- Node ses testi geçti. Tarayıcı, gerçek cihaz ve çevrimdışı oynanış kontrolü bekliyor.

## 27 Aralık 2026 • Ada keşif güncellemesi • Testte
- Oyunlar menüsü 17 etkinliğe doğrudan erişim sağlar. WebGL 2 yoksa liste açılır.
- Büyük Küçük ve Pati Sırası beşer tur sürer. Tekrar gösterme, ipucu ve yıldız ilerlemesi var.
- Kaptan Köpük özgün Three.js parça modeli. Baş, göz ve kol hareketleri kodla yönetilir. Tekne dokunuşunda halka ve selamlama görünür. Yeni iskeletli GLB üretilmedi.
- Yeni yönergeler yerel Chatterbox Multilingual varsayılan sentetik sesiyle üretildi ve FFmpeg ile düzenlendi. Ses örneği veya çocuk kaydı kullanılmadı. Otomatik mod gelişmiş Türkçe cihaz sesini tercih eder.
- tools/safari-test.mjs ile 600 görev, hatalı seçimleri içeren 10 tur, 300 karakter pozu ve 12 GLB içindeki 36 klip adı doğrulandı. tools/voice-local-test.mjs ses kaynağını denetler.
- Telefonda iki yeni oyunun dokunma alanları, Türkçe telaffuz, çevrimdışı başlatma ve gerçek kare hızı kontrol edilmeli.

### Kaptan görünümü
Alt menüden veya #kaptan ile yakından görünüm. WebGL 2 yoksa çizim gösterilir. Gerçek telefon testi bekliyor.

## 27 Aralık 2026 • Mercan yelkenlisi ve Köpük Koyu
- Altı görevli ajanla ilk ortak geliştirme turu. Özgün Three.js model ve hareketler, yükleme gerektirmeyen Web Audio sesleri. Yeni ücretli araç veya üyelik yok.
- Kaptanın bileği, yüzü, fuları ve şapkası detaylandırıldı. Tekneye dokununca su halkası, stereo su sesi ve el sallama birlikte çalışır. Koyda deniz feneri, üç martı ve esneyen yelken gözlemlenir. Yeni sorular cihazın yerel okuyucusunu kullanır.
- Oyunların ilk turuna ve hatalı seçimlere yönlendirici işaretler eklendi. Mobil kontroller ve yatay ekran yerleşimi yenilendi.
- node tools/bay-test.mjs ile 300 poz, node tools/safari-test.mjs ile 600 görev ve 10 tam tur, node tools/voice-local-test.mjs ile 276 klip kontrolü geçti. Blender model önizlemesi sonrası kamera uzaklığı ve kanat kontrastı düzeltildi.
- Sonraki hedefler mobil tarayıcıda performans, sahne ışık ve malzeme kalitesi, ses dengesi, okuma gerektirmeyen görevlerin genişletilmesi. Gerçek cihaz ve tarayıcı testi bekliyor.

## 28 Aralık 2026 • Işık ve çevre kalite turu • Testte
- Karakter animasyonu kapısı kod düzeyinde doğrulandı: 12 GLB içinde 36 klip, Kaptan için 300 poz ve hareket sonu bekleme dönüşü testleri geçiyor. Gerçek cihaz kapısı ayrıca açık kalır.
- Ada ve Köpük Koyu için sıcak ana ışık, soğuk dolgu ve yumuşak kenar ışığı tek bir modülde toplandı. ACES ton eşleme ve sRGB çıkış kullanılır; ağdan HDR/varlık indirilmez.
- Yaklaşık cihaz gücüne göre iki görsel profil eklendi. Ekonomik profilde piksel oranı 1,5 ve gölge haritası 1024 ile sınırlandırılır; güçlü profilde 2 ve 2048 kullanılır.
- Grafik, yazılım, pedagoji, oyun tasarımı, mobil ve içerik kontrolleri; okunabilir siluet, sabit/yanıp sönmeyen ışık, ücretsiz yerel varlık, mobil bütçe ve Türkçe kayıt ölçütleriyle uygulandı.
- `node tools/lighting-test.mjs` iki profil, yedi ışık ve 240 çevre pozunu doğrular. Derleme ve mevcut regresyon testleri ayrıca çalıştırılmalıdır. Gerçek Android/iPhone görsel testi beklediği için aşama `TESTTE`dir; `main`e alınmamıştır.
