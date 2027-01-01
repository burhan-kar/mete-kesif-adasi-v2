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


## 28 Aralık 2026 • Pati gerçek WebGL 3D teknik pilotu — TESTTE
- Bağımsız `pilot-3d/index.html` ve `pilot-3d/pati.js` oluşturuldu. Ana Macera Adası sayfası ve `app.js` korunmuştur.
- WebGL/Three.js r187 ile **geometrik üç boyutlu Pati prototipi**: gölge, ışık, kuyruk, kulak, göz kırpma, baş hareketi ve 4 tepki. Bu bir profesyonel tekstürlü/rigli GLB model **DEĞİLDİR**.
- Yıka, besle, sev ve kutla görevleri, dokunmatik/düğme/sürükle-bırak denemeleri; yıldız ve ses tercihinin cihazda saklanması.
- Harici GLB model yükleme yuvası ve animasyon klip adları hazır; GLB varlığı henüz üretilmedi.
- Statik JavaScript sözdizimi kontrolü geçti, GitHub commit'leri doğrulandı. Site açılış testi, telefon performansı ve ses telaffuzu henüz doğrulanmadı.
- Test planı: `pilot-3d/TEST-VE-KAYIT.md`.
- Sonraki gerçek üretim: 4 açı özgün Pati konsepti -> indirilebilir GLB -> Blender rig/animasyon -> Three.js animasyonlu GLB doğrulaması.


## 28 Aralık 2026 • Görsel kimlik sabitleme ve seri üretim başlangıcı
- Onaylanan Pati karakteri: dört açı referans; altın peluş kürk, krem alın/göğüs/pati, büyük kehribar göz, turkuaz dikişli tasma, mercan kalp. Tüm varlıklar aynı premium özgün 3D çizgi film evreninde tasarlanacak.
- **Kaynak envanteri:** `docs/GORSEL-URETIM-KATALOGU-2026-12-28.md`. 12 hayvan, 8 araç, bakım/çiftlik/orman/deniz/veteriner nesneleri ve sahneler belgelendi.
- **Üretim işleri:** #2 hayvan karakterleri, #3 araçlar, #4 sahneler ve nesneler.
- **Durum:** Konsept üretimi BAŞLADI. Bütün hayvanların/araçların profesyonel GLB dönüşümü ve oyuna entegrasyonu henüz yapılmadı; yapıldı diye bildirilmeyecek.
- Eski `kids-oyun` deposuna ve çalışan Macera Adası `app.js` koduna dokunulmadı.

## 28 Aralık 2026 • Pati animasyonlu glTF ilk varlık — KAYDEDİLDİ, KALİTE TESTİ BEKLİYOR
- Kaynak: `assets/characters/pati/pati_v01.gltf` (özgün, glTF 2.0; yaklaşık 44 KB JSON, gömülü mesh verisi 20,540 byte).
- **Gerçek üç boyutlu mesh modelidir**, 59 sahne düğümü, 12 PBR malzemesi ve 7 glTF animasyon klibi içerir: Idle, Blink, Happy, Wash, Feed, Pet, Celebrate.
- `pilot-3d/pati.js` artık modeli varsayılan olarak yüklemeye çalışır; hareketler animasyon klipleriyle tetiklenir; model yükleme başarısızsa önceki prosedürel 3D Pati çalışır.
- Statik kontrol: GitHub'daki glTF ayrıştırıldı; tüm animation channel/sampler/target indeksleri ve gömülü ikili boyutu doğrulandı. Ters mesh üçgen yönleri ve ear quaternion normalizasyonu düzeltildi.
- **Önemli ayrım:** Bu ilk model düşük poligonlu teknik animasyon referansıdır; kullanıcı tarafından onaylanan stüdyo kalitesindeki kürk/ışık/karakter görseline henüz ulaşmamıştır. Blender rig/texture ve gerçek tarayıcı/telefon testi gereklidir.
- Ana oyun `app.js` ve eski `kids-oyun` deposu değişmedi.
- Sıradaki: onaylı görselden yüksek kaliteli Meshy/Tripo veya Blender GLB üretimi, gerçek performans ve animasyon deformasyon testleri; ardından inek/kedi/tilki/tavşan ve araçlar.

