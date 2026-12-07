---
baslik: "Aynı prompt, 4 Claude modeli: kendi kendini kuran voxel İstanbul"
tarih: 2026-12-07
yayin: 2026-12-07
kategori: araclar
puan: 4
ozet: "Claude'un dört modeline (Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5) aynı promptu verdik: 1923'ten 2026'ya kendi kendini kuran, küplerden bir İstanbul. Her model tek bir HTML dosyası yazdı. Süreler 9 ile 34 dakika, API liste fiyatıyla karşılıkları 24 ile 517 lira arasında çıktı. Promptun tam metni, süre ve maliyet tablosu ve dört sayfanın çalışan hâli aşağıda."
neden_onemli: "Model seçerken çoğumuz bir sıralama tablosuna bakıyoruz. Aynı işi dört modele yan yana verince fark somutlaşıyor: en pahalı model en ucuzun yaklaşık 21 katı tuttu, ama en ucuz model de çalışan bir şehir çıkardı. Hangi iş için hangi modelin yettiğini görmek, abonelik sınırını ya da API bütçesini hesaplayan herkesin işine yarar."
yekvisual_notu: "Her modeli yalnızca bir kez çalıştırdım; tek deneme bir sıralama kanıtlamaz, aynı modeli yeniden çalıştırınca süre de sonuç da değişir. Fable 5.2'yi Mac'te, öteki üç modeli Windows'ta çalıştırdım. Kazananı ben seçmedim: dört sayfa aşağıda, açıp kendiniz karşılaştırın."
ucretsiz: null
acik_kaynak: false
zorluk: orta
sirket: Anthropic
model: Claude Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5
etiketler: [claude, anthropic, fable 5.2, opus 5.5, sonnet 5.5, haiku 5.5, claude code, three.js, voxel, istanbul, prompt, model karşılaştırma, reels]
kapak: ./claude-voxel-istanbul-4-model/kapak.webp
kapak_kaynak: "Dört sayfanın 17. saniyesi: üstte Fable 5.2 ve Opus 5.5, altta Sonnet 5.5 ve Haiku 5.5. Görsel: YEK Lab"
medya:
  - { tip: video, src: "./claude-voxel-istanbul-4-model/voxel-istanbul-4-model.mp4", alt: "20 saniyelik dikey video: ekran dört yatay şeride bölünmüş; yukarıdan aşağı Fable 5.2, Opus 5.5, Sonnet 5.5 ve Haiku 5.5'in yazdığı küplerden İstanbul aynı anda kuruluyor. Her şeritte modelin adı, lira karşılığı ve süresi yazıyor. 12. saniyeden sonra gece oluyor. Sessiz.", kaynak: "YEK Lab" }
kaynaklar:
  - { ad: "Videonun Reels gönderisi", url: "https://www.instagram.com/reel/Dgm3YG3Ih8k/" }
  - { ad: "Claude", url: "https://claude.ai" }
  - { ad: "Claude Code", url: "https://claude.com/product/claude-code" }
  - { ad: "Anthropic: API fiyat listesi", url: "https://platform.claude.com/docs/en/about-claude/pricing" }
  - { ad: "Three.js", url: "https://threejs.org/" }
---

## Ne yaptık?

Claude'un dört modeline kelimesi kelimesine aynı görevi verdim: küplerden (voxel) bir İstanbul yap. Şehir 1923'ten 2026'ya kendi kendine kurulsun, sonra gece olsun, kamera Boğaz'ın üstünden uçsun.

