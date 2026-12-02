---
baslik: "Claude ile 10 animasyon stili: kurulum, çalışma düzeni ve 10 prompt"
ozet: "3D haritadan jet motoru ayrıştırmasına, video kredisi harcamadan kodla üretilen 10 animasyon stili. Remotion kurulumu, çalışma düzeni, çerçeve promptu ve videodaki 10 stilin promptları. PDF olarak da indirilebilir."
ikon: 🎞️
sira: 13
zorluk: orta
kategori: video
araclar: [claude-code, remotion]
etiketler: [remotion, claude, claude code, animasyon, motion design, kinetik tipografi, izometrik, 3d, prompt, reels]
gorsel: ./medya/animasyon-stilleri.webp
---

## Ne bu?

[Videoda](/gundem/2026/12/claude-10-animasyon-stili/) 10 farklı animasyon stilini gösterdik. Hiçbir karesi video üretim modeliyle yapılmadı: her animasyon, Claude'un yazdığı kodla [Remotion](https://www.remotion.dev)'da üretildi. Remotion, React ile video yapan, kodu herkese açık bir kütüphane; her kareyi bir web sayfası gibi çiziyor ve MP4 olarak kaydediyor. Bu sayfada kurulumu, çalışma düzenini ve videodaki 10 stilin promptlarını bulacaksınız.

**PDF olarak indirin:** [10 animasyon stili rehberi (PDF)](/indir/10-animasyon-stili.pdf)

## Ne lazım?

- **Claude:** kodu yazan. Çok dosyalı bir proje için Claude Code en rahatı; bilgisayarınızda dosya açıp komut çalıştırabiliyor.
- **Node.js (20 ya da üstü):** Remotion'ı çalıştırmak için.
- **ffmpeg (isteğe bağlı):** bitmiş videoyu kontrol etmek için.

**Ücret:** Video üretim kredisi gitmiyor; render'ı kendi bilgisayarınız yapıyor. Remotion, bireyler ve en fazla 3 kişilik şirketler için ücretsiz, ticari kullanım dahil; daha büyük şirketler [şirket lisansı](https://www.remotion.dev/license) almalı. Claude için bir Claude aboneliği gerekiyor.

## Kurulum promptu (bir kez)

```text
Bilgisayarımda yeni bir Remotion projesi kur (npx create-video@latest, boş şablon). 1080×1920, 30 fps bir dikey kompozisyon hazırla ve Remotion Studio'yu aç. Bütün animasyonlar useCurrentFrame() ile kare kare çalışsın; Math.random, Date ya da CSS animasyonu kullanma. Rastgelelik gerekirse Remotion'ın random('tohum') fonksiyonunu kullan.
```

## Nasıl yaptık?

