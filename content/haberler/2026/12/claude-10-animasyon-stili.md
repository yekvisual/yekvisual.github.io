---
baslik: "Video kredisi harcamadan 10 animasyon stili: hepsini Claude'a kodla yaptırdık"
tarih: 2026-12-02
yayin: 2026-12-02
kategori: video
puan: 4
ozet: "Navigasyon haritasından jet motoru ayrıştırmasına 10 farklı animasyon stilini, hiçbir video üretim modeli kullanmadan, Claude'a kod yazdırarak ürettik. Her stil Remotion'da birkaç yüz satırlık bir React bileşeni; 30 saniyelik videonun tamamı bir masaüstü bilgisayarda 35 saniyede çıkıyor. Kullandığımız 10 promptu ve çalışma düzenini bir rehberde topladık."
neden_onemli: "Metinden video üreten modeller sahne çekmekte iyi, ama harita üstünde ilerleyen bir rota, kendini çizen bir şema ya da parçalarına ayrılan bir makine her denemede biraz farklı ve çoğu zaman yamuk çıkıyor; her deneme de kredi harcıyor. Kodla üretilen animasyonda her kare bir formülün sonucu: video her render'da birebir aynı çıkıyor, bir yazıyı ya da rengi değiştirmek tek satırı düzeltmek demek. Eskiden bunun için After Effects ya da kod bilmek gerekiyordu; artık ne istediğinizi Türkçe tarif etmeniz yetiyor."
yekvisual_notu: "Bu videoyu kendim yaptım; tarafsız bir değerlendirme değil, deneme notu olarak okuyun. İşin en uzun kısmı kodu yazdırmak değil, karelere bakıp neyin değişeceğini tarif etmekti: sonuca sekiz sürümde vardım, iki stili listeden çıkardım. Kod yazmanız gerekmiyor, ama ne istediğinizi kare kare düşünebilmeniz gerekiyor. Rehberdeki promptlar başlangıç noktası; ilk denemede videodakinin aynısını beklemeyin."
ucretsiz: null
acik_kaynak: false
zorluk: orta
sirket: YEK Lab
model: Claude + Remotion
etiketler: [claude, claude code, remotion, animasyon, motion design, reels, dikey video, prompt]
kart: animasyon-stilleri
kapak: ./claude-10-animasyon-stili/kapak.webp
kapak_kaynak: "Videodaki 10 stilden kareler. Görsel: YEK Lab"
medya:
  - { tip: video, src: "./claude-10-animasyon-stili/10-animasyon-stili.mp4", alt: "30 saniyelik dikey video: solda numaralı liste, sağdaki pencerede 10 animasyon stili adı söylendiği anda sırayla oynuyor. Sesli.", kaynak: "YEK Lab" }
kaynaklar:
  - { ad: "Remotion", url: "https://www.remotion.dev" }
  - { ad: "Remotion lisansı", url: "https://www.remotion.dev/license" }
  - { ad: "Remotion: render komutu ve ayarları", url: "https://www.remotion.dev/docs/cli/render" }
---

## Ne yaptık?

Yaklaşık 30 saniyelik dikey bir Reels hazırladık. Seslendirme 10 stilin adını sırayla sayıyor; ekranda her stil, adı söylendiği anda, o stilde gerçekten çalışan bir animasyonla görünüyor:

- **3D harita:** eğik açıdan bakılan bir şehir haritasında adres tarifi; rota kendini çiziyor, üstteki kart "Sağa dön", "Sola dön", "Hedefe vardınız" diye değişiyor.
- **Zaman çizelgesi:** dikey bir zaman ekseninde Fikir, Senaryo, Ses, Kod ve Reels durakları.
- **Çubuk adam:** mürekkep çizgilerle koşan, bir "render" kutusunun üstünden zıplayan ve el sallayan bir figür.
- **İzometrik animasyon:** bir içerik üreticisinin stüdyo odası; kamera, halka ışık ve bitki yukarıdan düşüp yerine oturuyor.
- **Hareketli tipografi:** "Kod yaz, video çıksın." cümlesi, her kelime farklı bir hareketle.
- **Karalama animasyonu:** defter sayfasında keçeli kalemle kendini çizen bir ampul ve "fikir!" yazısı.
- **Küresel bağlantılar:** noktalardan oluşan dönen bir dünyada İstanbul'dan beş şehre uzanan yaylar.
- **Grafik animasyonu:** çubuk, halka ve çizgi grafikten oluşan bir panel (örnek veriyle).
- **Teknik şema:** mavi kopya üstünde kendini çizen bir fotoğraf makinesi.
- **3D ayrıştırma:** ışıklı 3D bir jet motoru; fan, kompresör, yanma odası, türbin ve egzoz olarak parçalarına ayrılıyor.

