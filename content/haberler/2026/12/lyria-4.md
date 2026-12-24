---
baslik: "Mırıldandığınız melodiden şarkı, tek bölümü yeniden yazma: Google Lyria 4"
tarih: 2026-12-15
yayin: 2026-12-24
kategori: ses
puan: 4
ozet: "Google DeepMind, 15 Aralık'ta müzik modeli Lyria 4'ü yayınladı. Model şarkıyı üretmeden önce zaman kodlu bir plan çıkarıyor, 45 saniyeden 5 dakikaya kadar parça yapıyor ve mırıldanma, enstrüman kaydı ya da kısa bir stil örneğini referans alabiliyor. Şarkının yalnız bir bölümünü yeniden yazmak, enstrümanları değiştirmek ve türünü dönüştürmek de mümkün."
neden_onemli: "Müzik modelleri şimdiye kadar çoğunlukla 'tarif et, parçayı al' mantığıyla çalışıyordu; beğenmediğiniz tek bir nakarat için bütün parçayı yeniden üretmek gerekiyordu. Lyria 4 bölüm bölüm düzenlemeye izin veriyor. Video için müzik hazırlayanlar, parçayı kurgunun kesimlerine göre şekillendirmeye bir adım daha yaklaşıyor."
yekvisual_notu: "Henüz denemedim. Benim için en ilginç kısım kendi kaydımı referans vermek: bir gitar döngüsü verip etrafına parça kurdurmayı Flow Music'te deneyeceğim. Şarkı sözü çevirisinde Türkçe yok; Türkçe sözlü parçada telaffuzu ayrıca dinlemek lazım."
ucretsiz: null
acik_kaynak: false
zorluk: yeni
sirket: Google
model: Lyria 4
etiketler: [lyria, lyria 4, google, deepmind, müzik, flow music, gemini api, synthid]
kapak: ./lyria-4/kapak.webp
kapak_kaynak: "Görsel: YEK Lab"
kaynaklar:
  - { ad: "Google: Lyria 4: Evolving music generation into co-production", url: "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/" }
---

## Neler yeni?

Google'ın 15 Aralık tarihli duyurusuna göre:

- **Önce plan:** Lyria 4 ses üretmeden önce bölümleri, tempoyu (BPM), enstrümanları, stili ve sözleri içeren zaman kodlu bir taslak çıkarıyor. Parçalar 45 saniye ile 5 dakika arası.
- **Ses referansı:** Tek bir enstrüman kaydı (davul, gitar döngüsü, synth ya da vokal), mırıldandığınız bir melodi, 5 ile 20 saniyelik bir stil örneği ya da bir ses kaydı verebiliyorsunuz.
- **Bölüm düzenleme:** Şarkının belirli bir aralığındaki sözleri ya da enstrümantal kısmı değiştirip gerisini olduğu gibi bırakabiliyorsunuz. Vokal ve melodiyi koruyup enstrümanları yeniden düzenlemek ya da parçayı başka bir türe çevirmek de mümkün.
- **Söz çevirisi:** Nakaratı ya da bütün şarkıyı İngilizce, İspanyolca, Fransızca, İtalyanca, Portekizce ya da Japoncaya çeviriyor; şarkıcının ses rengi, melodi ve ritim korunuyor.
- **Ses kalitesi:** 48 kHz çıktı.

## Nerede kullanılıyor?

- **Google Flow Music:** İlk günden açık. Kendi kaydınızı getirebiliyor, bölüm ve enstrüman düzenleyip parçayı ses düzenleme programınıza (DAW) aktarabiliyorsunuz.
- **Gemini API ve Google AI Studio:** AI Studio'daki Music Playground'da üretim ve düzenleme. API'ye yalnız enstrümantal kayıt yüklenebiliyor; vokal, mırıldanma ve ses kaydı yüklemeye izin yok.
- **Gemini uygulaması:** Uygun Google AI Ultra aboneleri için erken önizleme. Düzenleme ve daha geniş erişim önümüzdeki aylarda geliyor.
- **YouTube:** Shorts'taki Dream Track'te kullanıma açılıyor, YouTube Studio'ya yakında geliyor.

Duyuru fiyat ve ülke bilgisi vermiyor; ses yükleme gibi bazı özelliklerin ürüne ve bölgeye göre değiştiğini söylüyor.

## Filigran

Üretilen ya da düzenlenen her parçada duyulmayan bir SynthID filigranı var. Bir parçanın Lyria ile yapılıp yapılmadığını Gemini uygulamasındaki ses doğrulamasıyla ya da synthid.com'daki tespit sayfasıyla kontrol edebiliyorsunuz.

## Sınırlar

- Google'a göre yoğun bir miksin içindeki çok kısa düzeltmeler, ince miks ayarları, karmaşık ölçü değişimleri ve bazı dillerde söz telaffuzu hâlâ geliştiriliyor.
- Gemini API'de belirli sanatçı ya da şarkı adlarını içeren prompt'lar engelleniyor. Diğer ürünlerde sanatçı adı genel bir ilham olarak ele alınıyor.
