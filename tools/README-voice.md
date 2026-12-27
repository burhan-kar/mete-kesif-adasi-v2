# Seslendirme boru hattı

Pofi'nin konuşması, cihazın robotik sesi yerine önceden üretilmiş kliplerle çalışır.

## Nasıl çalışır

1. **Cümle toplama** — `node tools/collect-lines.mjs <çıktı.json> <tur>`
   15 oyunu otomatik oynatır, Türkçe ve İngilizce modda seslendirilen her cümleyi
   yakalar ve benzersiz liste çıkarır.
2. **Seslendirme** — `node tools/render-voice.mjs <lines.json> [tr-sesi] [en-sesi]`
   Her cümleyi `tools/tts.py` ile sese çevirir, cilalar ve `voice/<anahtar>.mp3`
   olarak yazar. Listede olmayan eski klipler silinir, `voice/index.json` güncellenir.
3. **Çalma** — `src/core/voice.js` cümlenin anahtarını hesaplar; klip varsa onu çalar,
   yoksa cihazın konuşma sentezine düşer. Yani eksik klip oyunu bozmaz.

## Güncel ses: Chatterbox Multilingual

Klipler artık [Chatterbox Multilingual](https://github.com/resemble-ai/chatterbox)
(Resemble AI, **MIT lisansı**) ile Mac'te yerel olarak üretilir. Ayar: "neşeli"
(exaggeration 0.8, cfg_weight 0.35). Çıktılara Resemble'ın duyulmayan PerTh filigranı gömülüdür.

Oyun konuşmayı **cümle sonlarından böler** (`splitSentences` in `src/core/voice.js`):
"Bu inek. Koyunu bul!" iki klip olur. Böylece aynı cümleler her birleşimde yeniden kullanılır.

```
# 1) Cümleleri topla (oyun yerelde açık olmalı; CHROME=1 kurulu Chrome'u kullanır)
CHROME=1 BASE=http://localhost:8080/ node tools/collect-lines.mjs /tmp/lines.json 10
# 2) Cümle sonlarından böl, oyunla aynı anahtarları üret
node tools/split-lines.mjs /tmp/lines.json > /tmp/liste.json
# 3) Seslendir (var olan wav'lar atlanır; yarıda kalırsa yeniden çalıştır)
~/.macera-tts/bin/python -I tools/tts_chatterbox.py /tmp/liste.json /tmp/wav
# 4) Cilala ve voice/ klasörüne yerleştir (listede olmayan eski klipler silinir)
node tools/install-voice.mjs /tmp/liste.json /tmp/wav
```

Kurulum (bir kez): `brew install python@3.11`, sonra
`python3.11 -m venv ~/.macera-tts && ~/.macera-tts/bin/pip install chatterbox-tts "setuptools<81"`.
Model ilk çalıştırmada Hugging Face'ten iner (~3 GB). Tek sesli harfler ("a!") modelde hata
verdiği için tekrarlı söyletilip `install-voice.mjs` tarafından ilk söylenişte kesilir.

## Eski boru hattı: tools/tts.py (MBROLA)

Aşağıdaki MBROLA yolu yedek olarak duruyor; MBROLA sesleri ticari olmayan kullanım içindir.

`espeak-ng` metni fonem, süre ve perde eğrisine çevirir; betik bunları MBROLA
veritabanının fonem setine eşler, perdeyi çocuk oyununa uygun şekilde yükseltir
ve canlandırır. Sesi `mbrola` üretir — bu, gerçek insan kaydından alınmış diphone
parçalarını birleştirerek konuşma oluşturur.

Sesler: `tr-kadin` (tr2), `tr-erkek` (tr1), `en-kadin` (us2), `en-erkek` (us1).

Gereken paketler: `espeak-ng mbrola mbrola-tr1 mbrola-tr2 mbrola-us1 mbrola-us2`

## Lisans notu

MBROLA ses veritabanları **ticari olmayan** kullanım için ücretsizdir. Kişisel/aile
kullanımı uygundur; uygulama mağazasında ücretli yayın planlanırsa sesler
değiştirilmelidir (ör. ebeveynin kendi kaydı).
