# Pati 3D pilot — teknik kontrol (2026-12-28)

## Yayın konumu
- `/pilot-3d/index.html` ve `/pilot-3d/pati.js` yeni bağımsız sayfada.
- Ana `index.html`, `app.js`, `style.css`, var olan Macera Adası oyunları DEĞİŞTİRİLMEDİ.
- Sahne: Three.js r187, WebGLRenderer, dinamik ışık ve gölge, gerçek 3D geometri. 
- Karakter: çok parçalı **prosedürel 3D referans modeli** (henüz profesyonel GLB/rigli karakter değil).
- Görevler: sünger, havuç, sevgi, kutlama. Sürükle-bırak ve düğme+karaktere dokunma; üç bakım görevi sonrası yıldız.
- Geri bildirim: Web Audio sentetik jingle, isteğe bağlı Türkçe SpeechSynthesis (cihazda ses varsa), sessize alma; kayıt localStorage.
- `?model=assets/characters/pati/pati_v01.glb` gibi göreli yol parametresiyle GLTFLoader destekli harici GLB deneme yuvası vardır; bu GLB depoya **henüz eklenmedi**.
- Bu kod, gerçek 3D render ve tepkisel hareketler içerir fakat **sinematik/üretim kalitesi teyit edilmemiştir**.

## Doğrulama
- [x] GitHub'a pilot HTML ve JS yazıldı, commit SHA'lar kaydedildi.
- [x] JavaScript statik V8 sentaks kontrolü tamamlandı (import satırları ayrıştırılarak).
- [x] Etkileşim ve ses bileşenleri kaynak dosyada kontrol edildi.
- [ ] Github Pages yayın URL'si gerçek tarayıcıda açılarak denetlendi (Web aracı erişim vermedi).
- [ ] Dokunmatik, sürükleme ve 3D kare hızı gerçek Android/iOS cihazda denetlendi.
- [ ] Profesyonel GLB karakter, rig ve animasyon kayıtları eklendi.
- [ ] Karakter tasarımının onaylı çok açılı referansı depoya kondu.
- [ ] Ses telaffuzu çocukla ve ebeveynle test edildi.

## Mobil test senaryosu
1. `https://burhan-kar.github.io/mete-kesif-adasi-v2/pilot-3d/` açılır.
2. Yıka düğmesine dokun, köpeğe dokun; mesaj ve köpük animasyonunu doğrula.
3. Havuç düğmesini köpeğin üstüne sürükleyip bırak; feed tepkisini doğrula.
4. Sev'e dokun ve köpeğe dokun; kalp tepkisi.
5. Kutla — yıldızın 1 arttığını; yeniden açınca saklandığını doğrula.
6. Ses kapalıyken oyun sessiz; yönerge tuşunu tekrar dene.
7. Yatay-dikey ekranda 3D canvas kırpılmadan göründüğünü doğrula.
8. WebGL desteklenmeyen cihazda anlamlı geri dönüş metni görünmeli.

## İleriki model entegrasyonu
Önce tek bir özgün karakterin 4-açı konsept referansı onaylanmalı. Sonra lisanslı Meshy/Tripo çıktı GLB dosyası Blender'da kalite/rig kontrollerinden geçmeli. GLB animasyon klip isimleri `Idle`, `Wash`, `Feed`, `Pet`, `Celebrate` olarak sabitlenmeli ve pilot ile test edilmeli.

## Uyarılar
Gerçek cihaz ve render testi geçmeden 'tamamlandı', 'mobil optimize' veya 'Lingokids kalitesinde' denmez. Ücretli abonelik açılmadı.
