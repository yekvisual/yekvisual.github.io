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

  // ---- Yunan harfli sayılar (Milet/İyon sistemi), 1–9999 ----
  var YUNAN = [[900, 'ϡ'], [800, 'ω'], [700, 'ψ'], [600, 'χ'], [500, 'φ'], [400, 'υ'], [300, 'τ'], [200, 'σ'], [100, 'ρ'],
    [90, 'ϟ'], [80, 'π'], [70, 'ο'], [60, 'ξ'], [50, 'ν'], [40, 'μ'], [30, 'λ'], [20, 'κ'], [10, 'ι'],
    [9, 'θ'], [8, 'η'], [7, 'ζ'], [6, 'ϛ'], [5, 'ε'], [4, 'δ'], [3, 'γ'], [2, 'β'], [1, 'α']];
  var YDEGER = {};
  YUNAN.forEach(function (c) { YDEGER[c[1]] = c[0]; });
  // Aynı değerin yazıtlarda ve basılı metinlerde görülen öbür biçimleri
  YDEGER['ς'] = 6; YDEGER['ϝ'] = 6; YDEGER['ϙ'] = 90; YDEGER['ͳ'] = 900;
  function yunanBirler(n) { for (var i = 0; i < YUNAN.length; i++) if (YUNAN[i][0] === n) return YUNAN[i][1]; return ''; }

  function yunanYaz(n) {
    if (!Number.isInteger(n) || n < 1 || n > 9999) return null;
    var bin = Math.floor(n / 1000), kalan = n % 1000, s = '';
    if (bin) s += '\u0375' + yunanBirler(bin);              // sol alt işaret: bin katı
    for (var i = 0; i < YUNAN.length; i++) if (kalan >= YUNAN[i][0]) { s += YUNAN[i][1]; kalan -= YUNAN[i][0]; }
    return n % 1000 ? s + '\u02B9' : s;                      // sağ üst işaret: "bu bir sayıdır" (U+0374'ün yerleşik biçimi)
  }

  // Dönen: { deger, olagan, ayni } ya da { hata: 'bos' | 'harf' | 'bin' | 'yinelenen' }
  function yunanOku(metin) {
    var s = String(metin || '').toLowerCase().replace(/[\s\u0374\u02B9'’´΄`]/g, '');
    if (!s) return { hata: 'bos' };
    var h = Array.from(s), toplam = 0, gorulen = {};
    for (var i = 0; i < h.length; i++) {
      var binMi = h[i] === '\u0375' || h[i] === ',';
      if (binMi) i++;
      var d = YDEGER[h[i]];
      if (!d) return { hata: 'harf' };
      if (binMi) { if (d > 9) return { hata: 'bin' }; d *= 1000; }
      var basamak = String(d).length;                        // birler, onlar, yüzler, binler birer kez
      if (gorulen[basamak]) return { hata: 'yinelenen' };
      gorulen[basamak] = 1;
      toplam += d;
    }
    var olagan = yunanYaz(toplam);
    return { deger: toplam, olagan: olagan, ayni: olagan.replace(/[\u0374\u02B9\u0375]/g, '') === s.replace(/[\u0375,]/g, '') };
  }

  // ---- Kenar çapı: kiriş ve ok yüksekliğinden çemberin çapı ----
  // kiris: parçanın iki ucu arası düz uzunluk; ok: kirişin ortasından yaya dik uzaklık (aynı birim).
  function capHesapla(kiris, ok) {
    if (!(kiris > 0) || !(ok > 0)) return null;
    var r = (kiris * kiris / 4 + ok * ok) / (2 * ok);
    var yarimAci = Math.asin(Math.min(1, kiris / (2 * r))) * 180 / Math.PI;
    var aci = ok <= r ? 2 * yarimAci : 360 - 2 * yarimAci;
    return { yaricap: r, cap: 2 * r, aci: aci, yuzde: aci / 360 * 100 };
  }

  // ---- Harris matrisi ----
  // Her satır: "1 > 2, 3" (1 daha geç, üstte), "4 < 5" (4 daha erken), "6 = 7" (aynı birim), "8" (tek birim).
  // Zincir yazılabilir: "1 > 2 > 3".
  function harrisCoz(metin) {
    var ata = {}, sira = [], ham = [], hatalar = [];
    function bul(x) { while (ata[x] !== x) { ata[x] = ata[ata[x]]; x = ata[x]; } return x; }
    function tani(x) { if (!(x in ata)) { ata[x] = x; sira.push(x); } }
    String(metin || '').split(/\n/).forEach(function (satir, no) {
      var t = satir.replace(/#.*/, '').trim();
      if (!t) return;
      var parca = t.split(/([<>=])/).map(function (p) { return p.trim(); });
      var gruplar = [], isler = [];
      for (var i = 0; i < parca.length; i++) {
        if (i % 2) isler.push(parca[i]);
        else gruplar.push(parca[i].split(/[,\s]+/).filter(Boolean));
      }
      if (gruplar.some(function (g) { return !g.length; })) { hatalar.push({ satir: no + 1, tur: 'eksik' }); return; }
      gruplar.forEach(function (g) { g.forEach(tani); });
      isler.forEach(function (is, k) {
        gruplar[k].forEach(function (a) {
          gruplar[k + 1].forEach(function (b) {
            if (is === '=') ata[bul(a)] = bul(b);
            else ham.push(is === '>' ? [a, b, no + 1] : [b, a, no + 1]);
          });
        });
      });
    });

    // Eş birimleri tek düğümde topla
    var uye = {};
    sira.forEach(function (x) { var k = bul(x); (uye[k] = uye[k] || []).push(x); });
    var dugumler = Object.keys(uye).map(function (k) { return { id: k, etiket: uye[k].join(' = ') }; });
    var alt = {}, kenarVar = {};
    dugumler.forEach(function (d) { alt[d.id] = []; });
    for (var e = 0; e < ham.length; e++) {
      var u = bul(ham[e][0]), v = bul(ham[e][1]);
      if (u === v) { hatalar.push({ satir: ham[e][2], tur: 'celiski', a: ham[e][0], b: ham[e][1] }); continue; }
      if (!kenarVar[u + '\u0001' + v]) { kenarVar[u + '\u0001' + v] = 1; alt[u].push(v); }
    }

    // Döngü denetimi ve katman: kat = üstteki en uzun zincirin uzunluğu
    var giris = {}, kat = {}, kuyruk = [], islenen = 0;
    dugumler.forEach(function (d) { giris[d.id] = 0; kat[d.id] = 0; });
    dugumler.forEach(function (d) { alt[d.id].forEach(function (v) { giris[v]++; }); });
    dugumler.forEach(function (d) { if (!giris[d.id]) kuyruk.push(d.id); });
    while (kuyruk.length) {
      var x = kuyruk.shift(); islenen++;
      alt[x].forEach(function (v) {
        if (kat[x] + 1 > kat[v]) kat[v] = kat[x] + 1;
        if (--giris[v] === 0) kuyruk.push(v);
      });
    }
    if (islenen < dugumler.length) {
      var dongu = dugumler.filter(function (d) { return giris[d.id] > 0; }).map(function (d) { return d.etiket; });
      return { dugumler: [], kenarlar: [], hatalar: hatalar.concat([{ tur: 'dongu', birimler: dongu }]) };
    }

    // Geçişli indirgeme: başka bir yoldan zaten ulaşılan doğrudan bağı çıkar
    function ulasir(bas, hedef, yasak) {
      var yigin = alt[bas].filter(function (v) { return v !== yasak; }), gor = {};
      while (yigin.length) {
        var n = yigin.pop();
        if (n === hedef) return true;
        if (gor[n]) continue;
        gor[n] = 1;
        alt[n].forEach(function (v) { yigin.push(v); });
      }
      return false;
    }
    var kenarlar = [];
    dugumler.forEach(function (d) {
      alt[d.id].forEach(function (v) { if (!ulasir(d.id, v, v)) kenarlar.push([d.id, v]); });
    });
    dugumler.forEach(function (d) { d.kat = kat[d.id]; });
    return { dugumler: dugumler, kenarlar: kenarlar, hatalar: hatalar };
  }

  // Çizim yerleşimi: uzun bağlara ara düğüm ekler, katman içi sırayı komşu ortalamasıyla düzeltir.
  // Dönen: { katlar: [[{id, etiket, ara}]], yollar: [[id, id, ...]] }
  function harrisYerlesim(coz) {
    var kat = {}, etiket = {}, ust = {}, altk = {}, yollar = [], n = 0;
    coz.dugumler.forEach(function (d) { kat[d.id] = d.kat; etiket[d.id] = d.etiket; });
    function bagla(a, b) { (altk[a] = altk[a] || []).push(b); (ust[b] = ust[b] || []).push(a); }
    coz.kenarlar.forEach(function (k) {
      var yol = [k[0]], onceki = k[0];
      for (var j = kat[k[0]] + 1; j < kat[k[1]]; j++) {
        var ad = '\u0002ara' + (n++);
        kat[ad] = j; bagla(onceki, ad); yol.push(ad); onceki = ad;
      }
      bagla(onceki, k[1]); yol.push(k[1]); yollar.push(yol);
    });
    var katlar = [];
    Object.keys(kat).forEach(function (id) { (katlar[kat[id]] = katlar[kat[id]] || []).push(id); });
    for (var i = 0; i < katlar.length; i++) katlar[i] = katlar[i] || [];
    var yer = {};
    function yerYaz() { katlar.forEach(function (k) { k.forEach(function (id, i) { yer[id] = (i + 0.5) / k.length; }); }); }
    function ort(l) { return l && l.length ? l.reduce(function (t, x) { return t + yer[x]; }, 0) / l.length : null; }
    yerYaz();
    for (var tur = 0; tur < 6; tur++) {
      var asagi = tur % 2 === 0;
      for (var s = asagi ? 1 : katlar.length - 2; s >= 0 && s < katlar.length; s += asagi ? 1 : -1) {
        var komsu = asagi ? ust : altk;
        var deger = {};
        katlar[s].forEach(function (id) { var o = ort(komsu[id]); deger[id] = o === null ? yer[id] : o; });
        katlar[s].sort(function (a, b) { return deger[a] - deger[b]; });
        katlar[s].forEach(function (id, i) { yer[id] = (i + 0.5) / katlar[s].length; });
      }
    }
    return {
      katlar: katlar.map(function (k) { return k.map(function (id) { return { id: id, etiket: etiket[id] || '', ara: !(id in etiket) }; }); }),
      yollar: yollar
    };
  }

  // ---- Rota: kuş uçuşu uzaklık ve kısa bir ziyaret sırası ----
  function uzaklikKm(a, b) {
    var r = Math.PI / 180, R = 6371;
    var x = Math.pow(Math.sin((b.lat - a.lat) * r / 2), 2) +
      Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.pow(Math.sin((b.lon - a.lon) * r / 2), 2);
    return 2 * R * Math.asin(Math.sqrt(x));
  }
  function yolBoyu(noktalar, sira) {
    var t = 0;
    for (var i = 1; i < sira.length; i++) t += uzaklikKm(noktalar[sira[i - 1]], noktalar[sira[i]]);
    return t;
  }
  // İlk nokta başlangıç olarak sabit kalır; en yakın komşu + 2-opt. Dönen: nokta dizinlerinin sırası.
  function rotaSirala(noktalar) {
    var n = noktalar.length, sira = [0], kalan = [];
    for (var i = 1; i < n; i++) kalan.push(i);
    while (kalan.length) {
      var son = noktalar[sira[sira.length - 1]], en = 0;
      for (var j = 1; j < kalan.length; j++) if (uzaklikKm(son, noktalar[kalan[j]]) < uzaklikKm(son, noktalar[kalan[en]])) en = j;
      sira.push(kalan.splice(en, 1)[0]);
    }
    var iyilesti = true;
    while (iyilesti) {
      iyilesti = false;
      for (var a = 1; a < n - 1; a++) for (var b = a + 1; b < n; b++) {
        var yeni = sira.slice(0, a).concat(sira.slice(a, b + 1).reverse(), sira.slice(b + 1));
        if (yolBoyu(noktalar, yeni) < yolBoyu(noktalar, sira) - 1e-9) { sira = yeni; iyilesti = true; }
      }
    }
    return sira;
  }

  return { romaYaz: romaYaz, romaOku: romaOku, bpHesapla: bpHesapla, bpdenYil: bpdenYil,
    kacYilOnce: kacYilOnce, yuzyil: yuzyil, binyil: binyil, isaretli: isaretli, donemleri: donemleri,
    yunanYaz: yunanYaz, yunanOku: yunanOku, capHesapla: capHesapla, harrisCoz: harrisCoz, harrisYerlesim: harrisYerlesim,
    uzaklikKm: uzaklikKm, yolBoyu: yolBoyu, rotaSirala: rotaSirala };
})();
if (typeof module !== 'undefined') module.exports = ARAC;