## 28 Aralık 2026 • Profesyonel sanat üretimi için GitHub görevleri
- [#5](https://github.com/burhan-kar/mete-kesif-adasi-v2/issues/5): Pati, sinematik kalite referansından rigli optimize GLB geçişi ve gerçek cihaz QA.
- [#6](https://github.com/burhan-kar/mete-kesif-adasi-v2/issues/6): 12 hayvan, tutarlı 3D stil, 4 açı, hareketler.
- [#7](https://github.com/burhan-kar/mete-kesif-adasi-v2/issues/7): 8 araç, ayrı 3D modeller ve animasyonlar.
- [#8](https://github.com/burhan-kar/mete-kesif-adasi-v2/issues/8): Objeler ve dünya ortamları.
- glTF Pati mesh yüzey normal yönü düzeltildi ve animasyon klipleri varsayılan pilotta bağlandı. PBR karakter tüyü için hafif prosedürel yüzey detayı eklendi; **stil hedefindeki profesyonel kürk/modelleme hâlâ eksik**.

## 28 Aralık 2026 • Premium sanat paketi ve rehberlik — PROTOTİP HAZIR
- Kullanıcının onayladığı görsel estetikle **çevrimdışı oynanabilir 2.5D premium görsel pilot** oluşturuldu: tam salon görseli üzerinde 4 bakım etkileşimi, kısa Türkçe yönlendirme, ses açma seçeneği ve yıldız kaydı. Çıktı, bu sohbetin indirilebilir `mete-premium-gorsel-pilot.zip` dosyasıdır.
- Aynı pakette ayrı 12 hayvan, 8 araç, 6 dünya küçük boyutlu WEBP konsept kartları ve Pati dört-açı tasarım referansı bulunur. Bu ürünler görüntü önizleme/2.5D için uygundur; gerçek rigli GLB değildir.
- JavaScript `node --check` ile sözdizimi testinden geçti. Gerçek iPhone/Android tarayıcı kalite testi ve çocuk kullanım denemesi henüz yapılmadı.
- Canlı GitHub deposuna bu ZIP’in görsel ikili varlıkları henüz aktarılmadı; doğrulanmamış bağlantı gösterilmeyecek. GitHub'daki `docs/PROFESYONEL-3D-URETIM-PLANI-2026-12-28.md` dosyası plan/QA kapılarını kaydeder.
- Mevcut otomatik 'Macera Adası geliştirme' görevi aynı Repo'nun bu premium görsel hedefiyle güncellendi, ilk takip koşusu 29.12.2026 10:00 Türkiye saatine planlı (mevcut zamanlama korunarak). Ödeme, hesap açma ve canlı test olmaksızın production değişikliği yasak.
- Sıradaki kritik teknik adım: paketin yetkili biçimde `premium-pilot/` altına aktarımı ve gerçek telefon testleri; profesyonel GLB pilotu sonraki kalite kapısı.

## 28 Aralık 2026 • Pati ikili GLB, bakım araçları ve tekrarlanabilir QA • TESTTE
- Güncel 7 klipli `pati_v01.gltf`, dış ağ veya ücretli araç kullanmadan tek dosyalı gerçek `pati_v01.glb` varlığına paketlendi. Ücretsiz QA; GLB parçaları, tampon sınırları, 12 PBR malzeme, 59 düğüm, 12 mesh, artan zaman anahtarları ve normalize quaternionları denetler.
- İkinci teknik turda ortak küre geometrisine 551 UV koordinatı eklendi; alın, göz ve tasma yerleşimi düzeltildi. 41.856 baytlık `pati_v02.glb`, 49 parçalı eklemli model ve yedi klip içerir. Pilot sırasıyla v02 GLB, v01 GLB ve kaynak glTF yedeklerini kullanır.
- Yıka, Besle ve Sev adımlarında hareketli sünger, havuç ve kalp gösterilir; bakım animasyonları dinlenme pozuna yumuşak geçer. Ses yalnız cihazdaki yerel Türkçe sesi kullanır; ağ, hesap, çocuk verisi veya ücretli varlık yoktur.
- `tools/pati-test.mjs` ile 420 karakter pozu ve 270 eşya karesi; `tools/validate-pati-asset.mjs` ile GLB/PBR/animasyon yapısı doğrulandı. Blender 5.3.1 önizlemesi yapıldı. GitHub Actions yeniden üretim ve byte-byte eşleşmeyi zorunlu tutar.
- Altı uzman kapısı: özgün 3D/PBR yapı, animasyon kanalları, cezasız bakım akışı, yerel ses ve mobil dosya bütçesi PASS. **Profesyonel sanat ve rig kapısı AÇIK:** modellerde skin tabanlı yumuşak deformasyon veya tek tek kürk telleri yoktur; onaylı stüdyo Pati kalitesine ulaşıldığı iddia edilmez.
- Bu turda `tools/pati-mobile-qa.mjs` eklendi ve `npm run test:pati` içine bağlandı: viewport/safe-area, azaltılmış hareket, 68px bakım ve 48px köşe dokunma hedefleri, klavye yolu, canlı yönerge etiketi, izleme kodu yokluğu ve çalışma zamanı harici ağ çağrısı yokluğu statik olarak PASS. Bu, gerçek iPhone/Android FPS veya görsel testi yerine geçmez.
- Aynı QA zincirine `tools/pati-bundle-budget.mjs` eklendi: v02 GLB `128 KiB`, ağsız gömülü pilot HTML `900 KiB` bütçeleri ve CDN yokluğu deterministik olarak kontrol ediliyor. Bu bir gerçek cihaz bellek/FPS ölçümü değildir; yalnızca paket regresyon kapısıdır.
- Telif/provenance ve ikili bütünlük için `docs/licenses/PATI-SHA256.json` ile v01/v02 byte boyutu ve SHA-256 manifesti eklendi; `tools/pati-integrity.mjs` bunu `npm run test:pati` içinde doğruluyor.
- Bakım salonu eylem sözleşmesi `tools/pati-runtime-contract.mjs` ile sabitlendi: Yıka→Wash, Besle→Feed, Sev→Pet, Kutla→Celebrate; düğme, klavye ve `aria-pressed` bağlantıları regresyonda yakalanıyor.
- Mevcut ada kapsamını korumak için `npm run test:extended` eklendi ve CI'a bağlandı: safari görevleri, koy/bay tekne pozları ve yerel Türkçe/İngilizce ses fallback-mute akışı birlikte doğrulanıyor. Bu testler gerçek Safari/Android cihaz ölçümü değildir.
- Sonraki adım: Blender veya lisanslı/yetkili üretim yolu ile düzgün topoloji/UV, kısa peluş kürk, göz-kulak-kuyruk iskeleti ve yumuşak ağırlıklar; ardından iPhone/Android gerçek render ve FPS testi.

## 29 Aralık 2026 • Doğrulama özeti • BLOKE (üretim aracı/cihaz erişimi)
- Son doğrulanmış PR başı `07b46a8` için GLB, mobil paket, bütünlük, bakım animasyon sözleşmesi ve genişletilmiş ada/ses regresyonları PASS; GitHub Actions #52402553171 başarılı.
- Profesyonel skin rig/kürk deformasyonu ve gerçek iPhone/Android ölçümü bu bulut ortamında yetkili Blender/cihaz erişimi olmadığı için üretilmedi. Teknik prototip final sanat varlığı olarak işaretlenmedi; sonraki adım yetkili modelleme ve gerçek cihaz QA erişimi sağlandığında açılacak.
- 29 Aralık 03:53 kontrolü: `main` hâlâ `baeee1e` ve PR #9 başı `dbd2236`; dal `main`den 10 commit ileride, geride değil. Yeni açık issue veya CI başarısızlığı yok; bu nedenle yeni test edilmemiş GLB eklenmedi.
- 29 Aralık 04:47 kontrolü: `main` değişmedi; PR #9 başı `06449d1`, dal `main`den 11 commit ileride. Açık P0/P1 issue’lar ve profesyonel rig/gerçek cihaz engeli aynı; yeni varlık üretilmedi.
- 29 Aralık 05:54 kontrolü: `main` yine `baeee1e`; PR #9 başı `69da137`, dal 12 commit ileride ve geride değil. Açık issue seti değişmedi; yetkili modelleme/gerçek cihaz erişimi olmadan yeni varlık eklenmedi.

## 1 Ocak 2027 • Pati v03 kulak deformasyonu
- 7928737 üzerinden ayrı dal. Özgün v02 modelindeki iç ve dış kulaklara ağırlıklı kemik bağları eklendi. Göz kırpma dışında altı klipte kulak ucu esniyor. Gövde ve kürk için tam iskelet çalışması sürüyor.
- npm run pati:pack, npm run test:pati ve npm run test:extended geçti. Three.js ile 2204 noktanın dinlenme pozu önceki sürümle karşılaştırıldı. Blender model önizlemesi alındı. GLB 102952 bayt, çevrimdışı HTML 835335 bayt.
- Gerçek cihaz FPS ve dokunma testi henüz yok. Canlıya alınmadı.

- 1 Ocak 2027 doğrulaması: PR #10 taslak olarak açıldı; GitHub Actions #53134525153 tüm GLB yeniden üretim, v03 kulak/skin regresyonu, ağsız pilot ve genişletilmiş ada/ses testlerini başarıyla tamamladı. PR #9’dan ayrı tutuluyor; kuyruk/gövde ve gerçek cihaz QA açık.

- 1 Ocak 2027 • v03 performans ölçüm ekranı: `?perf=1` ile yalnız yerel FPS/ms gösteren, veri göndermeyen HUD eklendi; fiziksel cihaz yerine tarayıcı üzerinde gözlemlenebilir ölçüm sağlar. `main` ve PR #9 korunur; PR #10 dalında test ediliyor.

- Performans HUD regresyonu düzeltildi ve tekrar doğrulandı: PR #10 başı `b22c1e4`, GitHub Actions #53140630336 başarılı. `?perf=1` yalnız yerel FPS/ms gösterir; ağ/telemetri yoktur.

- 1 Ocak 2027 • Kuyruk/gövde regresyon sözleşmesi: `tools/pati-tail-body-test.mjs` artık v03’te BodyRig/TailRig varlığını ve ilgili kliplerde canlı scale/rotation kanalını CI’da denetliyor. Bu node deformasyonu için ilerleme kapısıdır; skin tabanlı kuyruk/gövde ağırlıkları hâlâ sonraki üretim işidir.

- 1 Ocak 2027 • Kutla etkileşimi düzeltildi: bakım prop katmanına üç 3D yıldız eklendi; `tools/pati-test.mjs` artık wash/feed/love/party dört objeyi ve 360 kareyi denetliyor. Kutla, yalnızca ses/animasyon değil görünür bir bakım salonu objesi de üretir.
