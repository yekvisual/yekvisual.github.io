---
baslik: "Gerçek videoda guaj pencere: Kling promptları, kodla maske ve birleştirme"
ozet: "Gerçek görüntünün içinde, elle çizilmiş gibi titreyen bir boya penceresi açmak. Stil karesi ve Kling promptları, maskeyi Claude'a kodla ürettirmenin püf noktaları, hizalama ve tek komutla birleştirme. PDF olarak da indirilebilir."
ikon: 🖌️
sira: 14
zorluk: orta
kategori: video
araclar: [kling, nano-banana, claude-code, davinci-resolve]
etiketler: [kling, claude code, magnific, nano banana, guaj, maske, video to video, motion design, ffmpeg, reels]
gorsel: ./medya/guaj-pencere.webp
---

## Ne bu?

[Reels'te](https://www.instagram.com/reel/DgfbF_PSgVw/) paylaştığımız [videoda](/gundem/2026/12/istanbul-guaj-pencere/) aynı İstanbul görüntüsünün iki hali üst üste duruyor: altta soluk tonlu gerçek görüntü, üstte guaj boyalı hali. Boyalı katman yalnızca elle çizilmiş gibi titreyen bir pencerenin içinden görünüyor. Boyalı katmanı Kling 4.0 üretti, maskeyi Claude Code'un yazdığı bir Python betiği. Bu sayfada çalışma düzenini, kullandığımız promptları ve maskeyi "elle çizilmiş" gösteren püf noktalarını bulacaksınız.

**PDF olarak indirin:** [Guaj pencere rehberi (PDF)](/indir/guaj-pencere.pdf)

![Süreç: her panelde sol üstte gerçek görüntü, sağ üstte guaj katmanı, sol altta maske, sağ altta sonuç](./medya/guaj-pencere/surec.webp)

## Ne lazım?

- **Kamerası sabit planlar:** Tripodla ya da sabit çekilmiş, 3–5 saniyelik planlar. Kamera oynarsa boyalı ve gerçek görüntü birbirinden kayar.
- **Bir kurgu programı:** Kesmeleri bitirip tek bir dikey video çıkarmak için. Biz DaVinci Resolve kullandık.
- **Bir görsel modeli:** Her planın bir karesini guaja boyamak için. Biz Nano Banana 2.1 kullandık.
- **Stil referansı alan bir video modeli:** Planları boyamak için. Biz Kling 4.0 kullandık; ikisine de [Magnific](https://magnific.ai) üzerinden eriştik.
- **Claude Code:** Maskeyi üreten betiği yazmak için. Kod yazmanız gerekmiyor, ne istediğinizi tarif etmeniz yetiyor.
- **Python (numpy ve Pillow) ve ffmpeg:** Maskeyi üretmek ve katmanları birleştirmek için. İkisi de ücretsiz; kurulumunu Claude'a yaptırabilirsiniz.

**Ücret:** Video modelleri ücretli. Bizim 30 saniyelik videomuzda boyalı katman 7.648 Magnific kredisi tuttu (Magnific Pro abonelik). Bunun 828'i kullanmadığımız bir deneme üretimiydi. Stil kareleri Magnific'in sınırsız görsel modunda kredi harcamadan üretildi. Claude Code için bir Claude aboneliği gerekiyor.

## Nasıl yaptık?

1. **Önce kurguyu bitirin.** Bütün kesmeler bu aşamada kesinleşmeli; sonraki her adım bu zamanlara bağlı. Videoyu 1080×1920 çıkarın.
2. **Planlara bölün.** Kurgulanmış videoyu her kesmeden bölün (Claude'a ffmpeg ile yaptırabilirsiniz). Her plan ayrı boyanacak; böylece kesmelerde stil karışmıyor.
3. **Stil karelerini üretin.** Her planın bir karesini görsel modeliyle boyatın. Önce iki üç stili (biz guaj poster, sulu boya ve yağlı boyayı) aynı karede karşılaştırın; seçtiğiniz stilin tarifini bütün planlarda aynen kullanın.
4. **Planları boyatın.** Her planı kendi stil karesiyle birlikte video modeline verin. Çıktının süresini ve kare hızını mutlaka kontrol edin.
5. **Maskeyi kodla ürettirin.** Pencerenin yolunu saniye saniye tarif edin; Claude maskeyi üreten betiği yazsın.
6. **Kayan planları hizalayın.** Boyalı görüntü bazı planlarda gerçeğinden büyük ya da kaymış çıkabilir. Pencerenin kenarına bakarak kontrol edin.
7. **Birleştirin.** Gerçek görüntüyü soluklaştırın, iki katmanı aynı kare hızına getirin ve maske üzerinden birleştirin.

## Stil karesi promptu

Her planın karesi için aynı kalıp: önce sahnede yerinde kalması gerekenler, sonra stil. Yukarıdan trafik planı için kullandığımız prompt:

```text
Repaint @[Trafik1] as a hand-painted flat gouache illustration. Keep the exact same composition, camera angle and perspective: the avenue seen from above, every lane, car, bus, taxi and motorbike, the traffic light, road signs and the trees on both sides stay in exactly the same positions and sizes. Bold flat colors, visible dry brush texture, warm orange and pink sunset sky with soft painted gradient, simplified shapes, cars as simple painted shapes with glowing red taillights and white headlights, deep blue-violet shadows on the asphalt. Contemporary editorial illustration, cozy and vibrant. No text, no readable signs or plates, no border.
```

Diğer planlarda yalnızca "Keep the exact same composition..." cümlesindeki sahne listesi değişiyor. `@[Trafik1]`, Magnific'te karenin alındığı klibe verilen ad; kendi aracınızda görseli nasıl bağlıyorsanız onu yazın.

## Kling promptu

Her plan, kendi stil karesi "style" adıyla referans verilerek gönderildi. Ortaköy planının promptu:

```text
Repaint the input video as a hand-painted flat gouache illustration in the painting style of the reference image "style" (use it for style only, not for content). Keep the exact same composition, camera angle and perspective: the Ortaköy Mosque on the left, the Bosphorus Bridge crossing from the left, the Turkish flag on the bridge (solid red with a white crescent and star), the white ferries and boats along the shore, the far hills and the water stay in exactly the same positions and sizes. Water ripples move as in the source. Bold flat colors, visible dry brush texture, warm orange and pink sunset sky with soft painted gradient, simplified shapes, deep blue-violet shadows. Contemporary editorial illustration, cozy and vibrant. Keep the original camera movement, timing and all motion exactly as in the source video. The painted style stays identical on every frame, no flicker, no morphing. No text, no border.
```

Diğer planlarda değişen tek kısım sahne listesi ve hareket cümlesi. Kendi sahnenize uyarlarken bu iki parçayı değiştirin, gerisini aynen bırakın:

| Plan | Yerinde kalması gerekenler | Hareket |
|---|---|---|
| Sandal | the green and red wooden boat bow with its mooring rope in the foreground, the green hillside with white houses, the shoreline and the water | The boat gently rocks and the water ripples exactly as in the source. |
| Yukarıdan trafik | road lanes, every car, bus, yellow taxi and motorcycle, the traffic lights, the trees on both sides and the buildings | Every vehicle moves exactly as in the source. |
| Yakın trafik | road lanes, every car and yellow taxi, the road signs at the top, guard rails and the roadside | Every vehicle moves exactly as in the source. |
| Güneş ve balıkçı | the sun just above the horizon, the golden reflection path on the water, the thin distant skyline on the horizon and the fisherman silhouette with his fishing rod at bottom left | The fisherman moves and leaves the frame exactly as in the source; the water shimmers as in the source. |
| Vapur | the car ferry silhouette in the center, the dramatic sunset clouds, the horizon line and the glowing water | The ferry and the water move exactly as in the source. |
| Fener | the lighthouse on the breakwater, the dark rocks in the foreground, the low horizon line with the distant coast and the calm water | (hareket cümlesi yok) |

Üç küçük ayrıntı:

- **Bayrak.** Ortaköy karesinde bayrak yanlış renkte boyandı. Bu yüzden Ortaköy planına stil referansı olarak sandal planının karesini verdik ve promptta "use it for style only, not for content" diye ekledik; bayrağı da ayrıca tarif ettik.
- **Işık.** Trafik planlarında stil cümlesi biraz farklı: "warm orange and pink sunset light" ve arabalar için "cars as simple painted shapes with glowing red taillights and white headlights". Fener planında gökyüzü "dusk sky with a warm orange glow near the horizon fading to deep blue above".
- **Siluetler.** Vapur ve fener planlarında koyu nesneler "as a deep blue-violet painted silhouette" diye tarif edildi; böylece pastel gerçek görüntüyle yan yana geldiklerinde okunuyorlar.

## Maske: neyi tarif ettik?

Maske 540×960, siyah-beyaz bir video: beyaz yerde guaj, siyah yerde gerçek görüntü görünüyor. Claude'a şunları tarif ettik; sonuca dört geri bildirim turunda vardık.

- **Pencere hiç kapanmasın.** Her planda aç-bekle-kapa yerine tek bir boya lekesi bütün film boyunca yaşasın ve kesmelerden geçerek bir ilgi noktasından ötekine aksın. Kesmede iki yol var: leke ekrandaki yerinde kalıp yeni planda oradan devam eder ya da yeni planda aynı yerde duran başka bir konuya geçer.
- **Kenar bir nesneyi kessin.** Etkinin en güzel anı, pencerenin kenarı caminin ya da fenerin ortasından geçtiğinde oluyor.
- **Saniye saniye yol.** Hangi saniyede nerede, ne boyda, köşeli mi yuvarlak mı olacağını yazın. Biz önce kareleri dizip her planda neyin hareket ettiğini gösteren bir taslak çıkarttık.

![Maskenin akış taslağı: her planda lekenin yolu ve çıkışı oklarla](./medya/guaj-pencere/akis-taslagi.webp)

Kendi videonuz için bir başlangıç promptu (bizim konuşmalarımızın özeti, birebir metin değil):

```text
gercek.mp4 ve guaj.mp4 aynı kurguda, 1080×1920. Python (numpy, Pillow) ve ffmpeg ile 24 fps, 540×960 siyah-beyaz bir maske videosu üreten bir betik yaz: beyaz yerde guaj, siyah yerde gerçek görüntü görünecek. Şekilleri mesafe alanı (SDF) olarak kur: daire, kapsül ve köşeleri yuvarlatılmış dikdörtgen; yaklaşınca yumuşakça birleşsinler (smooth min). Her şeklin konumu ve boyu anahtar karelerle, kadraja oranla verilsin. Maske elle çizilmiş gibi görünsün: her çizim 2 kare kalsın, kenar 12 çizimlik bir döngüyle titresin, kenarda kuru fırça dokusu olsun. Pencere şu yolu izlesin: [saniye saniye yol]. Birkaç zamandan maske karelerini resim olarak çıkar ki bakıp düzeltebileyim.
```

![Maskenin yapı taşları: daire, kapsül, dikdörtgen, yumuşak birleşim ve fırça gürültüsü eklenmiş halleri](./medya/guaj-pencere/yapi-taslari.webp)

## "Elle çizilmiş" görünümün üç püf noktası

**İkilerde oynatma.** Kare `f` için çizim numarası `f // 2`. Her çizim 2 kare ekranda kalıyor, yani 24 fps'te saniyede 12 çizim. Şekil akıcı kaymıyor, elle çizilmiş gibi kesik kesik ilerliyor.

**Titreme döngüsü (boil).** Pencere dururken bile kenarı her çizimde biraz değişiyor. 12 farklı gürültü önceden üretiliyor, çizim `n`, `n % 12` numaralı gürültüyü kullanıyor. Animatörlerin elle yaptığı "boil" tekniğinin aynısı.

![Aynı pencerenin altı çizimi: şekil aynı, kenar her çizimde farklı](./medya/guaj-pencere/titreme.webp)

**Kuru fırça kenarı.** Gürültü dört katmandan oluşuyor ve şeklin mesafe alanına ekleniyor. Sonuncusu yatayda sık, dikeyde seyrek olduğu için fırça kılı gibi dikey izler bırakıyor:

```python
for s in range(12):
    low     = up(rng.standard_normal((8, 5)))     # büyük dalga
    mid     = up(rng.standard_normal((48, 27)))   # kenar titremesi
    fine    = up(rng.standard_normal((160, 90)))  # ince pürüz
    bristle = up(rng.standard_normal((30, 270)))  # dikey kıl izleri
    NOISE.append(low*5.0 + mid*2.2 + fine*0.8 + bristle*2.2)
```

Bölünme ve birleşmenin kaynağı ise yumuşak birleşim. İki pencere aynı noktadan başlayıp ayrılınca aralarında hücre bölünmesi gibi uzayıp kopan bir boyun oluşuyor; `k` büyüdükçe boyun daha yapışkan:

```python
def smin(a, b, k=42.0):
    h = np.clip(0.5 + 0.5 * (b - a) / k, 0, 1)
    return b + (a - b) * h - k * h * (1 - h)
```

![Balıkçı planında pencerenin ikiye bölünmesi](./medya/guaj-pencere/bolunme.webp)

![Final planında pencerenin fener, silüet ve bulut olarak üçe bölünmesi](./medya/guaj-pencere/uce-bolunme.webp)

**Yunus.** Açılıştaki yunus da bir mesafe alanı: gövde elipsi, kuyruk sapı, iki kuyruk yüzgeci, sırt yüzgeci, göğüs yüzgeci ve gaga. Bir eğri boyunca uçuyor ve gövdesi her an eğrinin yönüne dönük. Silüet net okunsun diye yunusun fırça gürültüsü normalin %30'una indirildi.

![Yunus maskesi zaman içinde: sıçrama, yay ve vapurda daireye erime](./medya/guaj-pencere/yunus.webp)

Pencere geçişlerde biraz yuvarlaklaşıp sonra yeniden köşeleniyor. Bunun için dikdörtgen ile dairenin mesafe alanları 0 ile 1 arasındaki bir oranla karıştırılıyor.

![Dikdörtgenden daireye beş adım](./medya/guaj-pencere/dikdortgen-daire.webp)

## Hizalama

Trafik, sandal ve vapur planlarında boyalı görüntü gerçeğe kusursuz oturdu. Ortaköy, güneş ve fener planlarında ise iki sorun üst üste bindi:

- Kling bu üç plana, promptta "no border" yazmasına rağmen krem renkli bir kâğıt çerçeve boyadı. Çerçeveyi atmak için görüntüyü ortadan %8 kırpıp yeniden büyüttük.
- Kling'in boyadığı nesneler zaten gerçeğinden biraz büyüktü; güneş planında ayrıca sağa kaymıştı.

Sonuçta boyalı görüntünün %82–85'e küçültülmesi gerekti. Claude, yalnızca hizalanması gereken nesnenin bölgesine (cami, güneş ve ufuk, fener) bakarak en iyi ölçeği ve kaydırmayı arayan bir betik yazdı. Bütün kareye bakmak işe yaramadı: sudaki doku baskın çıkıp sonucu bozuyordu. Arama bir kez yanlış sonuca da kilitlendi, bu yüzden sonucu ızgaralı karşılaştırma görselleriyle gözle kontrol ettik.

![Ortaköy planı hizalamadan önce: gerçek, guaj ve yarı saydam karışım; guajdaki cami daha büyük ve kaymış](./medya/guaj-pencere/kayik-cami.webp)

![Hizalamadan sonra: Ortaköy, güneş ve fener planlarında gerçek ve guaj üst üste](./medya/guaj-pencere/hizalama.webp)

Küçültülen görüntünün kenarında kalan dar şerit hizasız kalıyor. Pencereleri bu şeride girmeyecek şekilde yerleştirdik. Tam kusursuz değil: Ortaköy'de rıhtım çizgisinde birkaç piksellik bir basamak, balıkçı sahnesinde de oltanın açısında küçük bir fark kaldı.

## Birleştirme komutu

Kaynaklar 25 fps, hedef 24 fps. Burada tek kural var: iki katman da birebir aynı dönüşümden geçmeli, yoksa boyalı vapur ile gerçek vapur kare kare kayar. Kare atlayarak 24 fps'e indik; kamera sabit olduğu için atlanan kare fark edilmiyor. Gerçek görüntüyü soluklaştıran üç ayar: doygunluk yarıya yakın (`saturation=0.55`), kontrast biraz düşük (`contrast=0.82`) ve koyulukları açan bir eğri (`curves`).

```bash
ffmpeg -i gercek.mp4 -i guaj_hizali.mp4 -i maske.mkv -filter_complex "
 [0:v]fps=24,eq=saturation=0.55:contrast=0.82:brightness=0.03,curves=all='0/0.10 0.5/0.55 1/0.96'[a];
 [1:v]fps=24,format=yuva420p[g];
 [2:v]scale=1080:1920:flags=bicubic,format=gray[m];
 [g][m]alphamerge[gm];
 [a][gm]overlay=format=auto,format=yuv420p[v]" \
 -map "[v]" -r 24 -c:v libx264 -crf 18 -preset medium sonuc.mp4
```

Bitince Claude'dan ffmpeg ile çözünürlüğü (1080×1920), kare hızını (24) ve kare sayısını (30 saniyede 720) kontrol etmesini isteyin.

## After Effects'te yapmak isterseniz

Aynı etki After Effects'te de kurulabilir. Gerçek video alt katman, guaj üst katman; ikisi de aynı 24 fps kompozisyonda.

- **En özgün görünüm:** Photoshop'ta kuru fırçayla büyüme karelerini, 11–12 titreme karesini ve geçiş karelerini elle çizin; PNG dizisi olarak alıp guaj katmanına alpha matte yapın.
- **Hızlı yol:** Shape katmanında leke ve pencere animasyonu kurun, üstüne Roughen Edges ve Turbulent Displace ekleyin, `posterizeTime(12)` ifadesiyle ikilerde oynatın. Titremeyi verir ama elle çizim kadar inandırıcı olmaz.

## İşimize yarayanlar

- **Önce stil karesi, sonra video.** Stili görsel modelinde ucuza ya da ücretsiz deneyin, video kredisini yalnız seçtiğiniz stile harcayın.
- **Her plan ayrı.** Bütün videoyu tek seferde boyatmak yerine planları ayrı vermek, kesmelerde stilin karışmasını önlüyor ve bir planı tek başına yeniden üretebilmenizi sağlıyor.
- **Süreyi kontrol edin.** Video modeli klibin süresini ya da kare hızını değiştirirse iki katman kayar. Bizde bir model 4 saniyelik planı 5,17 saniye olarak döndürdü. Kling 3 saniyeden kısa klip kabul etmiyor; kısa planı son karesini uzatarak 3 saniyeye tamamlayın, sonra baştan kesin.
- **Çerçeveye dikkat.** Model kenarlara kâğıt çerçeve boyayabiliyor. Kırparsanız hizalamayı yeniden kontrol edin.
- **Dışarıyı soluklaştırın.** Gerçek görüntü canlı kalırsa boyalı pencere kaybolup gidiyor. Soluk dış, canlı iç; göz pencereye gidiyor.
- **Kenar bir şeyi kessin.** Pencere boş gökyüzünde dolaşırsa etki zayıf kalıyor. Kenarı bir nesnenin tam ortasından geçirin.
- **Kareye bakarak düzeltin.** Claude'dan her turda birkaç kritik anın karesini yan yana çıkarmasını isteyin. Ne değişsin istiyorsanız Türkçe söyleyin; "yunus daha büyük olsun" ya da "balıkçıda ekranı kaplamasın" kadar basit.