Her model tek bir HTML dosyası yazdı. İşin içinde görsel ya da video üreten bir model yok; ekrandaki her şey tarayıcıda çalışan kod (Three.js). Dört sayfayı kare kare kaydedip tek videoda üst üste dizdim. Videoyu [Reels'te](https://www.instagram.com/reel/Dgm3YG3Ih8k/) de paylaştım.

Kurallar şunlardı:

- Her model [Claude Code](https://claude.com/product/claude-code)'da kendi oturumunda çalıştı. Başka modelin dosyasına bakmadı, bana soru sormadı.
- Her modele tek deneme hakkı verdim. Çıkan sayfaya sonradan dokunmadım, düzeltme de istemedim.
- Videodaki görüntüler bu sayfaların kaydı; üstüne yalnızca model adı, fiyat ve süre etiketlerini ekledim.

## Süre ve maliyet

| Model | Süre | API karşılığı | Lira karşılığı | Yazdığı dosya |
|---|---|---|---|---|
| Fable 5.2 | 30 dk 38 sn | $10,16 | ₺517,09 | 64 KB |
| Opus 5.5 | 29 dk 04 sn | $6,39 | ₺325,10 | 72 KB |
| Sonnet 5.5 | 33 dk 55 sn | $4,06 | ₺206,70 | 49 KB |
| Haiku 5.5 | 9 dk 30 sn | $0,48 | ₺24,48 | 34 KB |

Rakamların nereden geldiği:

- **Süre:** Görevi verdiğim andan modelin son cevabına kadar geçen süre. Fable, Opus ve Sonnet bu sürede kodu yazdı, sayfayı kendi açıp denedi ve hatalarını düzeltti. Haiku sayfayı tarayıcıda deneyemedi; yine de sayfası hatasız çalışıyor.
- **Maliyet:** Denemeyi abonelikle yaptım, bu parayı ayrıca ödemedim. Tablodaki rakam, her oturumun harcadığı token sayısının [Anthropic'in API liste fiyatıyla](https://platform.claude.com/docs/en/about-claude/pricing) çarpımı. Yani "aynı işi API üzerinden yaptırsaydım bu kadar tutardı" demek.
- **Kur:** 1 dolar yaklaşık 50,9 lira (4 Aralık 2026).
- **Hesaptaki varsayımlar:** Önbelleğe yazma dört modelde de 5 dakikalık tarifeden sayıldı. Fable oturumunda önbellek 1 saatlikti; o tarifeyle Fable'ın rakamı yaklaşık 11,78 dolar çıkıyor. Dört modelde aynı formül kalsın diye tabloyu değiştirmedim. Haiku 5.5'te 100 bin token'ı aşan isteklere liste fiyatındaki yüksek tarife uygulandı.

## Dört sayfayı kendiniz açın

Modellerin yazdığı dosyalar, hiç değiştirilmeden:

- [Fable 5.2'nin İstanbul'u](/deney/voxel-istanbul/fable-5-2.html)
- [Opus 5.5'in İstanbul'u](/deney/voxel-istanbul/opus-5-5.html)
- [Sonnet 5.5'in İstanbul'u](/deney/voxel-istanbul/sonnet-5-5.html)
- [Haiku 5.5'in İstanbul'u](/deney/voxel-istanbul/haiku-5-5.html)

Sayfa açılınca 20 saniyelik gösteri kendiliğinden başlıyor. Yeniden izlemek için sayfayı yenileyin. Telefon boyutunda bir ekranda da denedim, dördü de açılıyor; ama kadraj geniş ekrana göre kuruldu, videodaki görüntüyü bilgisayarda görürsünüz.

## Promptun tam metni

Dört modele verdiğim metin bu. Sondaki "Teknik kurallar" bölümü sayfayı kare kare kaydedebilmek içindi; video çekmeyecekseniz o bölüme ihtiyacınız yok.

```text
Kendi kendini inşa eden, voxel (küp) tarzında bir İstanbul yap. Tek bir HTML dosyası olsun, Three.js kullan.

## Sahne
- Denizin ortasında bir ada. Ada, Boğaz ile ikiye ayrılıyor: bir yanı Avrupa, bir yanı Asya yakası.
- Şehir 1923'ten 2026'ya kendi kendine kuruluyor. Önce yollar ve küçük evler, sonra apartmanlar, en sonda gökdelenler.
- İstanbul'u tanıtan öğeler olsun: kubbeli ve minareli camiler (tarihi yarımada), Galata Kulesi, Boğaz'da giden vapurlar, sırayla kurulan Boğaz köprüleri (1973, 1988, 2016), Avrupa yakasında bir gökdelen kümesi, Asya yakasında bir tepede yüksek bir TV kulesi.
- Yollarda arabalar, denizde gemiler hareket etsin. Nüfus ve bina sayısı yıllarla artsın.
- Işık gündüzden gün batımına, sonra geceye geçsin. Gece pencereler, köprüler ve kule yansın.
- Sol üst köşede küçük bir sayaç paneli: YIL, NÜFUS, BİNA, ARABA (Türkçe etiketler). Başka yazı, logo ya da başlık koyma.

## Zaman ve kamera (toplam 20 saniye)
- 0–12 sn: Kamera havadan, adanın çevresinde yavaşça döner; şehrin kuruluşu görünür. Yıl 1923 → 2026.
- 12–20 sn: Gece olur. Kamera alçalıp Boğaz'ın üstünden, su seviyesine yakın uçar, bir köprünün altından geçer ve en yüksek ışıklı kuleye/silüete bakarak biter.
- 20. saniyede durur (döngüye girmez; normal açılışta baştan tekrar edebilir).

## Teknik kurallar (kayıt için şart)
- Tek dosya: `<model-adı>.html`. Başka dosya, resim, model yükleme yok; her şey kodla üretilsin. Three.js'i CDN'den importmap ile al (ör. `https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js`).
- Görüntü 3:1 geniş bir şerit olarak (ör. 1440×480) kaydedilecek. Kadraj bu oranda iyi görünmeli, ama her pencere boyutunda çalışmalı.
- `window.__DURATION = 20` tanımla.
- `window.__setTime(t)` fonksiyonu yaz: sahnenin tamamını (inşaat durumu, ışık, kamera, araçlar, sayaçlar) tam olarak `t` saniyesine getirip bir kare çizsin. Sonuç yalnızca `t`'ye bağlı olsun (sabit tohumlu rastgelelik, `Math.random` yok). Böylece sahne kare kare kaydedilebilir.
- Adres `?capture=1` ile açılınca kendi kendine oynamasın, yalnız `__setTime` ile ilerlesin. Normal açılışta gerçek zamanlı oynasın.
- Normal bir dizüstünde akıcı çalışsın (InstancedMesh vb. kullan).
```

## Kısa sürüm

Instagram'da DM ile gönderdiğimiz sürüm bu; kayıt kuralları yok. Dört sayfa da yukarıdaki tam metinle yazıldı, kısa sürümü modellerle ayrıca denemedim.

```text
Kendi kendini inşa eden, voxel (küp) tarzında bir İstanbul yap. Tek bir HTML dosyası olsun, Three.js kullan.
• Denizin ortasında bir ada; Boğaz adayı Avrupa ve Asya yakası olarak ikiye ayırsın.
• Şehir 1923'ten 2026'ya kendi kendine kurulsun: önce yollar ve küçük evler, sonra apartmanlar, en sonda gökdelenler.
• Kubbeli ve minareli camiler, Galata Kulesi, vapurlar, sırayla kurulan üç Boğaz köprüsü, bir gökdelen kümesi ve tepede bir TV kulesi olsun.
• Arabalar ve gemiler hareket etsin; nüfus ve bina sayısı yıllarla artsın.
• Gündüzden geceye geçsin; gece pencereler ve köprüler yansın.
• Sol üstte sayaç: YIL, NÜFUS, BİNA, ARABA.
• Toplam 20 sn: ilk 12 sn kamera havadan döner, sonra gece olur, kamera Boğaz'ın üstünden alçak uçup ışıklı kuleye bakarak biter.
```

## Nasıl denenir?

1. [Claude](https://claude.ai)'u açın ve promptu yapıştırın. Aynı metni başka bir modele de verebilirsiniz.
2. Modelin yazdığı kodu `.html` uzantılı bir dosyaya kaydedip tarayıcıda açın. Sayfa Three.js'i internetten yüklediği için bağlantınız açık olmalı.
3. Sonuç bizimkinden sade çıkarsa şaşırmayın. Biz modelleri Claude Code'da çalıştırdık: dosyayı yazdılar, kendileri açıp denediler, hataları düzelttiler; yarım saat bu yüzden sürdü. Sohbette tek cevapla çıkan sonucu ayrıca denemedim.

## Öğrendiklerimiz

- **Pahalı model, yavaş model demek değil.** En uzun süren Sonnet 5.5 oldu (33 dk 55 sn). Fable ve Opus da yarım saat civarında bitirdi; Haiku 9,5 dakikada.
- **Fiyat farkı süre farkından çok büyük.** En pahalı oturum en ucuzun yaklaşık 21 katı tuttu. İkisi de çalışan, 20 saniyelik bir şehir çıkardı; aradaki fark ayrıntıda ve ışıkta.
- **Belirsiz bıraktığınız yeri her model kendince dolduruyor.** Prompt, BİNA ve ARABA sayacının neyi sayacağını söylemiyordu. Fable 2.007 bina ve 860 araba, Sonnet 872 bina ve 320 araba gösteriyor. Opus 1.245.000 bina ve 3.450.000 araba, Haiku 1.100.000 bina ve 3.000.000 araba yazdı. Nüfusta dördü de 15,8 ile 16,3 milyon arasında bitiriyor.
- **"Sahne yalnızca zamana bağlı olsun" kuralı işe yaradı.** Dört model de `__setTime` fonksiyonunu yazdı; sayfaları takılma olmadan, kare kare kaydedebildim. Kodla üretilen bir sahneyi videoya çevirecekseniz bu kuralı prompta ekleyin.
