---
baslik: "Vivix W1.2 ile çektiğiniz videoyu düzenlemek: deneme kredisi, ayarlar, promptlar"
ozet: "Kendi çekiminizi referans verip arka planı, kıyafeti, ışığı değiştirin; konuşmanız ve hareketiniz aynı kalsın. Deneme kredisinin nasıl alındığı, resmi fiyat tablosu, kullandığımız promptların tam metni ve yüzünüz değişirse ne yapacağınız. PDF olarak da indirilebilir."
ikon: 🎭
sira: 15
zorluk: yeni
kategori: video
araclar: [seedance]
etiketler: [vivix, vivix w1.2, magi-2, seedance, videodan videoya, video düzenleme, referans video, prompt, deneme kredisi, reels]
gorsel: ./medya/vivix-video-duzenleme.webp
---

## Ne bu?

Vivix W1.2, Vivix'in video modeli. 24 Kasım 2026'da çıkan 1.2 sürümüyle 1080p ve 1440p (2K) üretebiliyor; referans video özelliği bir önceki sürümle, 6 Kasım'da geldi. Bu sayfada onu **videodan videoya** kullandık: kendi çekimimizi referans video olarak verdik, neyin değişeceğini promptla yazdık.

İki iş yaptık:

- [MAGI-2 rehberindeki](/bilmeniz-gerekenler/magi-2-video-duzenleme/) altı düzenlemeyi (mekân, hava, kıyafet, efekt, ışık, nesne) aynı kliplerle Vivix'te de ürettik. [Kıyas videosunda](/gundem/2026/12/vivix-w1-2-kiyas/) üstte Vivix, ortada MAGI-2, altta Seedance 2.5 duruyor. Videoyu [Instagram'da](https://www.instagram.com/reel/DgpzNZgSwWn/) da izleyebilirsiniz.
- Aynı videonun açılış ve kapanışındaki konuşmayı da Vivix'ten geçirdik. Açılışta arka plan ve kıyafet sekiz saniyede altı kez değişiyor; kapanışta yalnız arka plan değişiyor.

Vivix kliplerinin hepsini deneme kredisiyle, ödeme yapmadan ürettik.

**PDF olarak indirin:** [Vivix W1.2 rehberi (PDF)](/indir/vivix-video-duzenleme.pdf)

![Aynı klip, üç model. Her karede üstte Vivix W1.2, ortada MAGI-2, altta Seedance 2.5: solda efekt ekleme, sağda nesne ekleme](./medya/vivix-video-duzenleme/uc-model.webp)

## Ücretsiz nasıl denenir?

1. [platform.vivix.ai](https://platform.vivix.ai) adresinde hesap açın.
2. Girişten sonra çıkan kısa formu doldurun. Formu doldurunca hesabımıza **480 kredi** tanımlandı (7 Aralık 2026).
3. Video üretim ekranında klibinizi referans video olarak yükleyin, aşağıdaki promptlardan birini yapıştırın; süreyi, oranı ve çözünürlüğü seçin.
4. Her üretimden sonra kalan kredinize bakın; bir klibin kaç kredi düşürdüğünü ilk denemede görürsünüz.

Deneme kredisinin miktarı Vivix'in resmi sayfalarında yazmıyor. Sizde farklı çıkabilir ya da uygulama sona erebilir; bu sayfadaki 480 rakamı yalnız bizim hesabımızda gördüğümüz.

## Kredi neye yetiyor?

Vivix'te her üretim iki kalemden oluşuyor: üretilen videonun saniyesi ve referans verdiyseniz referans ücreti. 1 kredi 0,003 dolar. Aşağıdaki rakamlar Vivix'in belgesinden (7 Aralık 2026); belge bunları "sınırlı süreli Kara Cuma indirimi" olarak veriyor.

| Çıktı çözünürlüğü | Üretilen her saniye | Referans videonun her saniyesi |
|---|---|---|
| 720p | ≈1,7 kredi ($0,005) | 20 kredi ($0,06) |
| 1080p | ≈3,3 kredi ($0,010) | 30 kredi ($0,09) |
| 1440p (2K) | 5 kredi ($0,015) | 40 kredi ($0,12) |

- Tablo en ucuz model olan standart **Vivix W1.2** için. Auto, Fast ve Ultra Fast modelleri aynı kaliteyi daha hızlı ve daha pahalı üretiyor.
- Referans görsel eklerseniz istek başına 5 kredi daha düşüyor (5 görsele kadar).
- Referans ücreti, kaynak videonuzun değil **çıktının** çözünürlüğüne göre hesaplanıyor.

Kendi videonuzu düzenletirken asıl kalem referans ücreti. 4 saniyelik bir klibi referans verip 5 saniye ürettiğinizde belgeye göre 720p'de yaklaşık 88, 1080p'de yaklaşık 137, 1440p'de 185 kredi düşüyor. Krediyi idareli kullanmak için denemeleri 720p'de yapıp tutan promptu yüksek çözünürlükte üretebilirsiniz.

Referans vermeden, yazıdan ya da görselden üretim çok daha ucuz: 1080p'de 5 saniye yaklaşık 17 kredi.

Kredi bitince en küçük paket 9,90 dolar: 3.300 kredi, bir yıl geçerli.

## Sınırlar

- **Referans video:** mp4, mov ya da webm. Her biri en fazla 20 MB ve 15 saniye; birden çok video verirseniz toplamı en fazla 20 saniye. En fazla 4 video.
- **Referans görsel:** jpg, png, webp ya da heic. Her biri en fazla 10 MB, en fazla 8 görsel.
- **Süre:** 5 ile 15 saniye arası, tam saniye. 5 saniyeden kısa bir plan gerekiyorsa fazlasını kurguda kırpın.
- **Çözünürlük:** 720p, 1080p ya da 1440p.
- Referans video ve referans görsel birlikte verilebiliyor. İkisi de "ilk kare" ya da "son kare" görseliyle birlikte kullanılamıyor.

## Klibi hazırlamak

- Klibi 20 MB'ın altına indirin. Bizim 8 saniyelik, 1440×2560, H.264 klibimiz 10,7 MB tuttu.
- Sözün başındaki ve sonundaki boşluğu kırpın. Referansın her saniyesi ücretli.
- Kadrajı ve rengi yüklemeden önce bitirin. Vivix kadrajı ve kamera hareketini referanstan alıyor.
- Altı düzenlemenin kaynağı sabit kamerayla, açılış ve kapanış elde kamerayla çekildi; ikisinde de kullanılabilir sonuç aldık.

## Altı düzenleme: "yalnız şunu değiştir" kalıbı

Ayarlar: referans olarak 4 saniyelik yatay klip, süre 5 saniye, çözünürlük 1080p.

Kıyafet klibinin ilk denemesinde Vivix yalnız kıyafeti değil kişiyi de değiştirdi. Bunun üzerine "Edit this video. Change only…" diye başlayan, neyin değişeceğini sayıp kişiye dokunulmamasını açıkça söyleyen kalıba geçtik. Mekân ve hava kliplerinde [MAGI-2 rehberindeki](/bilmeniz-gerekenler/magi-2-video-duzenleme/) sahil ve kar promptlarını küçük farklarla kullandık; diğer dördü için yazdığımız promptlar şunlar.

### Kıyafet: takım elbise

```text
Edit this video. Change only two things: replace his clothes with a black tailored suit, white shirt and black tie, and replace the background with a public restroom (white tiled walls, sinks and mirrors, toilet stall doors, fluorescent light). Do not change the person: keep his face, head, hair, glasses, beard, skin and identity exactly as in the original video. Keep his hands, gestures, lip movements and timing unchanged. Keep the camera and framing unchanged.
```

### Efekt: köy avlusu ve tavuklar

```text
Edit this video. Change only the background: replace it with a rural village farmyard with old stone houses, a wooden fence and hay bales. In the background behind him, chickens explode one after another into bursts of white feathers flying through the air, starting in the very first second and continuing until the end. Do not change the person: keep his face, head, hair, glasses, beard, clothes, skin and identity exactly as in the original video. Keep his hands, gestures, lip movements and timing unchanged. Keep the camera, framing and the wooden table unchanged.
```

### Işık: gece stüdyosu

```text
Edit this video. Change only the lighting and the background: replace the background with a YouTuber's home studio (dark wall with purple and blue RGB LED strips, shelves with small decor), and relight him with a soft studio key light on his face and a subtle purple rim light on his hair and shoulders. Do not change the person: keep his face, head, hair, glasses, beard, clothes, skin and identity exactly as in the original video. Keep his hands, gestures, lip movements and timing unchanged. Keep the camera, framing and the wooden table unchanged.
```

### Nesne: elde şiş, konak

```text
Edit this video. Change only two things: replace the pencil in his hand with a wooden skewer of grilled meat kebab, held the same way and moving with his hand, and replace the background with the interior of a luxurious old mansion (high ceilings, crystal chandelier, wood panelled walls, oil paintings, warm golden light). Do not change the person: keep his face, head, hair, glasses, beard, clothes, skin and identity exactly as in the original video. Keep his hands, gestures, lip movements and timing unchanged. Keep the camera, framing and the wooden table unchanged.
```

Kendinize uyarlarken "Change only…" cümlesini ve "the wooden table" kısmını değiştirin, gerisini aynen bırakın.

## Açılış: mekân ve kıyafet durmadan değişsin

Ayarlar: referans olarak 8 saniyelik dikey klip, süre 8 saniye, 9:16, 1440p.

Burada amaç tersiydi: yapay zekâ olduğu belli olsun, hiçbir şey yerinde durmasın. Video bir kadınla açılıyor, kadın ilk saniyede bize dönüşüyor; ardından altı mekân ve altı kostüm birbirine eriyerek geçiyor. Konuşmanın zamanlaması referanstaki gibi kaldı.

![Açılış klibinden altı kare: dondurucu reyonu, Roma arenası, çamaşır makinesi, dinozorlu orman, uzay gemisi, haber stüdyosu](./medya/vivix-video-duzenleme/acilis-6-mekan.webp)

```text
Use Video 1 as the performance and camera reference. Keep its exact framing (vertical medium shot, seated person facing the camera, hands clasped in the lap), its handheld camera movement, and every head movement, facial expression, blink and lip movement, frame for frame, so the original speech stays in sync. The person never stops talking to the camera.

Everything else is replaced and never stays still. The original room must never appear. The background and the outfit keep melting and morphing into the next one in a fluid, clearly AI-generated, dreamlike way; no hard cuts, each scene liquefies into the next. Photorealistic textures, playful surreal mood.

Character: the video opens on a woman in her thirties with long dark hair, performing the same movements. Within the first second her face and body morph smoothly into the man from Video 1 (short beard, dark hair tied back, round glasses) and he stays himself until the end. His face and identity stay consistent; only his clothes, glasses and wristwatch change with each place.

Sequence, about 1.3 seconds each:
1. A supermarket frozen-food aisle between glowing freezers. The woman wears a huge puffer parka and ski goggles; she morphs into the man while frost drifts in the air.
2. The sand floor of a roaring Roman arena. He wears gladiator armor, bronze-rimmed round glasses and a leather wrist guard with a tiny sundial.
3. Inside a giant spinning washing machine drum full of foam and floating socks. He wears a white bathrobe, swimming goggles and a rubber-duck wristwatch.
4. A misty prehistoric jungle with dinosaurs walking behind him. He wears a safari explorer outfit, round tortoiseshell glasses and a brass compass on his wrist.
5. The bridge of a spaceship with stars streaking past the windows. He wears a sleek space uniform, a transparent visor and a glowing holographic wrist display.
6. A 1980s television news studio with retro monitors and a wall of clocks. He wears a wide-shouldered suit, oversized aviator glasses and a gold digital watch. Hold this final scene to the last frame.

No text, captions, logos or watermarks.
```

İlk çıktıda altı mekânın hepsi geldi. Tutmayan iki yer:

- Uzay sahnesinde "şeffaf vizör" yerine yüzü tamamen kapatan bir kask üretti.
- "No text" dememize rağmen haber stüdyosunun arka planında anlamsız yazılar çıktı.

Kendi videonuzda sahne listesini değiştirin. Sahne başına süreyi cümle aralarınıza göre ayarlarsanız geçişler söze oturuyor.

## Kapanış: yalnız arka plan

Ayarlar: referans olarak 5 saniyelik dikey klip ve aynı klipten alınmış bir kare (referans görsel), süre 5 saniye, 9:16, 1440p.

En zoru bu oldu. Üç deneme yaptık:

1. Kişiyi tarif edip "aynı kalsın" dedik. Saç, kazak ve gözlük değişti.
2. "Edit this video. Change only the background…" kalıbını denedik. Yatay kliplerde işe yarayan kalıp burada yetmedi, kişi yine değişti.
3. Klibin bir karesini **referans görsel** olarak ekledik ve promptta "Image 1 kişiyi gösteriyor, Video 1 onun performansı" dedik. Yüz, saç ve gözlük aynı kaldı.

![Solda kaynak klip, sağda Vivix çıktısı: arka plan deniz kenarında bir terasa dönmüş, kişi aynı](./medya/vivix-video-duzenleme/kapanis-once-sonra.webp)

```text
Image 1 shows the man. Video 1 is his performance.

Recreate Video 1 with exactly the same man as in Image 1. He must look identical to Image 1 in every frame: the same face, the same dark hair pulled back, the same round black glasses, the same short beard, the same beige knit sweater over a white t-shirt, the same black watch, hands clasped in his lap. Do not restyle, beautify or redesign him. Do not change his hair, glasses, clothes, age or body.

Follow Video 1 frame for frame: the same framing and distance, the same head movements, facial expressions, blinks and lip movements, the same timing, the same slight camera movement.

Change only the background behind him: instead of the grey wall, a quiet wooden terrace by a calm sea under a soft overcast sky, slightly out of focus. Keep the light on him exactly as it is in Video 1: soft, even and neutral. The background stays the same for the whole clip.

No other people, no added objects, no text or logos.
```

Sonuç birebir değil: kazağın düğmeli yakası düz yakaya döndü, yakadaki mikrofon kayboldu. İlk promptta gün batımı ışığı istemiştik; bu promptta kişinin üstündeki ışığın da değişmemesini yazdık.

Kendinize uyarlarken ikinci paragraftaki görünüş listesini kendi görünüşünüzle, son paragraftaki arka planı istediğiniz yerle değiştirin.

## Kurguda bilmeniz gerekenler

- **Kare hızı:** Vivix çıktıları 24 kare/saniye geldi. Çekiminiz 25 ya da 30 kare ise kurguda süreyi koruyarak dönüştürün; hızlandırıp yavaşlatmayın.
- **Süre:** Çıktı istenenden bir kare uzun geldi (8 saniye yerine 8,04).
- **Ses:** Açılış ve kapanış çıktılarındaki ses, referans klibin sesiyle aynıydı ve ilk kareden hizalıydı (ölçtük: kayma en çok 0,02 saniye). Biz yine de kurguda kameranın kendi ses kaydını kullandık.
- **Dudak uyumu:** Altı düzenlemenin üçünde (kıyafet, efekt, nesne) çıktının sesi kaynakla zayıf eşleşti. Bu kliplerde dudak uyumunu gözle kontrol edin.
- **Hareket:** Nesne klibinde el hareketi kaynaktan farklı çıktı; şişi kameraya doğru uzatıyor.
- **Mekân:** Hava klibinde kar yağdırdı ama arkadaki park yerinde kaldı; promptta karlı bir Alaska ormanı yazıyordu.

## Denemediklerimiz

Vivix'in ses referansı, ilk kare ve son kare özelliklerini ve hızlı modellerini denemedik. Her promptu birkaç kez üretip karşılaştırmadık; yukarıdaki sonuçlar tek tek denemelerin sonucu.
