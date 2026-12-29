---
baslik: "Atkıdan göze, tek çekim: Blender previz ve Seedance 2.6"
ozet: "Kamera atkının ucundan başlayıp göz bebeğine giriyor. Kamera yolunu Blender'da gri bir sahnede kurduk, Seedance 2.6 gerçek görüntüye çevirdi. Adımlar, ayarlar, maliyet ve promptlar. PDF olarak da indirilebilir."
ikon: 👁️
sira: 20
zorluk: orta
kategori: video
araclar: [seedance]
etiketler: [blender, previz, seedance 2.6, luma, kamera hareketi, makro, tek çekim, nano banana 3, claude, prompt, reels]
gorsel: ./medya/atkidan-goze.webp
---

## Bu iş nasıl çalışıyor?

Yapay zekâya kamera hareketini yazıyla anlatmak zor. Bu yüzden hareketi önce 3B'de, gri ve kaba bir sahnede çektik. Yapay zekâ yalnız bu çekimi gerçek görüntüye çevirdi. Bu gri ön çekime **previz** deniyor.

| Ne | Neyi belirliyor |
|---|---|
| Previz videosu | Kameranın yolu, hızı, göz kırpma anı |
| Fotoğraflar | Yüz, kıyafet, ışık |
| Prompt | Doku: yün, cilt, sakal, göz |

