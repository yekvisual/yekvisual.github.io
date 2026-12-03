---
baslik: "Gerçek videonun içinde guaj pencere: Kling ile boyadık, maskeyi Claude kodladı"
tarih: 2026-12-03
yayin: 2026-12-03
kategori: video
puan: 4
ozet: "30 saniyelik bir İstanbul videosunda gerçek görüntü ile guaj boyalı hali aynı karede duruyor: elle çizilmiş gibi titreyen bir boya penceresi, denizden sıçrayan bir yunusla açılıp yedi plan boyunca hiç kapanmadan geziyor. Boyalı katmanı Kling 4.0 ile, pencere maskesini Claude Code'a Python ile yazdırarak ürettik. Bütün iş yaklaşık iki saat sürdü; adımları, promptları ve maskenin püf noktalarını bir rehberde topladık."
neden_onemli: "Video modelleri bir videoyu baştan sona başka bir stile çevirmekte artık iyi; ama gerçek görüntüyle çizimi aynı karede, elle çizilmiş bir maskenin arkasında buluşturmak hâlâ el işi. Bunun klasik yolu After Effects'te karelerce maske çizmek. Burada boyalı katmanı bir video modeli, maskeyi ise kod üretiyor: pencerenin yeri, boyu ya da titremesi değişecekse bir sayıyı değiştirmek yetiyor ve video her seferinde birebir aynı çıkıyor."
yekvisual_notu: "Bu videoyu kendim yaptım; tarafsız bir değerlendirme değil, deneme notu olarak okuyun. Görüntüler 2018'de çektiğim kendi arşivimden. Kod yazmadım, ne görmek istediğimi kare kare tarif ettim; işin en uzun kısmı maskeydi ve dört geri bildirim turunda son halini aldı."
ucretsiz: false
acik_kaynak: false
zorluk: orta
sirket: YEK Lab
model: Kling 4.0 + Claude Code
etiketler: [kling, claude code, claude, magnific, nano banana, guaj, maske, video to video, motion design, reels, dikey video, ffmpeg, davinci resolve]
kart: guaj-pencere
kapak: ./istanbul-guaj-pencere/kapak.webp
kapak_kaynak: "Videodan üç kare: Ortaköy, balıkçı ve fener planları. Görsel: YEK Lab"
medya:
  - { tip: video, src: "./istanbul-guaj-pencere/istanbul-guaj-pencere.mp4", alt: "30 saniyelik dikey video: soluk tonlu gerçek İstanbul görüntülerinin içinde, kenarı titreyen guaj boyalı bir pencere planlar boyunca geziyor; açılışta denizden yunus biçiminde sıçrıyor, sonda üçe bölünüyor. Sessiz.", kaynak: "YEK Lab" }
  - { tip: video, src: "./istanbul-guaj-pencere/surec-4-panel.mp4", alt: "Süreç videosu, dört panel: gerçek görüntü (pastel), guaj katmanı, siyah-beyaz maske ve sonuç yan yana.", kaynak: "YEK Lab" }
kaynaklar:
  - { ad: "Videonun Reels gönderisi", url: "https://www.instagram.com/reel/DgfbF_PSgVw/" }
  - { ad: "Magnific", url: "https://magnific.ai" }
  - { ad: "Kling AI", url: "https://klingai.com" }
  - { ad: "Claude Code", url: "https://claude.com/claude-code" }
  - { ad: "FFmpeg", url: "https://ffmpeg.org" }
---

## Ne yaptık?

