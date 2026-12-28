import { ACCESS_DATE, CITIES, REGIONS, TOURISM_LINKS } from "../data/cities.js";

const UI = {
  ar: {
    pageTitle: "02 Familjebron — المدن السويدية | Svenska städer",
    skipLink: "انتقل إلى المحتوى الرئيسي",
    aiBadge: "إفصاح محتوى · AI",
    brandKicker: "02 Familjebron · جسر الأسرة",
    titlePrimary: "المدن السويدية",
    titleSub: "Svenska städer",
    introHeading: "استكشف عشر مدن سويدية من الشمال القطبي إلى الجنوب البحري",
    introLead:
      "دليل سهل وموثّق للمغتربين العرب داخل السويد وخارجها — للقادم الجديد والمقيم والأسرة والمهتم بالسويد: يجمع بين الحقائق الرسمية الموثّقة والاقتراحات العائلية واللغوية دون تكرار.",
    quickNavAria: "تنقّل سريع في الصفحة",
    navMap: "الخريطة",
    navCities: "المدن",
    navDetail: "التفاصيل",
    navServices: "خدمات وجولات",
    legendTitle: "كيف تقرأ بطاقة كل مدينة؟",
    legendVerifiedPill: "حقيقة موثّقة",
    legendVerifiedDesc: `معلومات مُتحقّق منها عبر مواقع البلديات والجهات الرسمية بتاريخ \u2066${ACCESS_DATE}\u2069.`,
    legendEditorialPill: "اقتراح عائلي / تحريري",
    legendEditorialDesc: "نصائح عائلية وموسمية وملاحظات مواصلات عامة دون جداول أو أسعار متغيرة.",
    searchLabel: "ابحث عن مدينة أو محافظة أو كلمة سويدية",
    searchPlaceholder: "ابحث باسم المدينة، المحافظة، المعلم، أو كلمة سويدية...",
    searchClear: "مسح البحث",
    mapHeading: "خريطة السويد المبسّطة",
    mapNote: "مواضع تقريبية · اضغط أو استخدم لوحة المفاتيح",
    legendNorrland: "الشمال · Norrland",
    legendSvealand: "الوسط · Svealand",
    legendGotaland: "الجنوب · Götaland",
    listHeading: "قائمة المدن",
    resetFilters: "إعادة ضبط التصفية",
    emptyText: "لم نعثر على مدينة مطابقة لبحثك الحالي.",
    emptyReset: "عرض جميع المدن العشر",
    resultsCount: (shown, total) => `تُعرض ${shown} من أصل ${total} مدن`,
    verifiedBadge: "حقيقة موثّقة",
    editorialBadge: "اقتراح عائلي / تحريري",
    kommunLabel: "البلدية:",
    lanLabel: "المحافظة (Län):",
    regionLabel: "المنطقة:",
    secCharacter: "طابع المدينة وهويتها",
    secFamily: "لمحة عائلية",
    secNature: "الطبيعة والماء",
    secLandmark: "معلم أو تجربة عائلية",
    secTransport: "ملاحظة مواصلات عامة",
    secSeason: "نصيحة موسمية",
    secVocab: "4 كلمات سويدية بمعانيها العربية",
    secQuestion: "سؤال حوار عائلي",
    secSources: "مصادر رسمية مُتحقّق منها",
    sourcesMeta: (org, date) => `${org} · تاريخ الاطلاع: \u2066${date}\u2069`,
    extLabel: "رابط خارجي",
    prevCity: (name) => `→ المدينة السابقة: ${name}`,
    nextCity: (name) => `المدينة التالية: ${name} ←`,
    tourismEyebrow: "روابط سياحية مختارة · Linktree",
    tourismHeading: "جولات وأدلة السفر إلى السويد وستوكهولم",
    tourismLead:
      "الروابط أدناه خارجية وتُفتح في نافذة جديدة عند النقر فقط، ولا تُحمّل أي ملفات أو أدوات تتبع داخل هذه الصفحة.",
    footerAiTitle: "إفصاح الذكاء الاصطناعي والخصوصية",
    footerDate: `تاريخ التحقق من المصادر: \u2066${ACCESS_DATE}\u2069`,
    footerScope: "02 Familjebron · GitHub Pages"
  },
  sv: {
    pageTitle: "02 Familjebron — Svenska städer | المدن السويدية",
    skipLink: "Hoppa till huvudinnehåll",
    aiBadge: "AI-upplysning · AI",
    brandKicker: "02 Familjebron · Familjebryggan",
    titlePrimary: "Svenska städer",
    titleSub: "المدن السويدية",
    introHeading: "Utforska tio svenska städer – från arktisk norr till skånsk kust",
    introLead:
      "En tydlig och verifierad guide för arabisktalande både i och utanför Sverige – för nyanlända, bosatta, familjer och nyfikna: skiljer officiella fakta från praktiska familje- och språktips.",
    quickNavAria: "Snabbnavigering på sidan",
    navMap: "Karta",
    navCities: "Städer",
    navDetail: "Stadskort",
    navServices: "Resor & guider",
    legendTitle: "Så läser du varje stadskort",
    legendVerifiedPill: "Verifierade fakta",
    legendVerifiedDesc: `Uppgifter kontrollerade mot kommuner och officiella källor den ${ACCESS_DATE}.`,
    legendEditorialPill: "Familje- / redaktionellt tips",
    legendEditorialDesc: "Säsongsråd, familjeperspektiv och allmänna kollektivtrafikråd utan föränderliga tidtabeller eller priser.",
    searchLabel: "Sök stad, län, sevärdhet eller svenskt ord",
    searchPlaceholder: "Sök på stad, län, sevärdhet eller svenskt ord...",
    searchClear: "Rensa sökning",
    mapHeading: "Förenklad Sverigekarta",
    mapNote: "Ungefärliga lägen · klicka eller använd tangentbord",
    legendNorrland: "Norrland (norr)",
    legendSvealand: "Svealand (mellersta)",
    legendGotaland: "Götaland (söder)",
    listHeading: "Städer",
    resetFilters: "Återställ filter",
    emptyText: "Ingen stad matchade din sökning.",
    emptyReset: "Visa alla tio städer",
    resultsCount: (shown, total) => `Visar ${shown} av ${total} städer`,
    verifiedBadge: "Verifierade fakta",
    editorialBadge: "Familje- / redaktionellt tips",
    kommunLabel: "Kommun:",
    lanLabel: "Län:",
    regionLabel: "Landsdel:",
    secCharacter: "Stadens karaktär",
    secFamily: "Familjeperspektiv",
    secNature: "Natur och vatten",
    secLandmark: "Sevärdhet eller familjeupplevelse",
    secTransport: "Kollektivtrafik (allmänt råd)",
    secSeason: "Säsongstips",
    secVocab: "4 svenska ord med arabisk betydelse",
    secQuestion: "Samtalsfråga för familjen",
    secSources: "Verifierade officiella källor",
    sourcesMeta: (org, date) => `${org} · Kontrollerad ${date}`,
    extLabel: "Extern länk",
    prevCity: (name) => `← Föregående: ${name}`,
    nextCity: (name) => `Nästa: ${name} →`,
    tourismEyebrow: "Utvalda reseresurser · Linktree",
    tourismHeading: "Rundturer och reseguider för Sverige och Stockholm",
    tourismLead:
      "Länkarna nedan är externa och öppnas först när du klickar på dem. Sidan laddar inga externa resurser eller spårning.",
    footerAiTitle: "AI-upplysning och integritet",
    footerDate: `Källor kontrollerade: ${ACCESS_DATE}`,
    footerScope: "02 Familjebron · GitHub Pages"
  }
};