Sonucu [Reels'te](https://www.instagram.com/reel/Dhh3sonhyYQ/) izleyebilirsiniz.

**PDF olarak indirin:** [Atkıdan göze, tek çekim rehberi (PDF)](/indir/atkidan-goze.pdf)

**Kullandıklarımız:** [Google Flow](https://flow.google.com)'da Nano Banana 3 (ana kare), [Blender](https://www.blender.org) (previz, ücretsiz), [Luma](https://lumalabs.ai)'da Seedance 2.6 (video), After Effects (ekran düzeni). Düzeni bildiğiniz başka bir kurgu programında da yapabilirsiniz.

## 1. Ana kareyi üretin

![Ana kare: koyu zeminde krem atkılı, yuvarlak gözlüklü adam](./medya/atkidan-goze/01-ana-kare.webp)

Üç gerçek fotoğrafınızı verin: önden, yarım yandan ve profilden. Filtresiz ve net olsunlar. Köşeli parantezleri kendinize göre değiştirin.

```text
Photorealistic studio portrait of the exact person in the attached photos (same person seen from the front, three-quarter and profile). Keep their identity precisely: face shape, nose, lips, eyebrows, skin tone, [hair, beard, glasses]. Take only the person from the photos, not the clothes or background. They sit upright on a simple dark wooden chair, facing the camera, calm neutral expression, mouth closed, looking straight into the lens. They wear [a thick chunky-knit charcoal wool sweater and a large cream coarse-woven wool scarf wrapped loosely in deep folds, with visible weave and tiny loose fibres]. Framing: chest up, head large in the frame, whole hair and both shoulders visible. Plain very dark brown, almost black background. Soft warm key light from the left, small window reflection in the eyes, no glare on the glasses. Natural unretouched skin with real pores, 85mm lens, everything on the face in sharp focus, muted earthy colours. No text, no other people.
```

Çıkan kareyi gerçek fotoğrafınızla yan yana koyun. Yüz benzemiyorsa devam etmeyin, yeniden üretin. Gözlük takıyorsanız camında yansıma olmayan kareyi seçin.

## 2. Kameranın yolunu çizin

![Kameranın yolu: atkının ucundan başlayıp göz bebeğinde biten sarı çizgi](./medya/atkidan-goze/02-rota.webp)

Yolu fotoğrafın üzerine çizin. Bir dokudan başlayın, yüze tırmanın, tek bir noktada bitirin. Son nokta göz bebeği olunca video kendiliğinden siyaha kapanıyor.

| Saniye | Previzdeki kamera hareketi |
|---|---|
| 0–5 | Atkının ucunda, ipliklerin dibinden yukarı |
| 5–9 | Yana yatıp iki kat arasındaki kıvrıma girer |
| 9–12 | Kıvrımı izleyip boynun yanına dolaşır |
| 12–15 | Atkının kenarını aşar, çene görünür |
| 15–20 | Çene, sakal, dudak |
| 20–23 | Bıyık ve burun |
| 23–26 | Gözlüğün altından camın arkasına geçer |
| 26–30 | Göz kırpılır, kamera göz bebeğine girer |

Luma'da Seedance 2.6 Modify tek seferde en çok 30 saniye alıyor. Rotayı bu süreye sığdırın.

## 3. Gri previzi hazırlayın

Previzin güzel olması gerekmiyor. Kafa, saç, gözlük ve atkı için kaba şekiller yeter. Önemli olan kameranın doğru yerden geçmesi.

- 16:9, saniyede 24 kare, toplam 720 kare.
- Kamera tek ve kesintisiz olsun, yüzeye çok yakın gezsin.
- Kamera hiçbir yüzeyin içinden geçmesin. İlk denememizde gözlük çerçevesinden geçti ve görüntü kesme gibi sıçradı.
- Göz kapağını previzde kapatın. Yapay zekâ kırpmayı bu ana oturtuyor.
- Render'dan önce videoyu bir kez baştan sona izleyin.

**Blender bilmiyorsanız:** Biz sahneyi Claude'u Blender'a bağlayıp kurdurduk. Şu istekle başlayabilirsiniz:

```text
Blender'da gri, kaba bir previz kur: omuzlardan yukarı bir insan kafası, [saç, sakal, yuvarlak gözlük] ve boynunda kalın örgü atkı. Ekteki fotoğrafı oran için kullan. Tek kamera, 30 saniye, 24 fps, 1280x720. Kamera şu yolu izlesin: [durak tablosu]. Kamera yüzeylere çok yakın gezsin ama hiçbirinin içine girmesin; bunu her karede ölç. 26. saniyede göz bir kez kırpılsın, son karede kamera göz bebeğinde olsun. Önce her duraktan bir kare göster, onaylayınca render al.
```

## 4. Seedance 2.6 ile gerçek görüntüye çevirin

![Solda Blender previzi, sağda aynı saniyede Seedance 2.6 sonucu](./medya/atkidan-goze/03-previz-ve-sonuc.webp)

Solda Blender, sağda aynı saniyede Seedance. Yüzde hareket previze çok yakın. Atkıda ise model daha geniş çerçeveledi.

Luma'da panoya bir **Modify Video** düğümü ekleyin ve model olarak Seedance 2.6'yı seçin.

| Ayar | Değer |
|---|---|
| Kaynak video | 30 saniyelik previz |
| 1. görsel | Ana kare |
| 2–5. görseller | Gerçek fotoğraflarınız: önden, alttan, profilden, saç arkadan |
| Çözünürlük | Önce 720p. Dikey videoda yarım ekran için yeterli |
| Enhance | Kapalı. Promptu değiştirmesin |

### Kullandığımız prompt

```text
Turn the grey 3D previz in the source video into photorealistic live-action macro footage. Keep the source camera path, framing, camera roll, speed and timing exactly, frame by frame. One continuous take: no cuts, no fades, no added moves.

The man is the one in the images. Image 1 sets his look, clothes, scarf and lighting. Images 2 to 5 show his real face, low angle, profile and hair. Ignore the clothes, background and purple lens reflections in images 2 to 5.

Sequence: for the first half the camera stays on his cream wool scarf. It climbs the hanging end just above the yarns, tilts and slides into the deep fold between two layers, follows the fold around the side of his neck, then rises over the top edge. His neck and jaw appear. The camera moves up through his short black beard, past his lips and moustache and the side of his nose. It slips under the lower rim of his thin round black glasses, between the clear lens and his cheek, and reaches his dark brown eye. He blinks once, exactly when the source eyelid closes. The camera then pushes straight into the pupil until the frame is completely black.

Scarf detail: real coarse handwoven wool. Each yarn is twisted from many fine fibres, with soft fuzz, small irregularities and a few loose frayed threads. Soft and matte, never smooth tubes, rope or plastic.

Face detail: real skin with visible pores, fine vellus hair and slight natural oil. Beard hairs are fine, tapered and separate, never thick wires. Natural lip texture. Wet eye surface, detailed iris fibres, real eyelashes. He wears a charcoal knitted wool sweater.

Look: 100mm macro lens feel, shallow depth of field, soft warm key light from the left, near-black brown background. Natural colour, subtle film grain.

He stays still and calm, mouth closed. No grey clay, no smoothed skin, no text, no logos, no other people.
```

### Ne kadar tutar?

Aralık 2026'da [Luma'nın fiyat sayfasında](https://lumalabs.ai/pricing) saniyesi 720p için 100, 1080p için 242 krediydi. 30 saniye yaklaşık 3.000 ya da 7.260 kredi eder. Fiyat değişebilir; üretmeden önce Create düğmesindeki rakama bakın.

Emin değilseniz previzin en zor 5–10 saniyesini kesip önce onu deneyin. Bu çekimde en zor yer burun, gözlük ve göz arası.

**Yalnız kendi yüzünüzle:** Başka birinin fotoğrafını kullanacaksanız önce iznini alın.

## Promptu kendinize uyarlayın

- **The man, his, he:** size uyan sözcüklerle değiştirin.
- **Sequence:** kendi duraklarınızı previzdeki sırayla yazın.
- **Scarf detail:** atkı yerine ne varsa onun dokusunu anlatın.
- **Face detail:** sakalınız, gözlüğünüz yoksa o cümleleri silin. Göz renginizi yazın.
- **Look:** ana karenizdeki ışığın yönünü ve zemini yazın.

### Sonuç istediğiniz gibi değilse

| Sorun | Deneyebileceğiniz |
|---|---|
| Kamera previzden sapıyor | Başa ekleyin: `The source video is a strict camera guide. Match every frame.` |
| Sakal tel gibi | Ekleyin: `Replace every modelled strand with real, much finer human hair.` |
| Yüz size benzemiyor | Önce daha net, yakın yüz fotoğrafları ekleyin. Promptu sonra değiştirin. |
| Gözlükte renkli yansıma | Gerçek fotoğrafları yansımasız çekin. Bizim videoda mor yansıma böyle kaldı. |

Bu ek cümleler öneri. Bu videoda ihtiyaç olmadığı için denemedik.

## 5. Sesi ve düzeni ekleyin

Dikey 1080×1920 ekranda üstte sonuç, altta fotoğraf ve previz var. İzleyen, hareketin nereden geldiğini aynı anda görüyor.

- **Kalp atışı:** seyrek başlar, göze yaklaştıkça sıklaşır.
- **Atkı:** kısık kumaş hışırtısı.
- **Göz kırpma:** tek bir tık. O sırada kalp atışını susturun.

Kendi videonuzu yaparsanız Instagram'da [@yekvisual](https://www.instagram.com/yekvisual/)'ı etiketleyin, görelim.
