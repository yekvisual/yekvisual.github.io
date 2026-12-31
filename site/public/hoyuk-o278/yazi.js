// Türkçe metni antik yazılara harf harf çevirir. Veri: yazi-veri.js (YAZILAR).
var YAZI = (function () {
  var UNLU = 'aeıioöuü', KALIN = 'aıou';
  var SADE = { 'â': 'a', 'î': 'i', 'û': 'u' };

  // x için ayrı harfi olmayan yazılarda "ks" olarak yazılır
  function harfler(kelime, y) {
    var xVar = y.tip === 'gokturk' ? false : !!y.harf.x, cikti = [];
    Array.from(kelime).forEach(function (h) {
      h = SADE[h] || h;
      if (h === 'x' && !xVar) cikti.push('k', 's'); else cikti.push(h);
    });
    return cikti;
  }
  function unluMu(h) { return h && UNLU.indexOf(h) > -1; }

  // Ünsüzün kalın mı ince mi yazılacağını belirleyen ünlü: önce hecesindeki (sonraki) ünlü,
  // yoksa önceki, o da yoksa kelimedeki ilk ünlü.
  function komsuUnlu(h, i) {
    if (unluMu(h[i + 1])) return h[i + 1];
    for (var j = i - 1; j >= 0; j--) if (unluMu(h[j])) return h[j];
    for (var k = i + 1; k < h.length; k++) if (unluMu(h[k])) return h[k];
    return 'e';
  }

  function kelimeCevir(kelime, y, atlanan) {
    var h = harfler(kelime, y), cikti = [];
    function ekle(kaynak, isaret) { cikti.push({ k: kaynak, i: isaret }); }
    for (var i = 0; i < h.length; i++) {
      var c = h[i];
      if (y.tip === 'gokturk') {
        if (unluMu(c)) {
          if ((c === 'a' || c === 'e') && i !== 0 && i !== h.length - 1) continue;   // kelime içinde a/e yazılmaz
          ekle(c, y.harf.unlu[c]);
        } else {
          var u = y.harf.unsuz[c];
          if (!u) { atlanan[c] = 1; continue; }
          ekle(c, typeof u === 'string' ? u : u[KALIN.indexOf(komsuUnlu(h, i)) > -1 ? 0 : 1]);
        }
      } else if (y.tip === 'ebced') {
        if (unluMu(c)) { if (i === 0) ekle(c, y.bas); continue; }
        if (c === 'ğ') continue;                                   // yumuşak g ses değeri taşımaz
        if (!y.harf[c]) { atlanan[c] = 1; continue; }
        ekle(c, y.harf[c]);
      } else {
        if (c === 'ğ' && !y.harf[c]) continue;
        if (!y.harf[c]) { atlanan[c] = 1; continue; }
        ekle(c, y.harf[c]);
      }
    }
    return cikti;
  }

  // Dönen: { metin, yon, kelimeler: [[{k, i}]], atlanan: ['3', ...] }
  function cevir(metin, yaziId, YAZILAR) {
    var y = YAZILAR[yaziId], atlanan = {};
    var kelimeler = String(metin || '').toLocaleLowerCase('tr-TR').split(/[\s\-_.,;:!?'"()]+/).filter(Boolean)
      .map(function (k) { return kelimeCevir(k, y, atlanan); })
      .filter(function (k) { return k.length; });
    return {
      metin: kelimeler.map(function (k) { return k.map(function (p) { return p.i; }).join(''); }).join(y.ayrac),
      yon: y.yon, kelimeler: kelimeler, atlanan: Object.keys(atlanan)
    };
  }
  return { cevir: cevir };
})();
if (typeof module !== 'undefined') module.exports = YAZI;
