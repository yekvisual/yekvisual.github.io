// Araçların hesap kısmı. Tarayıcıda ARAC adıyla, Node'da require ile kullanılır.
var ARAC = (function () {
  var CIFT = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'],
    [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  var DEGER = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };

  function romaKucuk(n) {
    var s = '';
    for (var i = 0; i < CIFT.length; i++) while (n >= CIFT[i][0]) { s += CIFT[i][1]; n -= CIFT[i][0]; }
    return s;
  }

  // 1–3.999.999 arası tam sayıyı Roma rakamına çevirir.
  // 4000 ve üstünde binler basamağı üstü çizgili (×1000) yazılır: { binler: 'V', kalan: 'CC' }
  function romaYaz(n) {
    if (!Number.isInteger(n) || n < 1 || n > 3999999) return null;
    if (n < 4000) return { binler: '', kalan: romaKucuk(n) };
    return { binler: romaKucuk(Math.floor(n / 1000)), kalan: romaKucuk(n % 1000) };
  }

  // Roma rakamını okur. Yazıtlarda görülen toplamalı biçimleri de (IIII, VIIII) kabul eder.
  // Dönen: { deger, olagan } ya da hata için { hata }
  function romaOku(metin) {
    var s = String(metin || '').toUpperCase().replace(/\s+/g, '');
    if (!s) return { hata: 'bos' };
    if (!/^[IVXLCDM]+$/.test(s)) return { hata: 'harf' };
    // Her basamak ya çıkarmalı (IV, IX) ya da en çok dört yinelemeli toplamalı (IIII, VIIII) olabilir.
    // "IC", "VX", "IIV" gibi dizilişler bu kalıba uymaz.
    if (!/^M*(CM|CD|D?C{0,4})(XC|XL|L?X{0,4})(IX|IV|V?I{0,4})$/.test(s)) return { hata: 'dizilis' };
    var toplam = 0;
    for (var i = 0; i < s.length; i++) {
      var d = DEGER[s[i]], sonraki = DEGER[s[i + 1]] || 0;
      toplam += d < sonraki ? -d : d;
    }
    var olagan = toplam < 4000 ? romaKucuk(toplam) : null;
    return { deger: toplam, olagan: olagan, ayni: olagan === s };
  }

  // Takvim: yil pozitif tam sayı, cag 'MO' ya da 'MS'. Yıl sıfır yoktur (MÖ 1'den sonra MS 1 gelir).
  function bpHesapla(yil, cag) {
    return cag === 'MO' ? 1949 + yil : 1950 - yil;
  }
  function bpdenYil(bp) {
    var a = 1950 - bp; // astronomik yıl
    return a >= 1 ? { yil: a, cag: 'MS' } : { yil: 1 - a, cag: 'MO' };
  }
  function kacYilOnce(yil, cag, bugun) {
    return cag === 'MO' ? bugun + yil - 1 : bugun - yil;
  }
  function yuzyil(yil) { return Math.ceil(yil / 100); }
  function binyil(yil) { return Math.ceil(yil / 1000); }
  function isaretli(yil, cag) { return cag === 'MO' ? -yil : yil; }

  // Verilen işaretli yılı kapsayan dönemler (bitiş yılı bir sonraki döneme sayılır).
  function donemleri(isaretliYil, donemler) {
    return donemler.filter(function (d) { return isaretliYil >= d.bas && isaretliYil < d.bit; });
  }

  return { romaYaz: romaYaz, romaOku: romaOku, bpHesapla: bpHesapla, bpdenYil: bpdenYil,
    kacYilOnce: kacYilOnce, yuzyil: yuzyil, binyil: binyil, isaretli: isaretli, donemleri: donemleri };
})();
if (typeof module !== 'undefined') module.exports = ARAC;