Hepsi tek bir çerçevenin içinde: solda numaralı liste, sağda dikey bir pencere. Videonun kendisi iddianın kanıtı; içinde video modeliyle üretilmiş, stok ya da hazır şablondan alınmış tek kare yok.

## Nasıl yapıldı?

Araçlar: Claude (kodu yazan), [Remotion](https://www.remotion.dev) (React ile video yapan, kodu herkese açık bir kütüphane), Node.js ve ses kontrolü için ffmpeg.

1. **Önce ses.** Seslendirmeyi kaydettik, yerelde Whisper ile yazıya döktük ve her stil tam 2 saniye sürecek şekilde yeniden dizdik (120 BPM'de bir ölçü). Görüntü bu ızgaraya oturuyor; müzik sonradan aynı ızgaraya eklenebiliyor.
2. **Ortak çerçeve.** Başlık, numaralı liste ve dikey pencere bir kez yazıldı; on stilin hepsi aynı çerçevenin içinde oynuyor. Seri bu yüzden tek elden çıkmış gibi duruyor.
3. **Her stil ayrı bir bileşen.** Her stil için Claude'a ne görmek istediğimizi, hangi saniyede ne olacağını tarif ettik. Claude her birini ayrı bir dosya olarak yazdı ve ayrıca tek başına önizlenebilir hâle getirdi.
4. **Kareye bakarak düzeltme.** Her stilin birkaç karesini resim olarak alıp baktık: yazı taşıyor mu, Instagram düğmelerinin altında önemli bir şey kalıyor mu, ilk karede stil tanınıyor mu? Sonuca sekiz sürümde vardık; renkleri sitemizin kendi renklerine çekmek, bazı stilleri değiştirmek ve ikisini listeden çıkarmak bu turlarda oldu.
5. **Render ve kontrol.** Video tek komutla çıkıyor. Sonra ffmpeg ile çözünürlüğü, kare sayısını, ses seviyesini ve donan kare olup olmadığını kontrol ettik.

Teknik birkaç not: 3D görünen sahnelerin çoğu (harita, izometrik oda) SVG üstünde perspektif hesabıyla çiziliyor; jet motoru ise doğrudan WebGL ile, gerçek ışık ve metal yüzeylerle. Bütün hareket kare numarasından hesaplanıyor; rastgele görünen her şey sabit bir tohumdan geliyor. Bu yüzden aynı kod her seferinde aynı videoyu veriyor.

## Kimin işine yarar?

- **Reels ve Shorts üretenler:** Liste videoları, ürün tanıtımları ve açıklayıcı içerikler için yeniden kullanılabilir bir animasyon kütüphanesi kurmak isteyenler.
- **Eğitim içeriği hazırlayanlar:** Zaman çizelgesi, şema, grafik ve harita gibi bilgi anlatan animasyonlar, her seferinde aynı ve düzeltilebilir şekilde.
- **Markalar ve ajanslar:** Kendi renkleri ve yazı tipleriyle, şablon görünümünden uzak animasyonlar. Bir yazıyı değiştirip aynı videonun on farklı sürümünü çıkarmak dakikalar sürüyor.
- **Motion tasarıma meraklı ama After Effects bilmeyenler:** Kod yazmanız gerekmiyor, ama ne istediğinizi açık tarif edebilmeniz gerekiyor.

## Nasıl denenir?

Kullandığımız 10 promptu, kurulum adımlarını ve dikkat edilecekleri bir rehberde topladık: [10 animasyon stili rehberi](/bilmeniz-gerekenler/animasyon-stilleri/). [PDF olarak da indirebilirsiniz](/indir/10-animasyon-stili.pdf).

Kısaca başlamak için: Claude'a bilgisayarınızda yeni bir Remotion projesi kurdurun, 1080×1920 ve 30 fps bir dikey kompozisyon açtırın, sonra rehberdeki promptlardan birini konusunu kendinize göre değiştirerek verin. İlk sonucu Remotion Studio'da izleyip ne değişsin istiyorsanız Türkçe söyleyin.

**Ücretsiz mi?** Video üretim kredisi gitmiyor ve render'ı kendi bilgisayarınız yapıyor. Remotion, bireysel kullanıcılar ve en fazla 3 kişilik şirketler için ücretsiz; ticari kullanım da buna dahil. Daha büyük şirketler için ücretli şirket lisansı gerekiyor. Kodu yazan Claude için ise bir Claude aboneliği gerekiyor; bu iş gibi çok dosyalı bir projede Claude Code'u (Claude'un kod yazan ve bilgisayarınızda komut çalıştırabilen sürümü) kullandık.

**Ne kadar sürüyor?** Kurulum bir kez yapılıyor. Basit bir stil (çubuk adam, grafik) birkaç mesajda çıkıyor; 3D ayrıştırma gibi karmaşık bir sahne daha fazla tur istiyor. 30 saniyelik videonun render'ı Intel i9 işlemcili bir masaüstü bilgisayarda yaklaşık 35 saniye sürdü.
