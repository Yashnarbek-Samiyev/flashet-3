const STAGE_DATA = {
  total: {
    badge: "1-bosqich • Umumiy qamrov",
    title: "650 ta tadbirkor bilan muzokaralar o‘tkazilgan",
    desc: "2026-yil davomida rezidentlikka qiziqish bildirgan 650 ta tadbirkor bilan dastlabki muzokaralar olib borildi. Ularning barcha loyihalari belgilangan mezonlar va talablar asosida tekshiruvdan o‘tkazildi.",
    count: "650",
    percent: "100%",
    percentLabel: "Jami muzokaralar ulushi",
  },
  "rejected-req": {
    badge: "2-bosqich • Muvofiqlik tekshiruvi",
    title: "633 ta loyiha talablarga muvofiq emasligi sababli rad etilgan",
    desc: "Dastlabki hujjatlar va belgilangan talablarga muvofiqlik tekshiruvi natijasida 633 ta tadbirkor loyihasi keyingi bosqichga o‘tkazilmadi. Qolgan 17 ta loyiha tanlov komissiyasiga kiritildi.",
    count: "633",
    percent: "97,38%",
    percentLabel: "650 ta muzokaradan ulushi",
  },
  "rejected-com": {
    badge: "3-bosqich • Tanlov komissiyasi",
    title: "3 ta loyiha komissiyaga kiritilgan loyihalardan rad etilgan",
    desc: "Rezidentlar tanlov komissiyasi ko‘rigiga kiritilgan 17 ta loyihadan 3 tasi komissiya muhokamasi yakuniga ko‘ra rad etildi (bu komissiyadagi loyihalarning 17,65% qismini tashkil etadi).",
    count: "3",
    percent: "0,46%",
    percentLabel: "Jami 650 dan (komissiyada 17,65%)",
  },
  approved: {
    badge: "4-bosqich • Yakuniy qaror",
    title: "14 ta loyiha komissiya tomonidan ma’qullangan",
    desc: "Tanlov komissiyasi yig‘ilishida ko‘rib chiqilgan 17 ta loyihadan 14 tasi ijobiy baholanib, rezidentlikka ma’qullandi. Bu komissiya bosqichidagi 82,35% muvaffaqiyat ko‘rsatkichidir.",
    count: "14",
    percent: "2,15%",
    percentLabel: "Jami 650 dan (komissiyada 82,35%)",
  },
};

function selectStage(key) {
  const data = STAGE_DATA[key];
  if (!data) return;

  document.querySelectorAll(".kpi-card").forEach((card) => {
    const active = card.dataset.kpi === key;
    card.classList.toggle("is-selected", active);
    card.setAttribute("aria-selected", active ? "true" : "false");
  });

  document.querySelectorAll(".fbar-item").forEach((bar) => {
    bar.classList.toggle("is-active", bar.dataset.stage === key);
  });

  document.getElementById("spotlightBadge").textContent = data.badge;
  document.getElementById("spotlightTitle").textContent = data.title;
  document.getElementById("spotlightDesc").textContent = data.desc;
  document.getElementById("spotlightCount").textContent = data.count;
  document.getElementById("spotlightPercent").textContent = data.percent;
  document.getElementById("spotlightPercentLbl").textContent = data.percentLabel;
}

document.querySelectorAll(".kpi-card").forEach((card) => {
  card.addEventListener("click", () => selectStage(card.dataset.kpi));
});

document.querySelectorAll(".fbar-item").forEach((bar) => {
  bar.addEventListener("click", () => {
    selectStage(bar.dataset.stage);
    document.getElementById("bosqichlar")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

document.getElementById("printBtn")?.addEventListener("click", () => {
  window.print();
});
