// Radyokarbon: bozunma hesabı ve kalibrasyon. Eğri: veri/intcal20.js (INTCAL20).
var C14 = (function () {
  var LIBBY = 8033;      // Libby ortalama ömrü (yarı ömür 5568 yıl); "radyokarbon yaşı" tanımı bunu kullanır
  var CAMBRIDGE = 8267;  // yarı ömür 5730 yıl

  // kalan: örnekte kalan C14 oranı (0–1)
  function yasOran(kalan) { return { libby: -LIBBY * Math.log(kalan), cambridge: -CAMBRIDGE * Math.log(kalan) }; }
  function oranYas(yas) { return Math.exp(-yas / LIBBY); }

  // Eğriyi t takvim yaşında (cal BP) doğrusal ara değerle okur
  function egriOku(egri, t) {
    var c = egri.c, lo = 0, hi = c.length - 1;
    if (t <= c[0]) return { a: egri.a[0], s: egri.s[0] };
    if (t >= c[hi]) return { a: egri.a[hi], s: egri.s[hi] };
    while (hi - lo > 1) { var m = (lo + hi) >> 1; if (c[m] <= t) lo = m; else hi = m; }
    var f = (t - c[lo]) / (c[hi] - c[lo]);
    return { a: egri.a[lo] + f * (egri.a[hi] - egri.a[lo]), s: egri.s[lo] + f * (egri.s[hi] - egri.s[lo]) };
  }

  // En yüksek yoğunluklu aralıklar (HPD). Dönen: [{ bas, bit, pay }], bas < bit, cal BP
  function araliklar(t, p, duzey, adim) {
    var sirali = p.slice().sort(function (a, b) { return b - a; }), top = 0, esik = 0;
    for (var i = 0; i < sirali.length; i++) { top += sirali[i]; if (top >= duzey) { esik = sirali[i]; break; } }
    var sonuc = [], acik = null;
    for (var k = 0; k < t.length; k++) {
      if (p[k] >= esik) {
        if (!acik) acik = { bas: t[k], bit: t[k], pay: 0 };
        acik.bit = t[k]; acik.pay += p[k];
      } else if (acik) { sonuc.push(acik); acik = null; }
    }
    if (acik) sonuc.push(acik);
    return sonuc;
  }

  // yas: radyokarbon yaşı (BP), sigma: laboratuvar hatası (1σ)
  // Dönen: { t: [cal BP], p: [olasılık], a68, a95, medyan } ya da { hata }
  function kalibre(yas, sigma, egri) {
    if (!(sigma > 0) || !isFinite(yas)) return { hata: 'girdi' };
    var c = egri.c, n = c.length, enK = Infinity, enB = -Infinity;
    for (var i = 0; i < n; i++) {
      var g = 5 * Math.sqrt(sigma * sigma + egri.s[i] * egri.s[i]);
      if (Math.abs(egri.a[i] - yas) <= g) { if (c[i] < enK) enK = c[i]; if (c[i] > enB) enB = c[i]; }
    }
    if (enK === Infinity) return { hata: 'aralik' };
    if (enK <= c[0] || enB >= c[n - 1]) return { hata: 'sinir' };
    var adim = enB - enK > 6000 ? 5 : 1, t = [], p = [], top = 0;
    for (var x = Math.max(c[0], enK - 20); x <= Math.min(c[n - 1], enB + 20); x += adim) {
      var e = egriOku(egri, x), v = sigma * sigma + e.s * e.s, d = yas - e.a;
      var y = Math.exp(-d * d / (2 * v)) / Math.sqrt(v);
      t.push(x); p.push(y); top += y;
    }
    for (var j = 0; j < p.length; j++) p[j] /= top;
    var bir = 0, medyan = t[0];
    for (var m = 0; m < p.length; m++) { bir += p[m]; if (bir >= 0.5) { medyan = t[m]; break; } }
    return { t: t, p: p, adim: adim, a68: araliklar(t, p, 0.683, adim), a95: araliklar(t, p, 0.954, adim), medyan: medyan };
  }

  return { yasOran: yasOran, oranYas: oranYas, egriOku: egriOku, kalibre: kalibre, LIBBY: LIBBY, CAMBRIDGE: CAMBRIDGE };
})();
if (typeof module !== 'undefined') module.exports = C14;
