// Üst şerit ve alt bilgi: her sayfada aynı.
(function () {
  var sayfalar = [
    ['index.html', 'Ana sayfa'],
    ['harita.html', 'Harita'],
    ['zaman.html', 'Zaman çizelgesi'],
    ['antik-yunan.html', 'Antik Yunan'],
    ['araclar.html', 'Araçlar'],
    ['sozluk.html', 'Sözlük']
  ];
  var simdi = location.pathname.split('/').pop() || 'index.html';
  var bolum = { araclar: 'araclar.html', zaman: 'zaman.html' }[document.body.getAttribute('data-bolum')];
  var bag = sayfalar.map(function (s) {
    var etkin = s[0] === simdi || s[0] === bolum;
    return '<a href="' + s[0] + '"' + (etkin ? ' aria-current="page"' : '') + '>' + s[1] + '</a>';
  }).join('');
  var ust = document.createElement('header');
  ust.className = 'ust';
  ust.innerHTML = '<div class="ust-ic"><a class="marka" href="index.html">' +
    '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M2 26h28" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
    '<path d="M4 26c3-9 7-14 12-14s9 5 12 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M9 21h14M12 17h8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity=".55"/></svg>' +
    'Höyük</a><nav aria-label="Ana menü">' + bag + '</nav></div>';
  document.body.insertBefore(ust, document.body.firstChild);

  var alt = document.createElement('footer');
  alt.className = 'alt';
  alt.innerHTML = 'Taslak sürüm. Dönem sınırları yaklaşıktır ve kaynaklara göre değişir. ' +
    'Harita verisi © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> katkıcıları. <a href="gorseller.html">Görsel künyeleri</a>';
  document.body.appendChild(alt);
})();