function getInitialCityId() {
  const hash = window.location.hash || "";
  const match = hash.match(/^#city=([a-z0-9-]+)$/i);
  if (match && CITIES.some((c) => c.id === match[1])) {
    return match[1];
  }
  return CITIES[0].id;
}

const state = {
  lang: "ar",
  region: "all",
  query: "",
  selectedCityId: getInitialCityId()
};

const el = {
  html: document.documentElement,
  skipLink: document.getElementById("skip-link"),
  aiBadge: document.getElementById("ai-badge-label"),
  brandKicker: document.getElementById("brand-kicker"),
  siteTitle: document.getElementById("site-title"),
  quickNav: document.getElementById("quick-nav"),
  navMap: document.getElementById("nav-map"),
  navCities: document.getElementById("nav-cities"),
  navDetail: document.getElementById("nav-detail"),
  navServices: document.getElementById("nav-services"),
  langAr: document.getElementById("lang-ar"),
  langSv: document.getElementById("lang-sv"),
  introHeading: document.getElementById("intro-heading"),
  introLead: document.getElementById("intro-lead"),
  legendTitle: document.getElementById("legend-title"),
  legendVerifiedPill: document.getElementById("legend-verified-pill"),
  legendVerifiedDesc: document.getElementById("legend-verified-desc"),
  legendEditorialPill: document.getElementById("legend-editorial-pill"),
  legendEditorialDesc: document.getElementById("legend-editorial-desc"),
  searchLabel: document.getElementById("search-label"),
  searchInput: document.getElementById("city-search"),
  searchClear: document.getElementById("search-clear"),
  regionFilters: document.getElementById("region-filters"),
  regionExplainerTitle: document.getElementById("region-explainer-title"),
  regionExplainerText: document.getElementById("region-explainer-text"),
  resultsCounter: document.getElementById("results-counter"),
  mapHeading: document.getElementById("map-heading"),
  mapNote: document.getElementById("map-note"),
  mapPins: document.getElementById("map-pins"),
  legendNorrland: document.getElementById("legend-norrland"),
  legendSvealand: document.getElementById("legend-svealand"),
  legendGotaland: document.getElementById("legend-gotaland"),
  listHeading: document.getElementById("list-heading"),
  resetFiltersBtn: document.getElementById("reset-filters-btn"),
  cityList: document.getElementById("city-list"),
  emptyState: document.getElementById("empty-state"),
  emptyStateText: document.getElementById("empty-state-text"),
  emptyResetBtn: document.getElementById("empty-reset-btn"),
  cityDetail: document.getElementById("city-detail"),
  tourismEyebrow: document.getElementById("tourism-eyebrow"),
  tourismHeading: document.getElementById("tourism-heading"),
  tourismLead: document.getElementById("tourism-lead"),
  tourismGrid: document.getElementById("tourism-grid"),
  footerAiTitle: document.getElementById("footer-ai-title"),
  footerDate: document.getElementById("footer-date"),
  footerScope: document.getElementById("footer-scope")
};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getRegionInfo(regionId) {
  return REGIONS.find((r) => r.id === regionId) || REGIONS[0];
}

function getFilteredCities() {
  const q = state.query.trim().toLowerCase();
  return CITIES.filter((city) => {
    const matchesRegion = state.region === "all" || city.region === state.region;
    if (!matchesRegion) return false;
    if (!q) return true;

    const haystack = [
      city.nameSv,
      city.nameAr,
      city.kommunSv,
      city.kommunAr,
      city.lanSv,
      city.lanAr,
      city.region,
      city.taglineAr,
      city.taglineSv,
      city.character.verifiedAr,
      city.character.verifiedSv,
      city.landmark.verifiedAr,
      city.landmark.verifiedSv,
      ...city.vocab.flatMap((v) => [v.sv, v.ar])
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(q);
  });
}

function syncSelectedCity(filtered) {
  if (filtered.length > 0 && !filtered.some((c) => c.id === state.selectedCityId)) {
    state.selectedCityId = filtered[0].id;
  }
}

function renderStaticCopy() {
  const t = UI[state.lang];
  const isAr = state.lang === "ar";

  el.html.lang = state.lang;
  el.html.dir = isAr ? "rtl" : "ltr";
  document.title = t.pageTitle;

  el.skipLink.textContent = t.skipLink;
  el.aiBadge.textContent = t.aiBadge;
  el.brandKicker.textContent = t.brandKicker;
  el.siteTitle.innerHTML = `${escapeHtml(t.titlePrimary)} <span class="brand__title-sub" lang="${isAr ? "sv" : "ar"}" dir="${isAr ? "ltr" : "rtl"}">${escapeHtml(t.titleSub)}</span>`;

  if (el.quickNav) {
    el.quickNav.setAttribute("aria-label", t.quickNavAria);
    el.navMap.textContent = t.navMap;
    el.navCities.textContent = t.navCities;
    el.navDetail.textContent = t.navDetail;
    el.navServices.textContent = t.navServices;
  }

  el.langAr.setAttribute("aria-pressed", String(isAr));
  el.langSv.setAttribute("aria-pressed", String(!isAr));

  el.introHeading.textContent = t.introHeading;
  el.introLead.textContent = t.introLead;
  el.legendTitle.textContent = t.legendTitle;
  el.legendVerifiedPill.textContent = t.legendVerifiedPill;
  el.legendVerifiedDesc.textContent = t.legendVerifiedDesc;
  el.legendEditorialPill.textContent = t.legendEditorialPill;
  el.legendEditorialDesc.textContent = t.legendEditorialDesc;

  el.searchLabel.textContent = t.searchLabel;
  el.searchInput.placeholder = t.searchPlaceholder;
  el.searchClear.setAttribute("aria-label", t.searchClear);

  el.mapHeading.textContent = t.mapHeading;
  el.mapNote.textContent = t.mapNote;
  el.legendNorrland.textContent = t.legendNorrland;
  el.legendSvealand.textContent = t.legendSvealand;
  el.legendGotaland.textContent = t.legendGotaland;

  el.listHeading.textContent = t.listHeading;
  el.resetFiltersBtn.textContent = t.resetFilters;
  el.emptyStateText.textContent = t.emptyText;
  el.emptyResetBtn.textContent = t.emptyReset;

  el.tourismEyebrow.textContent = t.tourismEyebrow;
  el.tourismHeading.textContent = t.tourismHeading;
  el.tourismLead.textContent = t.tourismLead;

  el.footerAiTitle.textContent = t.footerAiTitle;
  el.footerDate.textContent = t.footerDate;
  el.footerScope.textContent = t.footerScope;
}

function renderRegionFilters(filteredCount) {
  const isAr = state.lang === "ar";
  const t = UI[state.lang];

  el.regionFilters.innerHTML = REGIONS.map((region) => {
    const active = state.region === region.id;
    const label = isAr ? region.shortAr : region.shortSv;
    return `<button type="button" class="region-btn" data-region="${region.id}" aria-pressed="${active}">${escapeHtml(label)}</button>`;
  }).join("");

  const currentRegion = getRegionInfo(state.region);
  el.regionExplainerTitle.textContent = isAr ? currentRegion.nameAr : currentRegion.nameSv;
  el.regionExplainerText.textContent = isAr ? currentRegion.descAr : currentRegion.descSv;
  el.resultsCounter.textContent = t.resultsCount(filteredCount, CITIES.length);

  const hasFilters = state.region !== "all" || state.query.trim().length > 0;
  el.resetFiltersBtn.hidden = !hasFilters;
  el.searchClear.hidden = state.query.length === 0;
}

function renderMap(filteredIds) {
  const isAr = state.lang === "ar";
  const ns = "http://www.w3.org/2000/svg";

  // Dim non-selected region shapes when filtering
  document.querySelectorAll("[data-region-shape]").forEach((shape) => {
    const regionShape = shape.getAttribute("data-region-shape");
    const dimmed = state.region !== "all" && state.region !== regionShape;
    shape.classList.toggle("is-dimmed", dimmed);
  });

  el.mapPins.innerHTML = "";

  // Custom label offset overrides (CSS direction: ltr on SVG: start = right, end = left)
  const labelOffsets = {
    kiruna: { dx: 0, dy: -11, anchor: "middle" },
    umea: { dx: -11, dy: 4, anchor: "end" },
    uppsala: { dx: 11, dy: -6, anchor: "start" },
    stockholm: { dx: 12, dy: 10, anchor: "start" },
    orebro: { dx: -11, dy: -6, anchor: "end" },
    goteborg: { dx: -11, dy: 2, anchor: "end" },
    jonkoping: { dx: 11, dy: 12, anchor: "start" },
    visby: { dx: 11, dy: 4, anchor: "start" },
    lund: { dx: 11, dy: -5, anchor: "start" },
    malmo: { dx: -11, dy: 10, anchor: "end" }
  };

  CITIES.forEach((city) => {
    const isActive = city.id === state.selectedCityId;
    const isVisible = filteredIds.has(city.id);
    const { x, y } = city.mapCoords;
    const offset = labelOffsets[city.id] || { dx: 10, dy: 4, anchor: "start" };
    const displayName = isAr ? city.nameAr : city.nameSv;

    const group = document.createElementNS(ns, "g");
    group.setAttribute(
      "class",
      `map-pin map-pin--${city.region}${isActive ? " is-active" : ""}${!isVisible ? " is-filtered-out" : ""}`
    );
    group.setAttribute("role", "button");
    group.setAttribute("tabindex", "0");
    group.setAttribute("data-map-city", city.id);
    group.setAttribute("aria-pressed", String(isActive));
    group.setAttribute("aria-label", `${city.nameAr} / ${city.nameSv}`);

    const halo = document.createElementNS(ns, "circle");
    halo.setAttribute("class", "map-pin__halo");
    halo.setAttribute("cx", String(x));
    halo.setAttribute("cy", String(y));
    halo.setAttribute("r", isActive ? "13" : "10");

    const dot = document.createElementNS(ns, "circle");
    dot.setAttribute("class", "map-pin__dot");
    dot.setAttribute("cx", String(x));
    dot.setAttribute("cy", String(y));
    dot.setAttribute("r", isActive ? "6.2" : "4.8");

    const label = document.createElementNS(ns, "text");
    label.setAttribute("class", "map-pin__label");
    label.setAttribute("x", String(x + offset.dx));
    label.setAttribute("y", String(y + offset.dy));
    label.setAttribute("text-anchor", offset.anchor);
    label.textContent = displayName;

    group.appendChild(halo);
    group.appendChild(dot);
    group.appendChild(label);
    el.mapPins.appendChild(group);
  });
}

function renderCityList(filtered) {
  const isAr = state.lang === "ar";
  el.emptyState.hidden = filtered.length > 0;

  el.cityList.innerHTML = filtered
    .map((city) => {
      const active = city.id === state.selectedCityId;
      const regionInfo = getRegionInfo(city.region);
      const primary = isAr ? city.nameAr : city.nameSv;
      const secondary = isAr ? city.nameSv : city.nameAr;
      const lan = isAr ? `${city.lanAr} (${city.lanSv})` : city.lanSv;
      const regionPill = isAr ? regionInfo.shortAr : regionInfo.shortSv;
      const tagline = isAr ? city.taglineAr : city.taglineSv;

      return `
        <div role="listitem">
          <button
            type="button"
            class="city-card"
            data-city-id="${city.id}"
            aria-pressed="${active}"
          >
            <div class="city-card__top">
              <span class="city-card__names">
                <span class="city-card__primary">${escapeHtml(primary)}</span>
                <span class="city-card__secondary" lang="${isAr ? "sv" : "ar"}" dir="${isAr ? "ltr" : "rtl"}">${escapeHtml(secondary)}</span>
              </span>
              <span class="pill pill--region-${city.region}">${escapeHtml(regionPill)}</span>
            </div>
            <span class="city-card__meta">${escapeHtml(lan)}</span>
            <p class="city-card__tagline">${escapeHtml(tagline)}</p>
          </button>
        </div>
      `;
    })
    .join("");
}

function renderCityDetail(filtered) {
  const t = UI[state.lang];
  const isAr = state.lang === "ar";
  const city = CITIES.find((c) => c.id === state.selectedCityId) || CITIES[0];
  const regionInfo = getRegionInfo(city.region);

  const navList = filtered.length > 0 ? filtered : CITIES;
  const currentIndex = Math.max(0, navList.findIndex((c) => c.id === city.id));
  const prevCity = navList[(currentIndex - 1 + navList.length) % navList.length];
  const nextCity = navList[(currentIndex + 1) % navList.length];

  const primaryName = isAr ? city.nameAr : city.nameSv;
  const altName = isAr ? city.nameSv : city.nameAr;
  const tagline = isAr ? city.taglineAr : city.taglineSv;
  const kommun = isAr ? `${city.kommunAr} (${city.kommunSv})` : city.kommunSv;
  const lan = isAr ? `${city.lanAr} (${city.lanSv})` : city.lanSv;
  const regionName = isAr ? regionInfo.nameAr : regionInfo.nameSv;

  const vocabHtml = city.vocab
    .map(
      (item) => `
      <div class="vocab-item">
        <span class="vocab-item__sv" lang="sv" dir="ltr">${escapeHtml(item.sv)}</span>
        <span class="vocab-item__ar" lang="ar" dir="rtl">${escapeHtml(item.ar)}</span>
        <span class="vocab-item__note" lang="ar" dir="rtl">${escapeHtml(item.noteAr)}</span>
      </div>
    `
    )
    .join("");

  const sourcesHtml = city.sources
    .map((src) => {
      const title = isAr ? src.titleAr : src.titleSv;
      return `
        <li class="source-item">
          <a
            class="source-item__link"
            href="${escapeHtml(src.url)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>${escapeHtml(title)}</span>
            <span class="ext-arrow" aria-hidden="true">↗</span>
            <span class="sr-only">(${escapeHtml(t.extLabel)})</span>
          </a>
          <span class="source-item__meta">${escapeHtml(t.sourcesMeta(src.org, src.accessed))}</span>
        </li>
      `;
    })
    .join("");

  el.cityDetail.innerHTML = `
    <header class="detail-header">
      <div class="detail-header__badges">
        <span class="pill pill--region-${city.region}">${escapeHtml(regionName)}</span>
        <span class="pill pill--verified">${escapeHtml(t.verifiedBadge)}</span>
      </div>
      <h2 class="detail-header__title" id="detail-city-heading">
        <span>${escapeHtml(primaryName)}</span>
        <span class="detail-header__alt" lang="${isAr ? "sv" : "ar"}" dir="${isAr ? "ltr" : "rtl"}">${escapeHtml(altName)}</span>
      </h2>
      <p class="detail-header__tagline">${escapeHtml(tagline)}</p>
      <div class="detail-admin">
        <span><strong>${escapeHtml(t.kommunLabel)}</strong> ${escapeHtml(kommun)}</span>
        <span><strong>${escapeHtml(t.lanLabel)}</strong> ${escapeHtml(lan)}</span>
        <span><strong>${escapeHtml(t.regionLabel)}</strong> ${escapeHtml(regionName)}</span>
      </div>
    </header>

    <div class="detail-blocks">
      <section class="detail-block detail-block--verified">
        <div class="detail-block__head">
          <h3 class="detail-block__title">${escapeHtml(t.secCharacter)}</h3>
          <span class="pill pill--verified">${escapeHtml(t.verifiedBadge)}</span>
        </div>
        <p class="detail-block__text">${escapeHtml(isAr ? city.character.verifiedAr : city.character.verifiedSv)}</p>
      </section>

      <section class="detail-block detail-block--editorial">
        <div class="detail-block__head">
          <h3 class="detail-block__title">${escapeHtml(t.secFamily)}</h3>
          <span class="pill pill--editorial">${escapeHtml(t.editorialBadge)}</span>
        </div>
        <p class="detail-block__text">${escapeHtml(isAr ? city.familyOverview.editorialAr : city.familyOverview.editorialSv)}</p>
      </section>

      <div class="detail-two-col">
        <section class="detail-block detail-block--verified">
          <div class="detail-block__head">
            <h3 class="detail-block__title">${escapeHtml(t.secNature)}</h3>
            <span class="pill pill--verified">${escapeHtml(t.verifiedBadge)}</span>
          </div>
          <p class="detail-block__text">${escapeHtml(isAr ? city.natureWater.verifiedAr : city.natureWater.verifiedSv)}</p>
        </section>

        <section class="detail-block detail-block--verified">
          <div class="detail-block__head">
            <h3 class="detail-block__title">${escapeHtml(t.secLandmark)}</h3>
            <span class="pill pill--verified">${escapeHtml(t.verifiedBadge)}</span>
          </div>
          <p class="detail-block__text">${escapeHtml(isAr ? city.landmark.verifiedAr : city.landmark.verifiedSv)}</p>
        </section>
      </div>

      <div class="detail-two-col">
        <section class="detail-block detail-block--editorial">
          <div class="detail-block__head">
            <h3 class="detail-block__title">${escapeHtml(t.secTransport)}</h3>
            <span class="pill pill--editorial">${escapeHtml(t.editorialBadge)}</span>
          </div>
          <p class="detail-block__text">${escapeHtml(isAr ? city.transportNote.editorialAr : city.transportNote.editorialSv)}</p>
        </section>

        <section class="detail-block detail-block--editorial">
          <div class="detail-block__head">
            <h3 class="detail-block__title">${escapeHtml(t.secSeason)}</h3>
            <span class="pill pill--editorial">${escapeHtml(t.editorialBadge)}</span>
          </div>
          <p class="detail-block__text">${escapeHtml(isAr ? city.seasonalTip.editorialAr : city.seasonalTip.editorialSv)}</p>
        </section>
      </div>

      <section class="detail-block detail-block--editorial">
        <div class="detail-block__head">
          <h3 class="detail-block__title">${escapeHtml(t.secVocab)}</h3>
          <span class="pill pill--editorial">${escapeHtml(t.editorialBadge)}</span>
        </div>
        <div class="vocab-grid">${vocabHtml}</div>
      </section>

      <section class="question-box">
        <div class="detail-block__head">
          <h3 class="detail-block__title">${escapeHtml(t.secQuestion)}</h3>
          <span class="pill pill--editorial">${escapeHtml(t.editorialBadge)}</span>
        </div>
        <p class="question-box__q">${escapeHtml(isAr ? city.familyQuestion.ar : city.familyQuestion.sv)}</p>
      </section>

      <section class="detail-block detail-block--verified">
        <div class="detail-block__head">
          <h3 class="detail-block__title">${escapeHtml(t.secSources)}</h3>
          <span class="pill pill--verified">${escapeHtml(t.verifiedBadge)}</span>
        </div>
        <ul class="sources-list">${sourcesHtml}</ul>
      </section>
    </div>

    <nav class="detail-nav" aria-label="${isAr ? "التنقل بين المدن" : "Navigera mellan städer"}">
      <button type="button" class="detail-nav__btn" data-nav-city="${prevCity.id}">
        ${escapeHtml(t.prevCity(isAr ? prevCity.nameAr : prevCity.nameSv))}
      </button>
      <button type="button" class="detail-nav__btn" data-nav-city="${nextCity.id}">
        ${escapeHtml(t.nextCity(isAr ? nextCity.nameAr : nextCity.nameSv))}
      </button>
    </nav>
  `;
}

function renderTourismLinks() {
  const isAr = state.lang === "ar";
  const t = UI[state.lang];

  el.tourismGrid.innerHTML = TOURISM_LINKS.map((item) => {
    const label = isAr ? item.labelAr : item.labelSv;
    const desc = isAr ? item.descAr : item.descSv;
    const badge = isAr ? item.badgeAr : item.badgeSv;
    return `
      <a
        class="tourism-link-card"
        href="${escapeHtml(item.url)}"
        target="_blank"
        rel="noopener noreferrer"
        data-tourism-id="${escapeHtml(item.id)}"
      >
        <div>
          <div class="tourism-link-card__title">
            <span>${escapeHtml(label)}</span>
            <span class="ext-arrow" aria-hidden="true">↗</span>
            <span class="sr-only">(${escapeHtml(t.extLabel)})</span>
          </div>
          <p class="tourism-link-card__desc">${escapeHtml(desc)}</p>
        </div>
        <span class="tourism-link-card__badge">${escapeHtml(badge)}</span>
      </a>
    `;
  }).join("");
}

function selectCity(cityId, shouldScrollOnMobile = false) {
  const target = CITIES.find((c) => c.id === cityId);
  if (!target) return;

  // If city is outside active region filter, switch to "all" so user always sees their chosen pin
  if (state.region !== "all" && target.region !== state.region) {
    state.region = "all";
  }

  state.selectedCityId = cityId;
  if (window.history && typeof window.history.replaceState === "function") {
    window.history.replaceState(null, "", `#city=${cityId}`);
  }
  renderAll();

  if (shouldScrollOnMobile && window.innerWidth <= 1024) {
    el.cityDetail.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function renderAll() {
  const filtered = getFilteredCities();
  syncSelectedCity(filtered);
  const filteredIds = new Set(filtered.map((c) => c.id));

  renderStaticCopy();
  renderRegionFilters(filtered.length);
  renderMap(filteredIds);
  renderCityList(filtered);
  renderCityDetail(filtered);
  renderTourismLinks();
}

function bindEvents() {
  el.langAr.addEventListener("click", () => {
    if (state.lang !== "ar") {
      state.lang = "ar";
      renderAll();
    }
  });

  el.langSv.addEventListener("click", () => {
    if (state.lang !== "sv") {
      state.lang = "sv";
      renderAll();
    }
  });

  el.searchInput.addEventListener("input", (event) => {
    state.query = event.target.value;
    renderAll();
  });

  el.searchClear.addEventListener("click", () => {
    state.query = "";
    el.searchInput.value = "";
    el.searchInput.focus();
    renderAll();
  });

  el.regionFilters.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-region]");
    if (!btn) return;
    state.region = btn.getAttribute("data-region");
    renderAll();
  });

  const resetFilters = () => {
    state.region = "all";
    state.query = "";
    el.searchInput.value = "";
    renderAll();
  };

  el.resetFiltersBtn.addEventListener("click", resetFilters);
  el.emptyResetBtn.addEventListener("click", resetFilters);

  el.cityList.addEventListener("click", (event) => {
    const card = event.target.closest("[data-city-id]");
    if (!card) return;
    selectCity(card.getAttribute("data-city-id"), true);
  });

  el.mapPins.addEventListener("click", (event) => {
    const pin = event.target.closest("[data-map-city]");
    if (!pin) return;
    selectCity(pin.getAttribute("data-map-city"), true);
  });

  el.mapPins.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const pin = event.target.closest("[data-map-city]");
    if (!pin) return;
    event.preventDefault();
    selectCity(pin.getAttribute("data-map-city"), true);
  });

  el.cityDetail.addEventListener("click", (event) => {
    const navBtn = event.target.closest("[data-nav-city]");
    if (!navBtn) return;
    selectCity(navBtn.getAttribute("data-nav-city"), false);
    el.cityDetail.focus();
  });

  window.addEventListener("hashchange", () => {
    const match = (window.location.hash || "").match(/^#city=([a-z0-9-]+)$/i);
    if (match && CITIES.some((c) => c.id === match[1]) && match[1] !== state.selectedCityId) {
      selectCity(match[1], false);
    }
  });
}

bindEvents();
renderAll();
