# 2026-yilgi Tadbirkorlar bilan Muzokaralar va Rezidentlar Tanlovi Landing Sahifasi

2026-yilda rezidentlikka talabgor tadbirkorlar bilan ōtkazilgan muzokaralar hamda tanlov komissiyasi qarorlari natijalarini taqdim etuvçi rasmiy infografik va interaktiv landing sahifa.

**Jonli sahifa (GitHub Pages):** https://yashnarbek-samiyev.github.io/flashet-3/

---

## Asosiy kōrsatkiçlar (2026-yil)

| Kōrsatkiç | Soni | Jami (650) ga nisbatan uluşi | Komissiya bosqiçidagi uluşi |
| --- | ---: | ---: | ---: |
| Tadbirkorlar bilan ōtkazilgan muzokaralar | **650 ta** | 100,00% | — |
| Talablarga muvofiq emasligi sababli rad etilgan | **633 ta** | 97,38% | — |
| Tanlov komissiyasiga kiritilgan loyihalar (jami) | **17 ta** | 2,62% | 100,00% |
| Komissiyaga kiritilgan loyihalardan rad etilgan | **3 ta** | 0,46% | 17,65% |
| **Komissiya tomonidan ma’qullangan loyihalar** | **14 ta** | **2,15%** | **82,35%** |

> Matematik balans: `633 + 3 + 14 = 650`

---

## Sahifa imkoniyatlari

- **Rasmiy infografika kartasi:** 2026-yilgi kōrsatkiçlarni kōk va yaşil-laym ranglar palitrasida taqqoslama ustunlar va gorizontal şkalalar bilan kōrsatadi.
- **Interaktiv saralaş voronkasi:** 4 ta bosqiç kartoçkasi yoki infografika qatorlarini bosiş orqali har bir bosqiç bōyiça batafsil izoh va uluşlarni kōriş mumkin.
- **Komissiya tahlili:** 650 tadan 17 taga ōtiş zanjiri hamda komissiyaga kiritilgan 17 ta loyihaning (`14` ma’qullangan va `3` rad etilgan) SVG donut-diagrammasi.
- **Yakuniy jamlama jadvali va çop etiş (PDF):** Brauzerda çop etiş (`Çop etiş` tugmasi yoki `Ctrl/Cmd + P`) vaqtida yuqori menyu yaşiriladi, ranglar va sahifa uzilişlari A4 formatga moslanadi.
- **Moslaşuvçan dizayn:** Kompyuter, planşet va mobil ekranlarga moslaştirilgan, qōşimça build jarayonisiz işlaydi.

---

## Loyiha tuzilmasi

```text
.
├── index.html   # Landing sahifaning asosiy tuzilişi va semantik tarkibi
├── styles.css   # Dizayn tizimi, infografika layout, responsive va @media print uslublari
├── script.js    # Bosqiçlarni tanlaş va çop etiş tugmasi logikasi
├── .nojekyll    # GitHub Pages’da Jekyll’siz tezkor naşr qiliş sozlamasi
└── README.md    # Loyiha haqida hujjat
```

---

## Lokal işga tuşiriş

Qōşimça kutubxonalar yoki build talab qilinmaydi. Istalgan statik server orqali oçişingiz mumkin:

```bash
python3 -m http.server 8000
```

Sōng brauzerda `http://localhost:8000` manzilini oçing.
