# 2026-yilgi Tadbirkorlar bilan Muzokaralar va Rezidentlar Tanlovi Landing Sahifasi

2026-yilda rezidentlikka talabgor tadbirkorlar bilan o‘tkazilgan muzokaralar hamda tanlov komissiyasi qarorlari natijalarini taqdim etuvchi rasmiy infografik va interaktiv landing sahifa.

**Jonli sahifa (GitHub Pages):** https://yashnarbek-samiyev.github.io/flashet-3/

---

## Asosiy ko‘rsatkichlar (2026-yil)

| Ko‘rsatkich | Soni | Jami (650) ga nisbatan ulushi | Komissiya bosqichidagi ulushi |
| --- | ---: | ---: | ---: |
| Tadbirkorlar bilan o‘tkazilgan muzokaralar | **650 ta** | 100,00% | — |
| Talablarga muvofiq emasligi sababli rad etilgan | **633 ta** | 97,38% | — |
| Tanlov komissiyasiga kiritilgan loyihalar (jami) | **17 ta** | 2,62% | 100,00% |
| Komissiyaga kiritilgan loyihalardan rad etilgan | **3 ta** | 0,46% | 17,65% |
| **Komissiya tomonidan ma’qullangan loyihalar** | **14 ta** | **2,15%** | **82,35%** |

> Matematik balans: `633 + 3 + 14 = 650`

---

## Sahifa imkoniyatlari

- **Rasmiy infografika kartasi:** 2026-yilgi ko‘rsatkichlarni ko‘k va yashil-laym ranglar palitrasida taqqoslama ustunlar va gorizontal shkalalar bilan ko‘rsatadi.
- **Interaktiv saralash voronkasi:** 4 ta bosqich kartochkasi yoki infografika qatorlarini bosish orqali har bir bosqich bo‘yicha batafsil izoh va ulushlarni ko‘rish mumkin.
- **Komissiya tahlili:** 650 tadan 17 taga o‘tish zanjiri hamda komissiyaga kiritilgan 17 ta loyihaning (`14` ma’qullangan va `3` rad etilgan) SVG donut-diagrammasi.
- **Yakuniy jamlama jadvali va chop etish (PDF):** Brauzerda chop etish (`Chop etish` tugmasi yoki `Ctrl/Cmd + P`) vaqtida yuqori menyu yashiriladi, ranglar va sahifa uzilishlari A4 formatga moslanadi.
- **Moslashuvchan dizayn:** Kompyuter, planshet va mobil ekranlarga moslashtirilgan, qo‘shimcha build jarayonisiz ishlaydi.

---

## Loyiha tuzilmasi

```text
.
├── index.html   # Landing sahifaning asosiy tuzilishi va semantik tarkibi
├── styles.css   # Dizayn tizimi, infografika layout, responsive va @media print uslublari
├── script.js    # Bosqichlarni tanlash va chop etish tugmasi logikasi
├── .nojekyll    # GitHub Pages’da Jekyll’siz tezkor nashr qilish sozlamasi
└── README.md    # Loyiha haqida hujjat
```

---

## Lokal ishga tushirish

Qo‘shimcha kutubxonalar yoki build talab qilinmaydi. Istalgan statik server orqali ochishingiz mumkin:

```bash
python3 -m http.server 8000
```

So‘ng brauzerda `http://localhost:8000` manzilini oching.
