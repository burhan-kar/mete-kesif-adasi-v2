# METE'NİN MACERA ADASI — 3D GÖRSEL ÜRETİM KATALOĞU
Tarih: 28 Aralık 2026. Sürüm: v1.0. Referans: kullanıcının onayladığı **Pati dört-açı stüdyo karakter görseli**.

## Kesin görsel sanat kararı
Tüm hayvan, araç, yiyecek, oyuncak, mekân, simge ve düğmeler **aynı sıcak, premium 3D çizgi film evreninde** üretilecek. Daha önceki basit emoji/SVG temsilleri nihai varlık olarak kabul edilmeyecek. Referans Pati'nin büyük kehribar gözleri, peluş gibi sıcak altın tüyleri, krem göğsü/patileri, turkuaz dikişli tasması ve mercan kalp rozeti. Bu referans tasarımın ayırt edici özellikleri aynen korunacak. Lingokids varlıklarının aynısı yapılmayacak: özgün marka, karakter ve oyun dünyası kullanılacak.

### Teknik zorunluluk
Üretilen 2D konsept görselleri ***oynanan gerçek 3D GLB modeli değildir***. Her varlık `concept` -> `approved` -> `game-ready` -> `integrated` -> `mobile-tested` durumlarından geçecek. 3D varlıklar birer ayrı ve optimizasyonlu GLB/GLTF; 2D arayüz varlıkları arka planı temizlenmiş WebP/PNG atlası olacak. Her dosyada kaynak, üretim aracı ve lisans kaydedilecek.

## A — Hayvanlar / 12 temel oyun karakteri
`models/` klasöründe mevcut ID'lere uyumlu tutulacak. Tüm hayvanlar 3/4 önden oyun içi pozu, önden, yandan, arkadan ortografik model sheet ve **idle/blink/happy/talk** hareketlerine sahip olacak.

| ID | Tasarım tanımı | Durum |
|---|---|---|
| kopek | **Pati**: Altın tüy, krem göğüs, turkuaz tasma, mercan kalp | REFERANS ONAYLI; profesyonel GLB henüz yok |
| kedi | Mercan-turuncu tekir, krem patiler, sıcak kehribar gözler | KONSEPT BEKLİYOR |
| inek | Beyaz-krem, yumuşak kömür renk lekeler, pembe burun | KONSEPT BEKLİYOR |
| koyun | Krem yün kabarcıkları, pastel pembe burun, minik tırnak | KONSEPT BEKLİYOR |
| aslan | Bal rengi gövde, yumuşak portakal renk yele, korkutmayan ifade | KONSEPT BEKLİYOR |
| ayı | Bal kahve oyuncak ayı, yuvarlak yanak, minik kahverengi burun | KONSEPT BEKLİYOR |
| fil | Pastel açık gri-mavi, pembe kulak içi, kısa kıvrımlı hortum | KONSEPT BEKLİYOR |
| tavsan | **Pamuk**: Beyaz peluş, uzun pembemsi kulak, mercan burun | KONSEPT BEKLİYOR |
| kurbaga | Çimen yeşili, büyük yuvarlak altın göz, yumuşak karın | KONSEPT BEKLİYOR |
| ordek | Güneş sarısı, turuncu gaga, inci siyah parlak gözler | KONSEPT BEKLİYOR |
| maymun | Sıcak kahverengi, krem yüz, kıvrımlı kuyruk | KONSEPT BEKLİYOR |
| panda | Krem beyaz yün, çikolata siyah yuvarlak lekeler | KONSEPT BEKLİYOR |

Ek dünya maskotları: `findik-tilki` turuncu, `mavi-yunus` turkuaz, `pofi` rehber. Karakterler aynı ışık ve malzeme standartlarını paylaşır.

## B — Araçlar / mevcut sekiz araç oyunu
Her araç ayrı 3D model (araç gövde+jant+ışık+cam katmanları), 3/4 açı, ön/yan/arka referans; sürüş ve duruş animasyonu; uygun çocuk dostu ses.

1. `araba` — mercan-kırmızı yuvarlak oyuncak araba, turkuaz cam, krem ön tampon.
2. `otobus` — güneş sarısı okul otobüsü, büyük yuvarlak cam, eğlenceli teker.
3. `itfaiye` — sıcak kırmızı itfaiye aracı, yumuşak plastik merdiven, mavi ışık.
4. `ucak` — inci beyaz turkuaz detaylı oyuncak uçak, yumuşak kanatlar.
5. `gemi` — kırmızı-krem tekne, yuvarlak güverte, açık mavi pencere.
6. `tren` — yeşil-turkuaz küçük lokomotif, yuvarlak baca, pastel vagon.
7. `bisiklet` — lavanta-koral bisiklet, kalın güvenli teker, yumuşak sele.
8. `helikopter` — gök mavi helikopter, yuvarlak kabin, yumuşak oyuncak rotoru.

## C — Nesne ve etkileşim setleri
**Hayvan bakım:** sünger, sabun köpüğü, havlu, fırça, mama, havuç, top, oyuncak kemik, pati kupası, yıldız.
**Çiftlik:** ağaç, saman balyası, çit, süt kovası, yemlik, kırmızı ahır, elma.
**Orman:** çam, meşe, mantar, çiçek, kelebek, tohum, kozalak, yuvarlak kaya, ahşap yön tabelası.
**Deniz:** mercan, deniz yıldızı, deniz kabuğu, baloncuk, küçük tekne, yosun, kum kalesi.
**Veteriner:** stetoskop, bandaj, oyuncak termometre, bakım çantası, minik yatak, temiz fırça.
**Diğer 15+ oyun:** meyve, geometrik şekiller, renkli balonlar, yapboz parçası, hafıza kartı, ksilofon, harf blokları, hava durumu simgeleri, kıyafetler, çıkartmalar.

## D — Beş yüksek kaliteli sahne
`island-main` 3D ada (merkez); `pet-care` sıcak krem/turkuaz salon; `farm` çimen ve kırmızı ahır; `forest` aydınlık büyülü orman; `ocean` tropik su altı; `vet` pastel klinik. Her sahne için ön/arka plan, yürünebilir bölge, etkileşim noktaları ve mobil kamera testi.

## Üretim aşamaları
1. **S0 Tasarım:** Onaylı Pati'ye bağlı 12 hayvan + 8 araç + nesne/küçük dünyalar için konsept sayfaları. Aynı aydınlatma, ölçek ve malzeme.
2. **S1 Ayrıştırma:** Her görseli ayrı yüksek çözünürlüklü asset + şeffaf arka plan olarak hazırlama. Gerekenlerde sprite atlası.
3. **S2 3D dönüşüm:** Gerçek indirilebilir GLB, materyal/UV/topoloji/rig/klip; profesyonel kalite kontrolü.
4. **S3 Sahneye alma:** Ana uygulamanın `src/` kaynaklarından aşamalı entegre etme; `app.js` yalnızca build ile oluşturulacak.
5. **S4 Cihaz QA:** 60 fps hedefi, 30 fps alt sınır, mobil dokunma, çocuk kullanım testi, lisans envanteri.

## Uygulama kuralları
- Onaylı Pati tasarımından sapma yok.
- İnsanların, ünlü markaların veya mevcut uygulamaların telifli karakterlerini kopyalama yok.
- 2D görseli 'gerçek 3D' diye adlandırma yok.
- Mevcut ana oyun ve eski `burhan-kar/kids-oyun` projesi bozulmayacak.
- Açık kalan işlerin tamamı `URETIM-TAKIBI.md` ve GitHub issue'larında izlenecek.
