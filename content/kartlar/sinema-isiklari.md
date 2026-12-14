---
baslik: "13 sinema ışığı: tek fotoğrafa yapay zekâyla ışık vermek"
ozet: "Rembrandt'tan mum ışığına 13 ışık. Her biri ne anlatır, ne zaman kullanılır, evde nasıl kurulur ve videoda kullandığımız promptlar. Hangi ışık kaç denemede tuttu, yüzü nasıl koruduk. PDF olarak da indirilebilir."
ikon: 💡
sira: 18
zorluk: orta
kategori: gorsel
araclar: [nano-banana]
etiketler: [ışık, aydınlatma, sinema ışığı, rembrandt, low key, kontur ışığı, nano banana pro, magnific, heygen, prompt, portre, yeniden aydınlatma]
gorsel: ./medya/sinema-isiklari.webp
---

## Ne bu?

[Reels'te](https://www.instagram.com/reel/Dg7pfGBzbPO/) aynı kişiyi, aynı koltukta 20 saniyede 13 farklı sinema ışığıyla gösterdik. Bu sayfada her ışığın ne anlattığını, ne zaman kullanılacağını, evde nasıl kurulacağını ve videoda kullandığımız promptu bulacaksınız. On bir ışıkta prompt birebir; Rembrandt ile Youtuber ışığının asıl promptu kayıtlı değildi, onları görselden yeniden yazdık. Hangi ışığın kaç denemede tuttuğunu da yazdık.

**PDF olarak indirin:** [13 sinema ışığı rehberi (PDF)](/indir/13-sinema-isigi.pdf)

## Nasıl yaptık?

![Kaynak fotoğraf: atölyede deri koltukta oturan adam, düz gün ışığı](./medya/sinema-isiklari/00-kaynak-fotograf.webp)

- **Kaynak:** Yukarıdaki tek fotoğraf. 13 ışığın hepsi bu kareden üretildi.
- **Araç ve model:** [Magnific](https://www.magnific.com)'in Spaces bölümünde, orada "Google Nano Banana Pro" adıyla geçen modelle. Ayarlar: 16:9, 2K (2752 × 1536). Relax modunda ürettik; bu modda kredi harcanmadı.
- **Hareket:** Görseller [HeyGen](https://www.heygen.com)'de konuşan videoya çevrildi.
- **Promptlardaki @img etiketleri:** `@img1` kaynak fotoğraf. `@img2` ve `@img3` kişinin iki gerçek yüz fotoğrafı; bunlar kimlik referansı, model yüzü bunlara bakarak koruyor. Kendi fotoğrafınızla denerken bu ikisinin yerine kendi iki yüz fotoğrafınızı koyun.
- **Başka yerde denemek:** Aynı promptları [Google Flow](https://flow.google.com)'daki Nano Banana 3'te de deneyebilirsiniz; abonelik olmadan günde 20 görsel ([nasıl girilir](/bilmeniz-gerekenler/nano-banana-3/)). Orada @img etiketleri yok: görselleri sırayla ekleyip promptta "birinci görsel", "ikinci görsel" diye yazın. Biz Flow'da denemedik.
- Promptlar İngilizce; Türkçe yazsanız bile ışık adlarını ("Rembrandt lighting", "rim light") İngilizce bırakın, sinema ve fotoğrafta yerleşik terimler.

## 13 ışık

Videodaki sırayla. Her ışıkta önce ne olduğu, sonra evde nasıl kurulacağı, en altta da kullandığımız prompt.

### 1. Rembrandt

*İngilizce: Rembrandt lighting*

![Rembrandt](./medya/sinema-isiklari/01-rembrandt.webp)

Tek ışık, yüze 45 derece yandan ve biraz yukarıdan, sıcak. Yüzün bir yarısı aydınlık; gölgede kalan yanakta küçük bir ışık üçgeni oluşuyor. Adını, portrelerinde bu ışığı kullanan ressam Rembrandt'tan alıyor.

**Ne zaman:** Ciddi, derin, sinematik bir portre. Röportaj ve belgesel yüzleri.

**Evde:** Tek lambayı yüzünüzün 45 derece yanına, baş hizasının biraz üstüne koyun. Diğer ışıkları kapatın; gölgedeki yanakta üçgeni görene kadar lambayı kaydırın.

**Denemede:** Bu görselin asıl promptu kayıtlı değil. Aşağıdaki prompt, görsele bakılarak sonradan yeniden yazıldı; birebir değil ve henüz denenmedi. Kaç denemede tuttuğu da kayıtlı değil. Model üçgeni çoğu zaman silik bırakıyor; net olsun istiyorsanız "the triangle must be clearly visible" ekleyin.

Referans: yalnız kaynak fotoğraf (@img1).

```text
Edit @img1. Keep the man exactly the same: his exact face, identity, calm neutral expression, round black glasses, short beard and hair, his exact outfit (open dark olive-green overshirt, beige t-shirt, dark brown corduroy trousers, brown leather boots), his exact sitting pose with hands on the armrests, the cognac leather armchair, the wooden side table with two books and the analog camera, the full-body framing and the straight-on eye-level camera angle. Do not change or beautify his face. REMBRANDT LIGHT: same atelier, but the daylight is gone; the window is dim and dark grey and the room falls into warm, deep brown shadow. The only light is one warm, soft key light placed about 45 degrees to the viewer's left and above his head, out of frame. It lights the viewer's-left side of his face, forehead and beard; the viewer's-right side of his face falls into shadow, except for a small, clear triangle of light on that cheek just under the eye, between the shadow of the nose and the shadow of the cheekbone. The nose casts its shadow down toward the viewer's right. The same light falls on the front of the overshirt, his hands, knees and the leather armchair, and fades off toward the walls and corners. No fill light, no rim light, no colour gels. Warm, painterly old-master contrast, realistic photograph, natural skin texture.
```

### 2. Low key

*İngilizce: Low-key lighting*

![Low key](./medya/sinema-isiklari/02-low-key.webp)

Kadrajın çoğu karanlık; yalnız yüz ve gövdenin bir kısmı yumuşak tek bir ışıkla aydınlık. Atölye tamamen kaybolmuş, zemin kapkara. Gizem ve ağırbaşlılık.

**Ne zaman:** Gerilim, film noir, ağırbaşlı bir tanıtım.

**Evde:** Karanlık bir oda, tek ışık ve koyu bir zemin. Işığı yüze yakın tutun ki zemine yayılmasın.

**Denemede:** İlk denemede tuttu.

Referans: yalnız kaynak fotoğraf (@img1).

```text
Edit @img1. Keep the man exactly the same: his exact face, identity, calm neutral expression, round black glasses, short beard and hair, his exact outfit (open dark olive-green overshirt, beige t-shirt, dark brown corduroy trousers, brown leather boots), his exact sitting pose with hands on the armrests, the cognac leather armchair, the wooden side table with two books and the analog camera, the full-body framing and the straight-on eye-level camera angle. Do not change or beautify his face. LOW KEY: remove the atelier completely; the window, walls, canvases and floor disappear into a seamless pure black studio background. The only light is one large soft key light from about 30 degrees to the viewer's left and slightly above, gently sculpting his face, glasses, beard, the overshirt and the leather armchair with soft gradual shadows, falling off fast so his lower legs, the side table and the floor fade smoothly into black. No fill, no rim, no colour. About 80 percent of the frame is deep shadow. Elegant low-key studio portrait, realistic photograph, natural skin texture.
```

### 3. Tepe ışığı

*İngilizce: Top light / overhead light*

![Tepe ışığı](./medya/sinema-isiklari/03-tepe.webp)

Işık tam tepeden iniyor. Alın, burun ve omuzlar parlıyor, göz çukurları gölgede kalıyor. Sert, sorgu odası havası.

**Ne zaman:** Gerilim, yalnızlık, sorgu sahnesi.

**Evde:** Tavan lambasının tam altına geçin, diğer ışıkları kapatın.

**Denemede:** Üç turda tuttu. İlk turda model gözlüğü güneş gözlüğüne, saçı griye çevirdi; "clear prescription glasses, never sunglasses" eklenince düzeldi. Bu kez yerde yuvarlak bir ışık halkası çıktı; onu da açıkça yasaklayınca tuttu.

Referans: kaynak fotoğraf (@img1) + iki kimlik fotoğrafı (@img2, @img3).

```text
Edit @img1. Identity references: @img2 and @img3 are real photos of this exact man; his face must match them exactly, with CLEAR transparent round black-framed glasses (never sunglasses) and dark hair. Relighting only: same outfit, pose, armchair, side table, books, camera, framing and camera angle. TOP LIGHT, interrogation look. The room is dark. One hard light hangs directly above his head, out of frame above the top edge (no lamp visible). It lights the top of his head, hair, forehead, the bridge of the nose, cheekbones, shoulders, the tops of his knees and his hands from above; his eye sockets fall into deep shadow under the brows (eyes still visible through clear glasses), a shadow under the nose and under the chin on the neck. IMPORTANT: there is NO round circle or pool of light on the floor, no spotlight ellipse anywhere; the floor and the background fade smoothly into darkness. Realistic cinematic film still, natural skin texture.
```

### 4. Pencere ışığı

*İngilizce: Window light*

![Pencere ışığı](./medya/sinema-isiklari/04-pencere.webp)

Yandaki büyük pencereden gelen yumuşak, bulutlu gün ışığı. Gölgeler yumuşak, ten doğal. En kolay ve en çok işe yarayan ışık.

**Ne zaman:** Doğal portre, konuşmalı video, ürün çekimi.

**Evde:** Pencereye yan dönün. Güneş doğrudan vuruyorsa tül perde ışığı yumuşatır.

**Denemede:** İlk denemede tuttu.

Referans: yalnız kaynak fotoğraf (@img1).

```text
Edit @img1. Keep the man exactly the same: his exact face, identity, calm neutral expression, round black glasses, short beard and hair, his exact outfit (open dark olive-green overshirt, beige t-shirt, dark brown corduroy trousers, brown leather boots), his exact sitting pose with hands on the armrests, the cognac leather armchair, the wooden side table with two books and the analog camera, the full-body framing and the straight-on eye-level camera angle. Do not change or beautify his face. WINDOW LIGHT: same atelier. The only light is soft, diffused overcast daylight from the tall window on the viewer's left. It wraps gently around the viewer's left side of his face, glasses, beard and overshirt with a smooth soft gradient into gentle shadow on the viewer's right side of his face and the side table. No direct sun, no hard shadows, no orange tones, no lamps. The back wall is lighter near the window and darker toward the right. Calm, painterly Vermeer mood. Realistic photograph, natural skin texture.
```

### 5. Ayrık ışık

*İngilizce: Split lighting*

![Ayrık ışık](./medya/sinema-isiklari/05-ayrik.webp)

Işık tam yandan, 90 dereceden geliyor. Yüz ortadan ikiye bölünüyor: bir yarısı aydınlık, öbür yarısı karanlık. İkilik, sır, iç çatışma.

**Ne zaman:** Gizemli bir karakter, sert bir tanıtım, "iki yüzlü" bir hikâye.

**Evde:** Lambayı tam yanınıza, yüz hizasına koyun; burnunuzun ortası ışıkla gölgenin sınırı olsun.

**Denemede:** Model için en zor ışık buydu, üç turda tuttu. Işık tek taraftan geldiği hâlde öbür taraf aydınlık kaldı; sert çizgili deneme de dijital efekt gibi göründü. Işığın kaynağı (ayaklı lamba) kadraja konunca inandırıcı oldu.

Referans: kaynak fotoğraf (@img1) + iki kimlik fotoğrafı (@img2, @img3).

```text
Edit @img1. Identity references: @img2 and @img3 are real photos of this exact man; his face must match them exactly, with clear round black-framed glasses. Relighting only: same outfit, pose, armchair, side table, books, camera, framing and camera angle. Natural, believable SPLIT LIGHT from a real practical lamp, photographed like a real night photo, not a digital effect. It is evening, the window is dark. Add an old brass floor lamp with a warm fabric shade standing on the floor right beside the armchair on the viewer's left, its shade at the height of his head, switched on and visible in the frame. This lamp is the only light in the room. Because it is directly to his side, it lights the side of his face that faces it (viewer's left) with warm tungsten light; the light wraps naturally around the curves of his face and the shadow side (viewer's right) falls off gradually into darkness, following the real shape of the nose, cheekbone, lips and chin, with a soft natural transition, not a straight hard line. The nose casts a natural shadow across the far cheek. His body, shoulders and the armchair are lit in the same way from the left with realistic light falloff: brighter near the lamp, darker farther away. The lamp also throws a warm glow on the wall and floor around it, and the right side of the room fades naturally into deep shadow. Realistic film photograph, natural skin texture, physically correct light.
```

### 6. Kontur

*İngilizce: Rim light / backlight*

![Kontur](./medya/sinema-isiklari/06-kontur.webp)

Işık arkadan geliyor; saçın, omuzların ve koltuğun kenarı ince, parlak bir çizgiyle ayrılıyor. Kişiyi zeminden koparır, derinlik verir.

**Ne zaman:** Karanlık zeminde kişiyi öne çıkarmak, kahraman girişi, müzik videosu.

**Evde:** Lambayı arkanıza, kameradan görünmeyecek bir yere koyun. Önden çok hafif bir ışık yüzün kaybolmasını önler.

**Denemede:** İlk denemede tuttu.

Referans: yalnız kaynak fotoğraf (@img1).

```text
Edit @img1. Keep the man exactly the same: his exact face, identity, calm neutral expression, round black glasses, short beard and hair, his exact outfit (open dark olive-green overshirt, beige t-shirt, dark brown corduroy trousers, brown leather boots), his exact sitting pose with hands on the armrests, the cognac leather armchair, the wooden side table with two books and the analog camera, the full-body framing and the straight-on eye-level camera angle. Do not change or beautify his face. Relight only. RIM LIGHT: turn off the daylight and all front light; the atelier falls into deep charcoal darkness. Two hard cool-white lights hidden directly behind him, one behind each shoulder, carve a thin, brilliant, razor-sharp white outline along his hair, ears, glasses frame, shoulders, arms, the top curves of the armchair and the top of the camera. His face and the front of his clothes stay dark and low-key with only a very faint soft fill so his features remain readable, not a full silhouette. Dark background, no visible lamp. Realistic cinematic film still, natural skin texture.
```

### 7. Alttan ışık

*İngilizce: Under lighting / horror lighting*

![Alttan ışık](./medya/sinema-isiklari/07-alttan.webp)

Işık çenenin altından yukarı vuruyor. Gölgeler ters düşüyor, duvara büyük bir baş gölgesi çıkıyor; yüz tekinsiz görünüyor. Fenerle anlatılan korku hikâyelerinin ışığı.

**Ne zaman:** Korku, gerilim, şaka.

**Evde:** Telefonun fenerini çenenizin altında yukarı doğru tutun.

**Denemede:** Dört turda tuttu. İlk iki turda ışığın kaynağı (yerdeki fener) kadrajda göründü. Kaynak kadraj dışına alınınca ışık doğru oldu ama yüz başka birine döndü. İki gerçek yüz fotoğrafı kimlik referansı olarak eklenince yüz geri geldi.

Referans: kaynak fotoğraf (@img1) + iki kimlik fotoğrafı (@img2, @img3).

```text
Edit @img1. Identity references: @img2 and @img3 are real photos of this exact man; his face must match them exactly (same face shape, nose, eyes, eyebrows, beard, hairline, clear round black-framed glasses), even though the lighting is dramatic. Relighting only: same outfit, pose, armchair, side table, books, camera, framing and camera angle. UNDER LIGHT, horror flashlight-under-the-chin look. The atelier is dark at night, no lamps. The only light is a warm-white light source low in front of him at knee height, hidden below the bottom edge of the frame, no light source visible. Light goes steeply upward: underside of the chin, jaw, nostrils, upper lip and lower rims of the glasses are brightest; forehead and top of the hair fall into shadow; shadows point upward above the nose and brows; a huge dark shadow of his head rises on the wall behind him. Realistic cinematic film still, natural skin texture.
```

### 8. Gün batımı

*İngilizce: Golden hour / sunset light*

![Gün batımı](./medya/sinema-isiklari/08-gun-batimi.webp)

Alçaktan, arkadan gelen sıcak turuncu güneş. Saçın ve omuzların kenarı parlıyor, havada hafif bir pus var. Bu ışık için sahneyi dışarıya, bir çayıra taşıdık.

**Ne zaman:** Duygusal anlar, seyahat, kapanış sahnesi.

**Evde:** Gün batımından önceki son saatte güneşi arkanıza alın; yüzünüze beyaz bir yüzeyden (köpük levha, duvar) ışık yansıtın.

**Denemede:** İkinci sürüm. İlki iç mekândaydı; dışarıda, çayırda olması istendi.

Referans: kaynak fotoğraf (@img1) + iki kimlik fotoğrafı (@img2, @img3).

```text
Use @img1 for the man's outfit (olive-green overshirt over a beige t-shirt, brown corduroy trousers, brown boots), seated pose and the same cognac leather armchair. Identity references: @img2 and @img3 are real photos of this exact man; his face must match them exactly, with clear round black-framed glasses. New scene OUTDOORS: the same cognac leather armchair stands in an open grassy field with tall golden grass and a few distant trees, the man sits in it facing the camera, full body, same framing as the reference (camera at chest height, armchair centered). GOLDEN HOUR: the sun is very low on the horizon behind him and to the viewer's left, warm golden-orange backlight rims his hair, shoulders and the edge of the armchair, glowing flare and haze in the air; soft warm bounced light on his face from the front so his face is clearly visible. Long shadows on the grass, warm sky. Realistic cinematic film still, 35mm, natural skin texture.
```

### 9. Youtuber ışığı

*İngilizce: Two-color RGB lighting*

![Youtuber ışığı](./medya/sinema-isiklari/09-youtuber.webp)

İki renkli ışık: bir yandan mavi, öbür yandan pembe. Işık hem yüze hem arkadaki duvara vuruyor. Yayıncıların ve YouTuber stüdyolarının tanıdık görüntüsü.

**Ne zaman:** Teknoloji, oyun, müzik içeriği; enerjik bir giriş.

**Evde:** İki renkli LED ışık ya da iki lambaya renkli jel. Birini sağ arkaya, birini sol arkaya koyun; duvara da vursun.

**Denemede:** Bu görselin asıl promptu kayıtlı değil. Aşağıdaki prompt, görsele bakılarak sonradan yeniden yazıldı; birebir değil ve henüz denenmedi. Kaç denemede tuttuğu da kayıtlı değil. Gözlük çerçevesinde renkli küçük benekler çıktı; yakın planda görünüyor.

Referans: yalnız kaynak fotoğraf (@img1).

```text
Edit @img1. Keep the man exactly the same: his exact face, identity, calm neutral expression, round black glasses, short beard and hair, his exact outfit (open dark olive-green overshirt, beige t-shirt, dark brown corduroy trousers, brown leather boots), his exact sitting pose with hands on the armrests, the cognac leather armchair, the wooden side table with two books and the analog camera, the full-body framing and the straight-on eye-level camera angle. Do not change or beautify his face. TWO-COLOUR YOUTUBER LIGHT: same atelier at night, daylight and room lights off. Two coloured LED lights out of frame light the scene: a saturated cool blue light from the viewer's left and a saturated pink-red light from the viewer's right. On his face, the viewer's-left side, temple and the edge of his hair glow blue; the viewer's-right side of his face, his glasses and beard glow pink-red, with a soft blend in the middle of the face. The two colours cross the room: the back wall, the workbench and the shelves on the right are washed in magenta-red, while the left wall, the window and the leaning canvases are washed in blue. The floor and corners stay dark. No white light, no other colours. Moody streamer / content-creator look, realistic photograph, natural skin texture.
```

### 10. Panjur gölgesi

*İngilizce: Venetian blind shadows*

![Panjur gölgesi](./medya/sinema-isiklari/10-panjur.webp)

Jaluziden geçen sert öğleden sonra güneşi duvarda ve gövdede çizgili gölgeler çiziyor; yüz tek bir geniş ışık bandında kalıyor. Klasik dedektif filmlerinin imzası.

**Ne zaman:** Gizem, nostalji, dedektif havası.

**Evde:** Güneşli bir günde jaluzinin aralığından gelen ışığa geçin ya da lambayı jaluzinin arkasına koyun.

**Denemede:** İkinci sürüm. İlkinde arkadaki tablolarda yüzler vardı; videoyu HeyGen ile konuştururken "arka planda yüz olmasın" uyarısı geldi. Bütün yüzler kaldırıldı, kadraj daraltıldı.

Referans: kaynak fotoğraf (@img1) + iki kimlik fotoğrafı (@img2, @img3).

```text
Edit @img1. Identity references: @img2 and @img3 are real photos of this exact man; his face must match them exactly, with clear round black-framed glasses, dark hair tied back, short beard. Same outfit (olive-green overshirt over a beige t-shirt, brown corduroy trousers, brown boots), same pose in the same cognac leather armchair, same camera angle. Frame a little tighter: medium-wide shot from the knees up, so his face is larger and clearly visible in the center.

VENETIAN BLIND SHADOWS, hard late-afternoon sun coming through horizontal blinds from the viewer's left. Sharp parallel stripes of light and shadow fall across the wall behind him, the armchair, his shoulders, chest and arms. IMPORTANT: his face is fully and evenly lit by one wide band of sunlight, no stripe crosses his eyes, nose or mouth; his mouth and lips are completely clear and visible.

The background has NO faces anywhere: remove all canvases, paintings, portraits, photos, posters, mirrors, statues and reflections. Plain textured plaster wall behind him with only the blind stripes, an empty wooden side table with the books and the camera. He is the only person and the only face in the image. Realistic cinematic film still, natural skin texture.
```

### 11. Ekran ışığı

*İngilizce: Screen glow*

![Ekran ışığı](./medya/sinema-isiklari/11-ekran.webp)

Karanlık odada ekranın soğuk, mavimsi ışığı yüzü aydınlatıyor; gözlüklerde ekranın yansıması var. Gece, yalnızlık, teknoloji.

**Ne zaman:** Gece sahnesi, teknoloji ya da sosyal medya anlatımı, gerilim.

**Evde:** Odanın ışığını kapatın, ekranın parlaklığını açıp yüzünüze yakın tutun.

**Denemede:** En çok uğraştıran ışık, beşinci sürüm. Üç adımda zincirleme yapıldı: her adımın çıktısı bir sonrakinin kaynağı oldu. Önce yandan bilgisayar başında, sonra karşıdan, en son bilgisayar tamamen kaldırılıp kameraya bakarken.

Referans: kaynak fotoğraf (@img1) + iki kimlik fotoğrafı (@img2, @img3).

*Adım 1 (kaynak fotoğrafla)*

```text
Use @img1 for the man's outfit (olive-green overshirt over a beige t-shirt) and the dark atelier atmosphere. Identity references: @img2 and @img3 are real photos of this exact man; his face must match them exactly, with clear round black-framed glasses. New setup: he sits at a computer desk in the dark atelier at night, seen from the side at a three-quarter angle, medium-wide shot: desk with a large monitor, keyboard and mouse, his hands on the keyboard, the bright monitor screen visible in the frame showing code. SCREEN LIGHT: the room is completely dark and the monitor is the only light. Its cool blue-white glow lights the side of his face that faces the screen, his glasses, hands and the desk; the far side of his face falls into shadow; a small reflection of the screen in his glasses. His face stays natural and recognizable. Realistic cinematic film still, natural skin texture.
```

*Adım 2 (@img1 = adım 1'in çıktısı)*

```text
Use @img1 as the base: same man, same face, same hair tied back in a bun, same beard, same clear round black-framed glasses, same olive-green overshirt over a beige t-shirt, same dark atelier at night, same desk, monitor, keyboard and the same cool blue-white screen light. Identity references: @img2 and @img3 are real photos of this exact man; his face must match them exactly. CHANGE ONLY THE CAMERA ANGLE: the camera is now directly in FRONT of him, facing him straight on from across the desk, at eye level, medium shot from the chest up, his face centered and looking toward the screen just below the lens. The back of the monitor is in the lower foreground, slightly to one side, so it does not hide his face. The screen light hits his face straight from the front: cool blue-white glow evenly on his forehead, cheeks, nose and beard, a bright rectangular reflection of the screen in both lenses of his glasses, his eyes still visible. The room behind him is dark. Realistic cinematic film still, natural skin texture.
```

*Adım 3, son (@img1 = adım 2'nin çıktısı)*

```text
Use @img1 as the base: same man, same face, same hair tied back in a bun, same beard, same clear round black-framed glasses, same olive-green overshirt over a beige t-shirt, same dark atelier background at night, same cool blue-white screen light. Identity references: @img2 and @img3 are real photos of this exact man; his face must match them exactly. Changes: REMOVE the computer completely: no monitor, no laptop, no screen, no keyboard and no desk visible anywhere in the frame. The screen is just below and in front of the camera, out of frame, and still the only light source. He looks straight INTO the camera lens, calm expression, eyes clearly visible. Medium close-up from the chest up, face centered. The cool blue-white screen glow lights his face from the front and slightly below: forehead, cheeks, nose, beard and the front of his shirt, with soft shadows above the eyes; only a small, faint reflection of the screen at the lower edge of each lens, not covering his eyes. The room behind him falls into darkness. Realistic cinematic film still, natural skin texture.
```

### 12. Sert flaş

*İngilizce: Hard on-camera flash*

![Sert flaş](./medya/sinema-isiklari/12-sert-flas.webp)

Kameranın üstünden patlayan doğrudan flaş. Ten parlak, arkada keskin bir gölge, odanın köşeleri karanlık. 2000'lerin parti fotoğrafları.

**Ne zaman:** Moda, parti, gece hayatı, "anı yakalamış" hissi.

**Evde:** Karanlık bir ortamda telefonun flaşını açıp çekin.

**Denemede:** İlk denemede tuttu.

Referans: yalnız kaynak fotoğraf (@img1).

```text
Edit @img1. Keep the man exactly the same: his exact face, identity, calm neutral expression, round black glasses, short beard and hair, his exact outfit (open dark olive-green overshirt, beige t-shirt, dark brown corduroy trousers, brown leather boots), his exact sitting pose with hands on the armrests, the cognac leather armchair, the wooden side table with two books and the analog camera, the full-body framing and the straight-on eye-level camera angle. Do not change or beautify his face. DIRECT FLASH: same atelier at night, all other lights off. The only light is a harsh on-camera flash fired straight from the camera. He, the armchair and the side table are lit flat and bright from the front, crisp and high contrast, with small bright flash glints in his glasses and on the leather, and a sharp, dark, hard-edged shadow of him and the armchair cast directly behind them on the wall. The flash falls off fast, so the back of the room and corners drop to near black. Slightly hot skin highlights, cool neutral white balance. Candid 2000s point-and-shoot flash photo look, realistic, natural skin texture.
```

### 13. Mum ışığı

*İngilizce: Candlelight*

![Mum ışığı](./medya/sinema-isiklari/13-mum.webp)

Mumların sıcak, titrek ışığı. Yalnız mumlara yakın yüzeyler aydınlık, gerisi karanlığa karışıyor. Samimi, eski zaman, huzurlu.

**Ne zaman:** Tarihî sahne, romantik an, sakin bir anlatım.

**Evde:** Odanın ışıklarını kapatıp yüzünüzün iki yanına, alt hizaya birkaç mum koyun. Mumu saçtan ve kumaştan uzak tutun.

**Denemede:** Dört turda tuttu. Işık önce yüzün yanlış tarafına vurdu; mum sağdayken ışık soldan da geldi. İki yana da görünür mumlar konunca tuttu.

Referans: yalnız kaynak fotoğraf (@img1).

```text
Edit @img1. Relighting only: keep the man faithful to the reference: same face, identity, calm expression, clear round black-framed glasses, dark hair, short beard, same outfit, pose, armchair, side table, books, camera, framing and camera angle. CANDLELIGHT WITH VISIBLE SOURCES ON BOTH SIDES. Deep night, the atelier is almost completely black, window pitch black, no lamps. Add a tall wrought-iron floor candelabra with three lit white candles standing on the floor just LEFT of the armchair (viewer's left), its flames at his head height, clearly visible in the picture. Keep a cluster of lit candles on the wooden side table on the viewer's right beside the camera. These visible candle flames are the only light. The left candelabra lights the viewer's-left side of his face, his left shoulder and the left armrest with warm orange light; the right candles light the viewer's-right side of his face, the camera, books and the right armrest. Every lit surface is lit by a candle that can be seen in the frame. The light falls off quickly: the walls, corners, floor and window stay near black, only soft warm glows touch the wall behind each candle group. Realistic cinematic candlelit film still, chiaroscuro, natural skin texture.
```

## Bilmeniz gerekenler

- **Yüz değişebiliyor.** Kaynak fotoğrafın yanına kişinin iki gerçek yüz fotoğrafını kimlik referansı olarak eklemek yüzü korudu. Alttan ışık gibi sert ve dramatik ışıklarda bu şart.
- **Işığın kaynağını kadraja koyun.** Görünmeyen bir ışığı tarif edince model ışığı tutarsız yerlere koyabiliyor. Ayrık ışıkta lambayı, mum ışığında şamdanı kadraja koymak sonucu inandırıcı yaptı.
- **İstemediğinizi açıkça yasaklayın.** "No round circle of light on the floor", "no light source visible" gibi cümleler işe yaradı.
- **Sol ve sağı izleyiciye göre yazın.** "Viewer's left / viewer's right" deyin; "his left" derseniz model ışığı ters tarafa koyabiliyor.
- **Gözlük değişebiliyor.** Model gözlüğü güneş gözlüğüne çevirmeye meyilli; "clear prescription glasses, never sunglasses" yazmak düzeltti.
- **Konuşan videoya çevirecekseniz** arka planda tablo, poster, ayna gibi yüz içeren hiçbir şey bırakmayın; HeyGen uyarı veriyor.
- Gün batımı ve ekran ışığında mekân ya da kadraj değişti; panjur gölgesi ve ekran ışığının kadrajı diğerlerinden yakın.
- Işık adları kaynaktan kaynağa değişebiliyor: "low key" yerine "düşük anahtar", "kontur" yerine "arka ışık" da deniyor.
