# METE’NİN KEŞİF ADASI — PROFESYONEL 3D GÖRSEL ÜRETİM OPERASYONU
Tarih: 28 Aralık 2026 | Statü: Başlatıldı, ilk 2.5D görsel prototip testte

## Nihai ürün hedefi
Onaylanan 28 Aralık dört açılı Pati ve 12 hayvan/8 araç/6 dünya konsept sayfasındaki premium, yumuşak tüylü, canlı, sıcak, ışıklı ve özgün 3D çizgi film estetiği. Bütün karakterler, araçlar, nesneler, oyun düğmeleri ve ortamlar tek sanat dilinde kalacak. Lingokids bir kalite/ergonomi referansı; marka veya karakter kopyalanmayacak.

## Sıralı ve doğrulanabilir üretim adımları

### 1. Görsel tasarım sistemi (S0)
- [x] Kullanıcının premium 3D sanat yönü onaylandı.
- [x] 12 hayvan, 8 araç ve 6 dünya için kaynak konsept koleksiyonu hazırlandı.
- [x] İlk çevrimdışı **premium 2.5D görsel etkileşim pilotu**: köpek bakım oyunu, 4 etkileşim, yıldız ve 3 koleksiyon sekmesi. ZIP konuşmada sağlandı, henüz GitHub’a görsel dosyaları yüklenmedi.
- [ ] Hayvan, araç ve mekânların ayrı şeffaf katmanlı oyun varlıklarına çevrilmesi; kırpılmış pano görselleri yalnızca konsept önizlemesidir.

### 2. Pati tam kaliteli 3D üretimi (S1) — ÖNCELİK
- [ ] Onaylı 4-açı Pati temel alınarak karakter modelleme (Blender / lisanslı Tripo veya Meshy).
- [ ] Game-ready GLB, düzgün topology, UV, fur shading, göz-kulak-kuyruk rigging.
- [ ] Idle/Blink/Happy/Wash/Feed/Pet/Celebrate isimli 7 hareket.
- [ ] Lisans kayıtlı gerçek model, dosya boyutu ve mobil bellek ölçümleri.
- [ ] Ayrı `pilot-3d/` sahnesine entegrasyon, Safari + Android test.
- [ ] Kullanıcıyla referans görüntü kalitesi karşılaştırması ve onay.

### 3. Profesyonel hayvan bakım oyunu (S2)
- [ ] Tam ekran salon, kamera, parlak malzemeler, oyuncaklar, köpük, havlu.
- [ ] Gözler, yüz ifadeleri, doğal ağız hareketi, animasyon geçişleri.
- [ ] Çocuğun parmak hareketiyle temizlik/besleme/sevme, yumuşak olumlu geri bildirim.
- [ ] Türkçe rehber ses, dengeli gerçek SFX, sessiz kullanım, tekrarlama.

### 4. Üretim ölçekleme (S3)
- [ ] 12 hayvan karakteri: ayrı model, rig, en az 4 temel hareket.
- [ ] 8 araç: teker/rotor/pervane animasyonu, oyuncak tarzı yumuşak yüzeyler.
- [ ] 6 dünya: ada, bakım salonu, çiftlik, orman, deniz, klinik.
- [ ] İlgili sürükle-bırak objeleri ve oyun etkileşimleri.
- [ ] Her yeni varlık görsel kalite, mobil performans ve lisans kapılarından geçer.

### 5. Çocuk gelişimi, QA ve yayın (S4)
- [ ] Tek adımlı Türkçe yönergeler, 64+ px dokunma, yanlış denemede ceza yok.
- [ ] Ebeveyn kontrolü ve çocuk verisi toplamama.
- [ ] iPhone Safari, Android Chrome ve masaüstünde gerçek cihaz testi.
- [ ] 30 FPS alt sınır hedefi, 60 FPS tercih, gerçek ölçüm; asset optimizasyonu.
- [ ] Ana oyunun regresyon testleri ve staging'den production'a kontrollü yayın.

## Kullanıcıya düşecek adımlar
1. Bu konuşmadaki `mete-premium-gorsel-pilot.zip` paketini indirip aç; `index.html`'e çift tıkla ve 4 bakım düğmesini dene. *Bu kullanıcı testidir, 3D modelin bittiği anlamına gelmez.*
2. Beğendiğin sanat yönü zaten onaylı olduğu için ek estetik onayı istemiyoruz; ancak referanstan sapma varsa görseli bildir.
3. Ücretli 3D modeller zorunlu hâle gelirse önceden net araç, ücret, kullanım lisansı ve tek tıklık onay adımı paylaşılacak. Üyelik/kredi satın alma ve 3. taraf hesap bağlantısı önceden onay alınmadan yapılmayacak.
4. Nihai sürüm için iPhone/Android testinde kolaylık, ses ve çocuk deneyimi onayı verilecek.

## Kod ve varlık kuralları
- Mevcut `app.js` büyük ve canlı; elle değişiklik yerine `src/` kaynaklarından build ve test.
- GitHub dalı / PR, sürüm kaydı, görsel-önce-sonra ve mobil test kanıtı olmadan yayına geçme.
- Eski `burhan-kar/kids-oyun` deposuna asla dokunma.
- Konsept JPG/WEBP, gerçek GLB, canlandırılmış 3D ve 2.5D tasarım birbirine karıştırılmayacak.
- Pilot ZIP = üretilmiş somut dosya; **GitHub deposuna henüz binary asset yüklenmiş değildir**.
- Ücretli iş ve dış hesapların yetkisi genel talimattan türetilemez; ayrı gerekli yetkilendirme ve hesap bağlantıları gerekir.

## Teknik engel / çözüm
GitHub metin dosyaları mevcut bağlantıyla doğrudan kaydedilebilir; konuşmada üretilen yerel görsellerin GitHub'a ikili dosya olarak aktarılması için uygun yükleme yolu veya yetkili çalışma ortamı gerekir. Asset paketini ayrı saklayıp doğrudan test etmek, sonra `premium-pilot/` klasörüne kontrollü aktarmak tercih ediliyor.

## Durum raporu standardı
Yalnız 3 kısa bölüm: **Tamamlandı** / **Şu anki engel** / **Sonraki adım**. Tamamlandı ifadesi yalnız doğrulanmış ürün için.