1. **Önce ses.** Seslendirmeyi kaydedin ve yazıya dökün. Her stile eşit süre verin; biz her stile tam 2 saniye verdik (120 BPM'de bir ölçü). Görüntüyü bu zaman ızgarasına oturtun; müzik sonradan aynı ızgaraya rahatça eklenir.
2. **Ortak çerçeve.** Başlık, liste ve pencere gibi her sahnede aynı kalan kısmı bir kez yazdırın. Seri, tek elden çıkmış gibi durur.
3. **Her stil ayrı bir dosya.** Her stili ayrı bir bileşen olarak yazdırın ve ayrıca kendi kompozisyonu olarak kaydettirin. Böylece tek tek önizlenir, biri bozulunca ötekiler etkilenmez.
4. **Kareye bakarak düzeltin.** Claude'dan her stilin 0., 30. ve son karesini resim olarak almasını isteyin (`npx remotion still`). Yazı taşıyor mu, ilk karede stil tanınıyor mu, önemli bir şey Instagram düğmelerinin altında mı kalıyor? Ne değişsin istiyorsanız Türkçe söyleyin.
5. **Render ve kontrol.** Videoyu tek komutla çıkarın, sonra ffmpeg ile çözünürlüğü, kare sayısını ve ses seviyesini kontrol ettirin.

## Çerçeve promptu

Videodaki düzen: solda numaralı liste, sağda dikey pencere. Renkleri ve yazı tiplerini kendi markanıza göre değiştirin.

```text
1080×1920 bir çerçeve kur. Solda üstte küçük bir üst başlık ve büyük bir serif başlık olsun, altında 10 satırlık numaralı bir stil listesi. Şimdi gösterilen stilin adı koyu bir hap içinde görünsün, geçmiş stiller soluk, gelecekler yalnız numara. Sağda yuvarlak köşeli, ince kenarlı beyaz bir dikey pencere olsun (9:16); her stil bu pencerenin içinde 540×960 bir tuvale çizilsin. Stiller arasında yeni sahne sağdan kayarak gelsin. Instagram arayüzü üstteki 220 ve alttaki 520 pikseli, sağ alttaki düğmeler de sağ kenarı kapatıyor; önemli hiçbir şeyi oraya koyma.
```

## 10 stilin promptları

Her prompt tek başına 6 saniyelik, 1080×1920, 30 fps bir sahne için yazıldı. Videodaki gibi her stile 2 saniye ayıracaksanız süreyi promptta değiştirin. Konuyu, renkleri ve yazıları kendinize göre değiştirin. İlk sonuç nadiren son sonuç olur; kareye bakıp "şu daha büyük olsun, şu daha geç gelsin" demek işin doğal parçası.

![İlk beş stil: 3D harita, Zaman çizelgesi, Çubuk adam, İzometrik animasyon, Hareketli tipografi](./medya/animasyon-stilleri/ilk.webp)

### 1. 3D harita (adres tarifi)

```text
Eğik açıdan bakılan, gerçek perspektifli 3D bir şehir haritası yap: alçak binalar, bir nehir, bir park ve küçük sokak adları. Bir başlangıç noktasından hedefe kalın turuncu bir rota kendini çizsin; rota üstünde bir navigasyon imleci ilerlesin, kamera onu takip edip hafifçe dönsün. Üstte beyaz bir yol tarifi kartı "Sağa dön", "Sola dön", "Hedefe vardınız" diye sırayla değişsin; sonda hedef iğnesi sekerek düşsün. Mesafe ve süre yazma.
```

### 2. Zaman çizelgesi

```text
Yukarıdan aşağı akan dikey bir zaman ekseni yap: kenarlarda cetvel çentikleri, ekseni yatay kesen bir oynatma çizgisi. Beş durak (Fikir, Senaryo, Ses, Kod, Reels) eksenin sağına ve soluna sırayla beyaz kartlar olarak gelsin; her kartta çizgi bir ikon ve "ŞİMDİ", "TAMAM", "SIRADA" etiketi olsun. Geçilen eksen turuncu dolsun, gelecek kısım kesik çizgi kalsın, kamera ekseni takip etsin. Tarih ya da yıl yazma.
```

### 3. Çubuk adam

```text
Krem bir kâğıt üstünde, tek bir zemin çizgisinde koşan kalın mürekkep çizgili bir çubuk adam çiz; dizleri ve dirsekleri gerçekten bükülsün (basit IK). Önündeki dolan bir "render" kutusunun üstünden zıplasın, inişte dizleri bükülsün ve iki küçük toz bulutu çıksın, sonda kameraya dönüp el sallasın. Tek renk vurgu turuncu olsun. Çizgiler el çizimi gibi her 3 karede bir hafifçe titresin.
```

### 4. İzometrik animasyon

```text
İzometrik (30°) bir içerik üreticisi odası çiz: iki duvar, raf, masa, ekranında renkli bloklar kayan bir monitör, tripodda kamera, halka ışık ve saksı. Kamera, halka ışık ve bitki sırayla yukarıdan düşüp sekerek yerine otursun, gölgeleri büyüsün. Sonda halka ışık yansın ve odaya sıcak bir ışık yayılsın. Düz renkler kullan, her yüz ayrı bir ton olsun.
```

### 5. Hareketli tipografi

```text
"Kod yaz, video çıksın." cümlesini kinetik tipografiyle yap: her kelime bir vuruşta, farklı bir hareketle girsin (maskeden yükselme, yandan kayma, harf harf düşme, sekerek oturma). Önceki kelimeler sayfada kalıp yer değiştirsin, sonunda dört satırlık düzgün bir blok oluşsun; son kelime vurgu renginde olsun. Türkçe karakterleri (ç, ı) kontrol et.
```

![Son beş stil: Karalama animasyonu, Küresel bağlantılar, Grafik animasyonu, Teknik şema, 3D ayrıştırma](./medya/animasyon-stilleri/son.webp)

### 6. Karalama animasyonu

```text
Kareli bir defter sayfası üstünde keçeli kalemle kendini çizen bir ampul, ondan aşağı kıvrılan bir ok ve el yazısıyla "fikir!" yap (stroke-dashoffset). Çizginin ucunu bir kalem takip etsin, çizgiler el çizimi gibi hafifçe titresin. Sonda ampulün etrafına turuncu ışık çizgileri gelsin.
```

### 7. Küresel bağlantılar

```text
Noktalardan oluşan, yavaşça dönen koyu mavi bir dünya küresi yap; kara noktalarını Natural Earth kara verisinden örnekle (kamu malı). İstanbul'dan beş şehre (Londra, New York, Dubai, Tokyo, Lagos) sırayla parlayan büyük daire yayları çıksın, yayların üstünde ışık atımları kaysın, varışta halka dalgası olsun.
```

### 8. Grafik animasyonu

```text
Açık renkli bir panelde üç kart yap: sekerek büyüyen bir çubuk grafik (gün adlarıyla), üç dilimle dolan bir halka grafik (göstergesiyle) ve kendini çizen bir çizgi grafik. Her kartın bir başlığı ve "örnek veri" etiketi olsun. Verilerimi şuraya yazıyorum: <verileriniz>. Veri vermediysem sabit örnek değerler kullan.
```

### 9. Teknik şema

```text
Lacivert bir mavi kopya zemininde, ızgara üstünde ince beyaz çizgilerle bir fotoğraf makinesinin ön ve üst görünüşü kendini çizsin; gizli parçalar kesik çizgiyle gösterilsin. Ölçü okları ve numaralı açıklama balonları (mercek, vizör, deklanşör, gövde) sırayla gelsin. Sol altta küçük bir antet olsun.
```

### 10. 3D ayrıştırma

```text
Ham WebGL ile ışıklı, gerçekçi 3D bir jet motoru (turbofan) yap; dikey dursun, yavaşça dönsün, fan bıçakları sürekli dönsün. Gerçekçi malzeme kullan: krem kaporta, metal bıçaklar, ısıdan renk değiştirmiş egzoz; anahtar, dolgu ve kenar ışığı ile zeminde yumuşak gölge. Bir vuruşta parçalarına ayrılsın (fan, kompresör, yanma odası, türbin, egzoz, kaporta); parçaların yanında ince çizgili etiketler sırayla çıksın, sonda parçalar hafifçe toparlansın.
```

## İşimize yarayanlar

- **İlk kare kuralı.** İzleyici her stili 2 saniye görüyor. Boş bir pencereden başlayıp kurulmayı bekletmeyin; stil ilk karede tanınsın, en etkileyici an ortaya gelsin.
- **Hareket hiç durmasın.** Son karede donup kalan sahne, videoda takılma gibi görünüyor. Vuruşlar arasında bile küçük bir hareket bırakın.
- **Glitch'e dikkat.** Bir iki karelik kayma ve renk ayrışması efekti, telefonda video takılıyor gibi algılanabiliyor.
- **Referans verin, ama kimliğinizi koruyun.** Beğendiğiniz bir videoyu düzen ve kalite için örnek gösterin; renk ve yazı tipini kendi markanızdan aldırın.
- **Önce tek bir kare.** On sahneyi birden yazdırmadan önce çerçeveyi ve tek bir sahneyi görüp onaylayın. Yön en ucuz o an değişir.
- **Uydurma sayı yok.** Grafiklerde gerçek veri gibi görünen sayı kullanacaksanız gerçeğini verin, yoksa "örnek veri" yazın.
- **Instagram güvenli alanı.** Üstteki ve alttaki şeritler ile sağ alttaki düğmeler içeriği kapatıyor. Yazıları ve önemli öğeleri sola ve ortaya yerleştirin.

## Render komutu

Yavaş harekette kare kare kalite için PNG kare ve düşük CRF kullandık:

```bash
npx remotion render src/index.ts <kompozisyon-adı> out/video.mp4 --codec h264 --crf 14 --image-format png
```

Bitince Claude'dan ffmpeg ile şunları kontrol etmesini isteyin: 1080×1920, 30 fps, beklenen kare sayısı, ses seviyesi (konuşma için yaklaşık −14 ile −16 LUFS arası) ve ardışık özdeş kare olmaması.

**3D için not:** 3D görünen sahnelerin çoğunu (harita, izometrik oda) SVG üstünde perspektif hesabıyla çizdirdik; yeni bir paket gerekmedi. Gerçek ışık ve metal yüzey istediğiniz yerde (jet motoru) ham WebGL kullandırdık. WebGL sahnesi render'da siyah çıkarsa `--gl=angle` ile deneyin.