[Reels'te](https://www.instagram.com/reel/DgfbF_PSgVw/) paylaştığımız 30 saniyelik, dikey bir İstanbul videosu hazırladık. Videoda aynı görüntünün iki hali üst üste duruyor: altta soluk, pastel tona çekilmiş gerçek görüntü; üstte aynı videonun guaj boyalı hali. Boyalı katman yalnızca bir "pencerenin" içinden görünüyor. Pencerenin kenarı elle çizilmiş gibi titriyor ve bir nesneyi ortadan kestiğinde, örneğin Ortaköy Camii'nin yarısı boyalı yarısı gerçek kaldığında, gerçekle çizim aynı karede yan yana duruyor.

Videoda yedi plan var: Ortaköy, sandal, yukarıdan trafik, sarı taksi, gün batımında balıkçı, vapur silueti ve fener. Pencere her planda açılıp kapanmıyor; tek bir boya lekesi bütün film boyunca yaşıyor ve kesmelerden geçerek bir ilgi noktasından ötekine akıyor:

- **Açılış:** Pencere denizden sıçrayan bir yunus olarak doğuyor, caminin önünden yay çizip vapura iniyor ve orada daireye eriyerek camiyle vapuru içine alan pencereye dönüşüyor.
- **Ortası:** Pencere suya damlayıp sandala geçiyor, trafik ışığından şeritlere akıyor, sarı taksinin üstünde yuvarlaklaşıyor.
- **Balıkçı:** Pencere hücre gibi ikiye bölünüyor; üst parça güneşte kalıyor, alt parça yürüyen balıkçıyı izliyor, balıkçı çıkınca ikisi yeniden birleşiyor.
- **Final:** Pencere fener sahnesinde üçe ayrılıyor: fener, ufuktaki İstanbul silueti ve pembe bulutlar. Video pencere açıkken bitiyor.

## Nasıl yapıldı?

Araçlar: DaVinci Resolve (kurgu ve renk), [Magnific](https://magnific.ai) üzerinden Kling 4.0 (boyalı katman) ve Nano Banana 2.1 (stil kareleri), Claude Code (maskeyi ve bütün betikleri yazan), Python ve ffmpeg.

1. **Önce kurgu.** Görüntüler 2018'de Sony A7 III ile 4K çekilmiş arşiv kliplerinden seçildi. Resolve'da 30 saniyelik kurgu bitirildi ve 1080×1920 olarak çıkarıldı. Seçilen planların hepsinde kamera sabit; bu, sonraki her adımı kolaylaştırıyor.
2. **Stil kareleri.** Her planın bir karesi Nano Banana 2.1 ile guaja boyandı. Önce guaj poster, sulu boya ve yağlı boya karşılaştırıldı; düz renkli, kuru fırça dokulu "flat gouache" seçildi.
3. **Boyalı katman.** Video yedi plana bölündü ve her plan ayrı ayrı Kling 4.0'a gönderildi. Her planla birlikte kendi stil karesi referans olarak verildi. Promptların hepsi aynı kalıpta: önce o sahnede yerinde kalması gerekenlerin listesi, ardından yedi planda da aynı olan stil tarifi. Her plan bir kez üretildi, hiçbiri yeniden denenmedi.
4. **Maske.** Pencerenin bütün hareketini Claude Code'a tarif ettik; Claude, siyah-beyaz maskeyi kare kare üreten bir Python betiği yazdı. Maske "ikilerde" oynuyor (her çizim iki kare ekranda kalıyor), kenarı 12 çizimlik bir döngüyle titriyor ve kuru fırça dokusu taşıyor. Yunus, ayrı ayrı tanımlanmış altı parçadan (gövde, kuyruk, yüzgeçler, gaga) kurulan bir şekil.
5. **Hizalama.** Kling'in boyadığı görüntü üç planda gerçeğinden biraz büyük ve kaymış çıktı; pencerenin kenarında cami ikilenmiş görünüyordu. Claude, bu planlarda boyalı görüntüyü gerçeğe oturtan ölçeği ve kaydırmayı ölçen bir arama yazdı.
6. **Birleştirme.** Gerçek görüntü pastel tona çekildi, iki katman aynı 24 fps dönüşümünden geçirildi ve tek bir ffmpeg komutuyla maske üzerinden birleştirildi. Sonuç 1080×1920, 24 fps, tam 720 kare.

Yol boyunca karşılaştığımız iki pratik sorun:

- **Kling bazı planlara çerçeve boyadı.** Promptta "no border" yazmasına rağmen üç planda kenarlara krem renkli bir kâğıt çerçeve çizdi. Bu planları ortadan kırpıp yeniden büyüttük; hizalama farkının bir kısmı da buradan geliyor.
- **Süre korunmalı.** Aynı planı MiniMax Hailuo 3.0 ile de denedik; 4 saniyelik plan 5,17 saniye olarak geldi ve iki katmanın zamanlaması bozuldu. Bu iş için çıktının kaynak klibin süresini birebir koruması şart. Kling 3 saniyeden kısa klip kabul etmediği için 2,32 saniyelik fener planını son karesini uzatarak 3 saniyeye tamamladık.

## Kimin işine yarar?

- **Reels ve Shorts üretenler:** Elindeki arşiv görüntülerini yeni bir dille yeniden kullanmak isteyenler. Boyalı katman tek başına "yapay zekâ filtresi" gibi dururken, gerçekle yan yana gelince el işi gibi okunuyor.
- **Şehir, turizm ve kurum tanıtımı hazırlayanlar:** Bir mekânın gerçeğini ve resmini aynı karede göstermek, özellikle mimari ve manzara çekimlerinde etkili.
- **Motion tasarımcılar:** Maskeyi kodla üretmek, After Effects'te karelerce maske çizmenin yerini tutabiliyor; pencerenin yolunu değiştirmek bir sayıyı değiştirmek demek.

## Nasıl denenir?

Adımları, Kling ve stil karesi promptlarını, maskenin püf noktalarını ve birleştirme komutunu bir rehberde topladık: [Gerçek videoda guaj pencere rehberi](/bilmeniz-gerekenler/guaj-pencere/). [PDF olarak da indirebilirsiniz](/indir/guaj-pencere.pdf).

Kısaca başlamak için: Kamerası sabit, 3–5 saniyelik birkaç plan seçin. Her planın bir karesini bir görsel modeliyle boyatın, sonra planı o kareyle birlikte bir video modeline verin. Maskeyi Claude'a tarif ederken pencerenin her saniyede nerede olacağını ve neyi ortadan keseceğini söyleyin.

**Ücretsiz mi?** Hayır. Boyalı katman için toplam 7.648 Magnific kredisi harcandı (Magnific Pro abonelik); bunun 6.820'si yedi planın Kling ile boyanmasına, 828'i kullanılmayan bir Hailuo denemesine gitti. Stil kareleri Magnific'in sınırsız görsel modunda kredi harcamadan üretildi. Maskeyi yazan Claude Code için bir Claude aboneliği gerekiyor. Python ve ffmpeg ücretsiz.

**Ne kadar sürüyor?** Bütün iş yaklaşık iki saat sürdü: kurgu yaklaşık 30 dakika, stil denemeleri dahil boyalı katman yaklaşık 35 dakika, maske dört geri bildirim turuyla yaklaşık 1 saat 20 dakika. Kling'deki ilk plan yaklaşık 4 dakikada, kalan altı plan birlikte yaklaşık 2,5 dakikada döndü. Maskenin tam render'ı yaklaşık bir dakika sürüyor.
