---
baslik: "Kalabalıkta tek net kişi: sinematik hareket bulanıklığı promptu"
tarih: 2026-12-04
yayin: 2026-12-04
kategori: gorsel
puan: 4
ozet: "Sıradan bir selfie'yi tek promptla, kalabalığın ortasında hareketsiz duran tek net kişinin sinematik fotoğrafına çevirdik: etraftaki herkes uzun pozlamayla akıyor, renk koyu ve sinematik, 200 mm telefoto lens kalabalığı arkaya sıkıştırıyor. Model Nano Banana Pro. Promptun tam metni ve kopyalaması kolay kısa sürümü aşağıda."
neden_onemli: "Uzun pozlamada tek kişiyi net tutmak gerçek çekimde tripod, ND filtre ve hiç kıpırdamayan bir model ister. Görsel modelleri bu etkiyi kendi fotoğrafınızla birkaç saniyede veriyor; yüzün aynı kalması da artık büyük ölçüde mümkün. Promptta işi yapan kısım, kamera açısını ve kadrajı açıkça tarif etmek: yazmazsanız model kamerayı yukarı alıyor ya da sizi kadrajda küçültüyor."
yekvisual_notu: "Kendi selfie'mle denedim; tarafsız bir değerlendirme değil, deneme notu olarak okuyun. Videodaki hafif gülümsemeyi sonradan ayrı bir rötuşla ekledim, promptun işi değil."
ucretsiz: false
acik_kaynak: false
zorluk: yeni
sirket: Google
model: Nano Banana Pro
etiketler: [nano banana pro, nano banana, gemini, magnific, prompt, hareket bulanıklığı, uzun pozlama, telefoto, sinematik, portre, reels]
kapak: ./sinematik-hareket-bulanikligi-prompt/kapak.webp
kapak_kaynak: "Solda başlangıç görseli, sağda promptun sonucu. Görsel: YEK Lab"
medya:
  - { tip: video, src: "./sinematik-hareket-bulanikligi-prompt/sinematik-hareket-bulanikligi.mp4", alt: "12 saniyelik dikey video: kalabalıkta duran gözlüklü, çizgili tişörtlü adamın aynı karesi üç adımda değişiyor: önce etraftaki insanlara hareket bulanıklığı geliyor, sonra renk koyulaşıyor, sonra telefoto lensle kalabalık sıkışıyor. Sonda promptun metni. Sessiz.", kaynak: "YEK Lab" }
kaynaklar:
  - { ad: "Gemini (Nano Banana Pro)", url: "https://gemini.google.com" }
  - { ad: "Magnific", url: "https://magnific.ai" }
---

## Ne yaptık?

Instagram'da dolaşan "cinematic motion blur" önce/sonra videolarından birini kendi fotoğrafımla denedim. Bir selfie'yi referans olarak verip tek bir promptla şu sonucu istedim: kalabalığın ortasında hareketsiz duran, tamamen net tek kişi; etrafındaki herkes uzun pozlamayla akıyor.

Videoda promptun yaptığı üç işi ayrı ayrı gösterdim:

- **Hareket bulanıklığı:** Yoldan geçenler yatay izlere dönüşüyor, en çok kameraya en yakın olanlar.
- **Sinematik renk:** Koyu toprak tonları, bulutlu günün yumuşak ışığı, kalabalığın içinde tek bir kırmızı vurgu.
- **Telefoto sıkıştırma:** 200 mm lens etkisi; arka plandaki insanlar sıkışıp kişinin etrafını dolduruyor, gökyüzü ve bina görünmüyor.

Not: Videodaki ara adımları anlatmak için tek tek ürettim. Prompt bu üç işi tek seferde yapıyor.

## Promptun tam metni

Modele fotoğrafınızı referans olarak verin, bu metni yapıştırın. 9:16 dikey oran seçin.

```text
Recompose this as a cinematic long-exposure photograph of the subject standing completely still in a dense moving crowd. Keep the subject perfectly sharp with the same face, identity, expression, hair, glasses and outfit. CAMERA ANGLE: the camera is at the subject's eye level, shot straight on and horizontal, exactly at standing head height. Not from above: no high angle, no top-down or bird's-eye view, no ground visible. FRAMING: medium close-up, the subject seen from the chest up, head and shoulders large in the frame, face in the upper third of the frame. Shot from a distance on a long 200mm telephoto lens, flattening and compressing the crowd tightly around them. The crowd is at the same height as the subject, their heads at the same level, so behind and around the subject there are only people's heads, shoulders and coats filling the entire frame edge to edge, no sky or buildings visible. Every passer-by is heavily smeared by extreme slow-shutter motion blur, long horizontal streaks, and also out of focus, faces and bodies dissolving into soft streaks and shapes. The heaviest blur on the figures closest to the camera, passing right across the foreground and frame edges, partly overlapping the lower corners. The subject is the only still, sharp point in the entire image. Dark earthy palette of blacks, deep browns and warm greys, soft diffused overcast light, crushed shadows, low contrast highlights, desaturated colour with one small hint of red in the crowd, subtle film grain. Isolated, cinematic, lost in the crowd. Maintain zoom distance of main character.
```

Gözlük takmıyorsanız "glasses" kelimesini silin.

## Kısa sürüm

Instagram'da DM ile gönderdiğimiz sürüm bu. Aynı selfie ile denedim; sonuç tam promptunkine yakın ama birebir değil. Bulanıklık biraz daha az, kişi kadrajın biraz soluna kayıyor.

```text
Recompose this as a cinematic long-exposure photo of the subject standing perfectly still in a dense moving crowd. Keep the same face, hair, glasses and outfit, fully sharp. Eye-level camera, straight on. Medium close-up: chest up, head and shoulders large and centered, face in the upper third. Long 200mm telephoto lens compressing the crowd tightly around and behind the subject at the same height; only heads and shoulders, no sky or buildings. Every passer-by heavily smeared by slow-shutter motion blur and out of focus, strongest on the figures closest to the camera, partly covering the lower corners. The subject is the only sharp point. Dark earthy palette, soft overcast light, crushed shadows, one small hint of red, subtle film grain.
```

![Kısa promptla aynı selfie'den çıkan sonuç: kalabalıkta net duran gözlüklü adam, öndeki insanlar bulanık](./sinematik-hareket-bulanikligi-prompt/kisa-prompt-sonucu.webp)

## Nasıl denenir?

1. Nano Banana Pro'yu açın. Gemini uygulamasında var; biz [Magnific](https://magnific.ai) üzerinden kullandık.
2. Yüzünüzün net göründüğü bir fotoğraf yükleyin. Göğüsten yukarısı görünüyorsa daha iyi sonuç alırsınız.
3. Promptu yapıştırın ve dikey (9:16) oran seçin.

## Öğrendiklerimiz

- **Kamera açısını yazmazsanız model kamerayı yukarı alıyor.** İlk denemelerde kalabalığı yukarıdan gören bir kadraj geldi; "göz hizası, yukarıdan değil" cümlesi bunu düzeltti.
- **Kadrajı tarif etmek şart.** "Göğüsten yukarı, yüz kadrajın üst üçte birinde" yazmayınca kişi kalabalığın içinde küçük kalıyor.
- **İfadeyi promptla değiştirmeyin.** Gülümseme istediğimde yüz bozuldu; ifadeyi sonradan, yalnız ağız çevresine maske koyarak düzelttim.
