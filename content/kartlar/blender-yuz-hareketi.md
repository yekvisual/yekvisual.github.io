---
baslik: "Blender'da yüzü oynat, Seedance seni oynatsın"
ozet: "Gri bir mankenin yüzünü Blender'da noktalarla oynattık, Seedance 2.6 aynı mimikleri gerçek yüze yaptırdı. Blender dosyaları, hazır hareket videosu ve promptlar indirilebilir."
ikon: 😜
sira: 21
zorluk: orta
kategori: video
araclar: [seedance]
etiketler: [blender, mimik, yüz animasyonu, seedance 2.6, hareket referansı, nano banana, prompt, reels]
gorsel: ./medya/blender-yuz-hareketi.webp
---

## Bu iş nasıl çalışıyor?

Yapay zekâya "önce sol kaşını kaldır, sonra göz kırp" diye yazmak çoğu zaman yetmiyor. Bu yüzden mimikleri önce Blender'da gri bir mankene yaptırdık. Seedance 2.6 bu videoyu hareket örneği olarak aldı ve aynı mimikleri portredeki kişiye uyguladı. Sonucu [Reels'te](https://www.instagram.com/reel/Dhk-yIUIs8D/) izleyebilirsiniz.

![Üstte Blender'daki gri manken, altta aynı mimikleri yapan gerçek yüz](./medya/blender-yuz-hareketi/02-karsilastirma.webp)

**Paketi indirin:** [Blender dosyaları, hareket videosu ve promptlar (ZIP, 30 MB)](/indir/blender-yuz-hareketi.zip)

**Yalnız rehber:** [Blender yüz hareketi rehberi (PDF)](/indir/blender-yuz-hareketi.pdf)

ZIP telefonda açılmayabilir; bilgisayardan indirin.

| Dosya | Ne işe yarar |
|---|---|
| `3_referans_seedance_20sn.mp4` | Seedance'e yüklenen temiz hareket videosu |
| `7_blender_video_sahnesi.blend` | Videodaki hareketin kayıtlı olduğu sahne |
| `8_blender_elle_oynat.blend` | Kendi hareketinizi kaydetmek için |
| `2_blender_imlecli_ust.mp4` | Videonun üst yarısı, noktalar ve imleç görünür |
| `promptlar.txt` | Bütün promptlar |

**Kısa yol:** Blender'a hiç girmeden de yapabilirsiniz. 2. adımdan başlayın ve paketteki hazır hareket videosunu kullanın.

## 1. Mankenin yüzünü oynatın

![Mankenin yüzündeki 20 kontrol noktası](./medya/blender-yuz-hareketi/01-noktalar.webp)

Her nokta yüzün bir yerini oynatıyor. Örneğin 4 ve 5 kaşı kaldırıyor, 13 ve 14 gülümsetiyor, 17 çeneyi açıyor, 15 dili çıkarıyor. 20 noktanın tam listesi PDF'te.

Dosyalar [Blender](https://www.blender.org) 5.3 ile kaydedildi. Daha eski sürümde veri kaybı uyarısı çıkabilir.

1. `8_blender_elle_oynat.blend` dosyasını açın.
2. 20 saniye için zaman çizelgesindeki **End** değerine 600 yazın.
3. Düz yüzle başlamak için **Shift + Sol ok** ile başa dönün, **A** ile hepsini seçin, **Alt + G** basın.
4. **Space**'e basın ve çizgi ilerlerken noktaları sürükleyin. Bitince yine **Space**.
5. **Numpad 0** ile kamera görünümüne geçin ve sağ üstteki **Overlays** düğmesini kapatın. Seedance'e giden videoda nokta ve çizgi görünmesin.
6. Kayıt yerini ve video biçimini seçin, **View** menüsünden **Render Playblast** ile videoyu alın.

Bir seferde tek yeri oynatın ve hareketlerin arasında kısa bekleyin. Sonuç daha doğal duruyor.

## 2. Portrenizi üretin

Tam karşıdan, göz hizasında, yaklaşık 1,5 metreden bir fotoğraf çekin. Ağzınız kapalı, ışık önden ve yumuşak olsun. Nano Banana'ya (örneğin [Google Flow](https://flow.google.com)) referans olarak yükleyin, oranı 1:1 seçin.

```text
Use the person in the uploaded photo. Keep his face exactly the same: same facial features, face shape, skin tone, hair, facial hair and age. Do not beautify, slim or change his face.

Ultra-realistic studio portrait of him, perfectly front-facing, head straight, looking directly into the camera, neutral relaxed expression, mouth closed, eyes fully open. Framing: head, neck, both full shoulders and upper chest visible, body centered and symmetrical, shoulders level and relaxed, arms down, a little empty space above the hair, shoulders almost reaching the left and right edges of the frame. Both ears visible, nothing covering the face, no glasses, no hat.

He wears a plain fitted black crew-neck t-shirt so the shoulder line is clearly visible. Soft even frontal studio lighting with gentle shadows under the jaw. Plain seamless pale blue-grey background. 85mm lens, sharp focus, natural skin texture with real pores, photorealistic, high detail. No text, no logo, no other people.
```

Prompt bir erkeğe göre yazıldı; **him, his, he** sözcüklerini kendinize göre değiştirin. Yüz benzemiyorsa devam etmeyin, şunu yazıp yeniden üretin:

```text
The face does not match. Keep the exact face from the uploaded photo.
```

## 3. Seedance ile hareketi aktarın

Portreyi görsel, `3_referans_seedance_20sn.mp4` dosyasını video olarak yükleyin. Süre 20 saniye, oran 1:1. `@Image1` ve `@Video1` sizde başka görünüyorsa dosyalarınızın adıyla değiştirin.

```text
@Image1 is the character. @Video1 is the motion reference.

Animate the man from @Image1 so he performs exactly the same facial expressions, eye movements, head turns and shoulder movements as the grey figure in @Video1, with the same timing and the same screen direction. Keep his identity, face, hair, skin, clothes, framing, lighting and background exactly as in @Image1. One continuous 20-second shot.

Timeline ("left" and "right" mean the left and right side of the screen):
0-1s: neutral face, then the left eyebrow lifts.
1-2.5s: both mouth corners rise together into a wide symmetrical closed-mouth smile, then he winks with the right eye.
2.5-5s: still smiling, he turns his head right, then left, then back to center.
5-7s: he raises and lowers the right shoulder, then raises and lowers the left shoulder.
7-8.5s: the eyebrow comes down and the smile fades to neutral.
8.5-10.5s: only his eyes look right, then left, then back to the camera.
10.5-12.5s: his jaw drops open, he sticks his tongue out and moves it right, then left, then center.
12.5-14s: with the tongue still out he goes cross-eyed, then his eyes return to normal.
14-15s: the tongue goes back in and the mouth closes.
15-16s: both mouth corners rise together into a wide symmetrical closed-mouth smile.
16-17.5s: he turns his head left and winks with the left eye.
17.5-19s: he turns his head right, then back to center.
19-20s: he winks with the right eye and ends smiling at the camera.

Only the described part moves at each moment, the rest of the body stays still. The mouth stays symmetrical. Tongue and teeth look real and anatomically correct. Realistic skin folds and muscle movement, the fabric follows the shoulders naturally. Locked-off static camera, head, both shoulders and upper chest always in frame. No morphing, no identity change, no grey 3D figure, no text, no cuts, no music.
```

Kendi hareketinizi kaydettiyseniz **Timeline** bölümünü kendi sıranıza göre yeniden yazın.

**Bizde ne oldu?** Model omuzların sırasını değiştirdi ve ilk göz kırpmada iki gözü birden kapattı. Yeniden üretmek yerine Blender'daki hareketi sonuca uydurduk. Videodaki imleci de sonradan ekledik.

### 20 saniye kabul edilmezse

Hareket videosunu 8,5. saniyede ikiye bölün ve iki parçada da aynı portreyi kullanın.

**Parça A (0–8,5 sn):**

```text
@Image1 is the character. @Video1 is the motion reference.

Animate the man from @Image1 so he performs exactly the same facial expressions, head turns and shoulder movements as the grey figure in @Video1, with the same timing and the same screen direction. Keep his identity, face, hair, skin, clothes, framing, lighting and background exactly as in @Image1.

Motion in order: he starts neutral; the eyebrow on the left side of the screen lifts; both mouth corners rise together into a wide symmetrical closed-mouth smile; he winks with the eye on the right side of the screen; still smiling, he turns his head to the right side of the screen, then to the left, then back to center; he raises the shoulder on the right side of the screen and lowers it; he raises the other shoulder and lowers it; the eyebrow comes down; the smile fades and he ends neutral, facing the camera.

Only the described part moves at each moment, the rest of the body stays still. The mouth stays symmetrical. Realistic skin folds and muscle movement, the fabric follows the shoulders naturally. Locked-off static camera, head, both shoulders and upper chest always in frame. No morphing, no identity change, no grey 3D figure, no text, no cuts, no music.
```

**Parça B (8,5–20 sn):**

```text
@Image1 is the character. @Video1 is the motion reference.

Animate the man from @Image1 so he performs exactly the same facial expressions, eye movements and head turns as the grey figure in @Video1, with the same timing and the same screen direction. Keep his identity, face, hair, skin, clothes, framing, lighting and background exactly as in @Image1.

Motion in order: he starts neutral; only his eyes look to the right side of the screen, then to the left, then back to the camera; his jaw drops open; he sticks his tongue out and moves it to the right side of the screen, then to the left, then center; with the tongue out he goes cross-eyed for a moment, then his eyes return to normal; the tongue goes back in and the mouth closes; both mouth corners rise together into a wide symmetrical closed-mouth smile; he turns his head to the left side of the screen and winks with the eye on the left side of the screen; he turns his head to the right, then back to center; he winks with the eye on the right side of the screen and ends smiling at the camera.

Only the described part moves at each moment, the rest of the body stays still. The mouth stays symmetrical. Tongue and teeth look real and anatomically correct. Realistic skin folds and muscle movement. Locked-off static camera, head, both shoulders and upper chest always in frame. No morphing, no identity change, no grey 3D figure, no text, no cuts, no music.
```

## 4. İki videoyu alt alta koyun

1080×1920, 24 fps bir proje açın. Üste Blender videosunu, alta Seedance sonucunu koyun. İkisi de aynı karede başlasın, başların tepesi iki yarıda aynı yükseklikte dursun. Premiere için ölçek ve konum değerleri PDF'te.

### Sonuç istediğiniz gibi değilse

| Sorun | Çözüm |
|---|---|
| Videoda gri manken ya da nokta görünüyor | İmleçli videoyu değil, temiz olanı (3) yüklediğinizden emin olun |
| Yüz size benzemiyor | Önce portreyi düzeltin |
| Göz ya da omuz ters tarafta oynuyor | Promptta "left side of the screen" gibi ekran yönünü yazın |
| Omuzlar kesiliyor | Portreyi omuzlar tam görünecek şekilde yeniden üretin |

**Yalnız kendi yüzünüzle:** Başka birinin fotoğrafını kullanacaksanız önce iznini alın.

Kendi videonuzu yaparsanız Instagram'da [@yekvisual](https://www.instagram.com/yekvisual/)'ı etiketleyin, görelim.
