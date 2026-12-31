// kaynak/yazi-uret.py ile üretilir; elle düzenleme.
var YAZILAR = {
 "gokturk": {
  "ad": "Göktürk (Orhun)",
  "yon": "rtl",
  "tip": "gokturk",
  "ayrac": " : ",
  "harf": {
   "unlu": {
    "a": "𐰀",
    "e": "𐰀",
    "ı": "𐰃",
    "i": "𐰃",
    "o": "𐰆",
    "u": "𐰆",
    "ö": "𐰇",
    "ü": "𐰇"
   },
   "unsuz": {
    "b": [
     "𐰉",
     "𐰋"
    ],
    "d": [
     "𐰑",
     "𐰓"
    ],
    "g": [
     "𐰍",
     "𐰏"
    ],
    "ğ": [
     "𐰍",
     "𐰏"
    ],
    "k": [
     "𐰴",
     "𐰚"
    ],
    "l": [
     "𐰞",
     "𐰠"
    ],
    "n": [
     "𐰣",
     "𐰤"
    ],
    "r": [
     "𐰺",
     "𐰼"
    ],
    "s": [
     "𐰽",
     "𐰾"
    ],
    "t": [
     "𐱃",
     "𐱅"
    ],
    "y": [
     "𐰖",
     "𐰘"
    ],
    "ç": "𐰲",
    "m": "𐰢",
    "p": "𐰯",
    "ş": "𐱁",
    "z": "𐰔",
    "c": "𐰲",
    "j": "𐰲",
    "f": "𐰯",
    "h": [
     "𐰴",
     "𐰚"
    ],
    "v": [
     "𐰉",
     "𐰋"
    ],
    "q": [
     "𐰴",
     "𐰚"
    ],
    "w": [
     "𐰉",
     "𐰋"
    ]
   },
   "yaklasik": [
    "c",
    "j",
    "f",
    "h",
    "v",
    "ğ",
    "q",
    "w"
   ]
  },
  "yer": "Orhun Vadisi, Moğolistan · MS 8. yüzyıl",
  "not": "Sağdan sola yazılır. Ünsüzlerin çoğunun kalın ve ince ünlüyle kullanılan iki ayrı biçimi vardır. a ve e aynı harfle gösterilir ve kelime içinde çoğu kez yazılmaz; burada yalnız kelime başında ve sonunda yazılır. c, f, h, j, v sesleri bu alfabede yoktur; en yakın harf kullanılır."
 },
 "hiyeroglif": {
  "ad": "Mısır hiyeroglifi",
  "yon": "ltr",
  "tip": "duz",
  "ayrac": "  ",
  "harf": {
   "a": "𓄿",
   "b": "𓃀",
   "c": "𓆓",
   "ç": "𓍿",
   "d": "𓂧",
   "e": "𓇋",
   "f": "𓆑",
   "g": "𓎼",
   "h": "𓉔",
   "ı": "𓇋",
   "i": "𓇋",
   "j": "𓆓",
   "k": "𓎡",
   "l": "𓃭",
   "m": "𓅓",
   "n": "𓈖",
   "o": "𓍯",
   "ö": "𓍯",
   "p": "𓊪",
   "q": "𓈎",
   "r": "𓂋",
   "s": "𓋴",
   "ş": "𓈙",
   "t": "𓏏",
   "u": "𓅱",
   "ü": "𓅱",
   "v": "𓆑",
   "w": "𓅱",
   "x": "𓎡𓋴",
   "y": "𓇋𓇋",
   "z": "𓊃"
  },
  "kartus": true,
  "yer": "Mısır · MÖ 3200 dolaylarından MS 4. yüzyıla",
  "not": "Yalnız tek ses veren işaretler kullanılır. Mısırlılar ünlüleri yazmazdı; a, e, i, o, u için buradaki karşılıklar yabancı adları yazarken başvurulan yaklaşık çözümlerdir. Kral adları \"kartuş\" denen oval çerçeveye alınırdı."
 },
 "ugarit": {
  "ad": "Ugarit çivi yazısı",
  "yon": "ltr",
  "tip": "duz",
  "ayrac": "𐎟",
  "harf": {
   "a": "𐎀",
   "b": "𐎁",
   "c": "𐎂",
   "ç": "𐎕",
   "d": "𐎄",
   "e": "𐎛",
   "f": "𐎔",
   "g": "𐎂",
   "ğ": "𐎙",
   "h": "𐎅",
   "ı": "𐎛",
   "i": "𐎛",
   "j": "𐎇",
   "k": "𐎋",
   "l": "𐎍",
   "m": "𐎎",
   "n": "𐎐",
   "o": "𐎜",
   "ö": "𐎜",
   "p": "𐎔",
   "q": "𐎖",
   "r": "𐎗",
   "s": "𐎒",
   "ş": "𐎌",
   "t": "𐎚",
   "u": "𐎜",
   "ü": "𐎜",
   "v": "𐎆",
   "w": "𐎆",
   "x": "𐎃",
   "y": "𐎊",
   "z": "𐎇"
  },
  "yer": "Ugarit, Suriye kıyısı · MÖ 14.–12. yüzyıl",
  "not": "Kil tablete basılan çivi biçimli işaretlerle yazılan 30 harfli bir alfabedir; Mezopotamya çivi yazısının yüzlerce hece işaretinden farklıdır. Ünlülerden yalnız a, i, u gösterilebilir; e için i, o için u kullanılır. Kelimeler küçük bir çiviyle ayrılır."
 },
 "fenike": {
  "ad": "Fenike",
  "yon": "rtl",
  "tip": "ebced",
  "ayrac": " ",
  "harf": {
   "b": "𐤁",
   "c": "𐤂",
   "ç": "𐤑",
   "d": "𐤃",
   "f": "𐤐",
   "g": "𐤂",
   "h": "𐤄",
   "j": "𐤆",
   "k": "𐤊",
   "l": "𐤋",
   "m": "𐤌",
   "n": "𐤍",
   "p": "𐤐",
   "q": "𐤒",
   "r": "𐤓",
   "s": "𐤎",
   "ş": "𐤔",
   "t": "𐤕",
   "v": "𐤅",
   "w": "𐤅",
   "x": "𐤊𐤎",
   "y": "𐤉",
   "z": "𐤆"
  },
  "bas": "𐤀",
  "yer": "Doğu Akdeniz kıyısı · MÖ 11. yüzyıldan itibaren",
  "not": "Sağdan sola yazılan 22 harfli bir ünsüz alfabesidir; Yunan ve Latin alfabelerinin atasıdır. Ünlüler yazılmaz; ünlüyle başlayan kelimenin başına alef konur."
 },
 "yunan": {
  "ad": "Yunan",
  "yon": "ltr",
  "tip": "duz",
  "ayrac": " ",
  "harf": {
   "a": "Α",
   "b": "Β",
   "c": "ΤΖ",
   "ç": "ΤΣ",
   "d": "Δ",
   "e": "Ε",
   "f": "Φ",
   "g": "Γ",
   "ğ": "Γ",
   "h": "Χ",
   "ı": "Ι",
   "i": "Ι",
   "j": "Ζ",
   "k": "Κ",
   "l": "Λ",
   "m": "Μ",
   "n": "Ν",
   "o": "Ο",
   "ö": "Ο",
   "p": "Π",
   "q": "Κ",
   "r": "Ρ",
   "s": "Σ",
   "ş": "Σ",
   "t": "Τ",
   "u": "ΟΥ",
   "ü": "Υ",
   "v": "Β",
   "w": "ΟΥ",
   "x": "Ξ",
   "y": "Ι",
   "z": "Ζ"
  },
  "yer": "Ege ve Akdeniz çevresi · MÖ 8. yüzyıldan bugüne",
  "not": "Fenike alfabesinden uyarlanan, ünlüleri de ayrı harflerle gösteren ilk alfabedir; Latin ve Kiril alfabeleri ondan türemiştir. Antik yazıtlar yalnız büyük harfle ve çoğu kez kelime arası boşluk bırakılmadan yazılırdı. Burada u için ΟΥ, ü için Υ, c ve ç için ΤΖ ve ΤΣ kullanılır; h için Χ, v için Β, ş için Σ en yakın karşılıklardır. ı ve ö sesleri Yunancada yoktur, Ι ve Ο ile karşılanır."
 },
 "likya": {
  "ad": "Likya",
  "yon": "ltr",
  "tip": "duz",
  "ayrac": " : ",
  "harf": {
   "a": "𐊀",
   "b": "𐊂",
   "c": "𐊈",
   "ç": "𐊘",
   "d": "𐊅",
   "e": "𐊁",
   "f": "𐊓",
   "g": "𐊄",
   "ğ": "𐊄",
   "h": "𐊛",
   "ı": "𐊆",
   "i": "𐊆",
   "j": "𐊈",
   "k": "𐊋",
   "l": "𐊍",
   "m": "𐊎",
   "n": "𐊏",
   "o": "𐊒",
   "ö": "𐊒",
   "p": "𐊓",
   "q": "𐊌",
   "r": "𐊕",
   "s": "𐊖",
   "ş": "𐊖",
   "t": "𐊗",
   "u": "𐊒",
   "ü": "𐊒",
   "v": "𐊇",
   "w": "𐊇",
   "x": "𐊜",
   "y": "𐊊",
   "z": "𐊈"
  },
  "yer": "Likya (Teke Yarımadası) · MÖ 5.–4. yüzyıl",
  "not": "Xanthos ve Letoon yazıtlarında görülen, Yunan alfabesinden uyarlanmış Anadolu alfabesidir. o sesi yoktur, u ile karşılanır; c, ç, ş gibi sesler en yakın harfle gösterilir."
 }
};
if (typeof module !== "undefined") module.exports = YAZILAR;
