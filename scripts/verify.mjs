#!/usr/bin/env node
/**
 * Automated verification script for:
 * 02 Familjebron — المدن السويدية | Svenska städer
 *
 * Checks:
 * 1. Required project files exist
 * 2. Exactly 10 unique required cities with all bilingual fields & 4 Swedish words each
 * 3. At least 2 verified official sources per city (at least 1 municipality/region)
 * 4. SOURCES.md exists and documents every city, source URL, access date, confidence, and human review
 * 5. No duplicate city IDs, taglines, descriptions, questions, or vocab words
 * 6. No population counts or timetable/ticket price artifacts in city data
 * 7. Visible AI disclosure in both Arabic and Swedish
 * 8. Linktree tourist links block with all 4 items and rel="noopener noreferrer"
 * 9. External links strictly restricted to allowlisted domains
 * 10. Zero externally loaded resources, tracking scripts, analytics, or API keys
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ACCESS_DATE, CITIES, REGIONS, TOURISM_LINKS } from "../data/cities.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

const EXPECTED_CITIES = [
  "Stockholm",
  "Göteborg",
  "Malmö",
  "Uppsala",
  "Lund",
  "Örebro",
  "Jönköping",
  "Visby",
  "Umeå",
  "Kiruna"
];

const REQUIRED_FILES = [
  ".nojekyll",
  "index.html",
  "styles.css",
  "js/app.js",
  "data/cities.js",
  "scripts/verify.mjs",
  "README.md",
  "SOURCES.md"
];

const ALLOWED_EXTERNAL_HOSTS = new Set([
  // Verified official municipal / regional / institution / tourism domains
  "stockholmskallan.stockholm.se",
  "www.vasamuseet.se",
  "www.su.se",
  "goteborg.se",
  "www.goteborg.com",
  "malmo.se",
  "www.visitmalmo.se",
  "www.uppsala.se",
  "destinationuppsala.se",
  "lund.se",
  "visitlund.se",
  "www.orebro.se",
  "www.visitorebro.se",
  "www.jonkoping.se",
  "jkpg.com",
  "gotland.se",
  "gotland.com",
  "www.umea.se",
  "visitumea.se",
  "kiruna.se",
  "kirunalapland.se",
  // Allowed Linktree tourist links block hosts (confirmed from main project, opened on click only)
  "calendly.com",
  "www.getyourguide.com",
  "www.raedshihab.com",
  "linktr.ee"
]);

const errors = [];
const passed = [];

function check(condition, okMsg, failMsg) {
  if (condition) {
    passed.push(okMsg);
  } else {
    errors.push(failMsg);
  }
}

function readText(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

// 1. Required files
for (const file of REQUIRED_FILES) {
  const exists = fs.existsSync(path.join(ROOT, file));
  check(exists, `File exists: ${file}`, `Missing required file: ${file}`);
}

const html = readText("index.html");
const css = readText("styles.css");
const appJs = readText("js/app.js");
const dataJs = readText("data/cities.js");
const sourcesMd = readText("SOURCES.md");

check(
  html.includes('href="./styles.css"') && html.includes('src="./js/app.js"'),
  "index.html uses relative ./ asset paths compatible with GitHub Pages subpath",
  "index.html must use relative ./styles.css and ./js/app.js paths for GitHub Pages subpath"
);

// 2. Exactly 10 unique cities matching required list
check(
  CITIES.length === 10,
  `Dataset has exactly 10 cities`,
  `Expected 10 cities, found ${CITIES.length}`
);

const uniqueIds = new Set(CITIES.map((c) => c.id));
const uniqueSvNames = new Set(CITIES.map((c) => c.nameSv));
const uniqueArNames = new Set(CITIES.map((c) => c.nameAr));

check(uniqueIds.size === 10, "All 10 city IDs are unique", `Duplicate city IDs found (${uniqueIds.size}/10)`);
check(uniqueSvNames.size === 10, "All 10 Swedish city names are unique", "Duplicate Swedish city names found");
check(uniqueArNames.size === 10, "All 10 Arabic city names are unique", "Duplicate Arabic city names found");

for (const expectedName of EXPECTED_CITIES) {
  check(
    uniqueSvNames.has(expectedName),
    `City present: ${expectedName}`,
    `Missing required city: ${expectedName}`
  );
}

// Regions check
const validRegionIds = new Set(["norrland", "svealand", "gotaland"]);
check(
  REGIONS.some((r) => r.id === "norrland") &&
    REGIONS.some((r) => r.id === "svealand") &&
    REGIONS.some((r) => r.id === "gotaland"),
  "All 3 Swedish regions (Norrland, Svealand, Götaland) defined with explanations",
  "Missing one or more required regions in REGIONS"
);

// 3. Per-city completeness, sources, uniqueness, and no population/price artifacts
const seenTaglines = new Set();
const seenQuestions = new Set();
const seenCharacters = new Set();
const forbiddenDataPatterns = [
  { regex: /\binvånare\b/i, label: "Swedish population count keyword (invånare)" },
  { regex: /نسمة/, label: "Arabic population count keyword (نسمة)" },
  { regex: /\bSEK\b|\bkr\/|\bkronor\b/i, label: "Currency/ticket price reference" },
  { regex: /\bkl\.\s*\d{1,2}/i, label: "Timetable clock reference (kl.)" }
];

for (const city of CITIES) {
  const prefix = `[${city.nameSv}]`;

  check(
    Boolean(city.nameAr && city.nameSv && city.kommunAr && city.kommunSv && city.lanAr && city.lanSv),
    `${prefix} Admin metadata complete`,
    `${prefix} Missing name, kommun, or län fields`
  );

  check(
    validRegionIds.has(city.region),
    `${prefix} Valid region (${city.region})`,
    `${prefix} Invalid region: ${city.region}`
  );

  const requiredTextFields = [
    city.taglineAr,
    city.taglineSv,
    city.character?.verifiedAr,
    city.character?.verifiedSv,
    city.familyOverview?.editorialAr,
    city.familyOverview?.editorialSv,
    city.natureWater?.verifiedAr,
    city.natureWater?.verifiedSv,
    city.landmark?.verifiedAr,
    city.landmark?.verifiedSv,
    city.transportNote?.editorialAr,
    city.transportNote?.editorialSv,
    city.seasonalTip?.editorialAr,
    city.seasonalTip?.editorialSv,
    city.familyQuestion?.ar,
    city.familyQuestion?.sv
  ];

  check(
    requiredTextFields.every((val) => typeof val === "string" && val.trim().length >= 15),
    `${prefix} All narrative & editorial fields present`,
    `${prefix} One or more required narrative/editorial fields are missing or too short`
  );

  // Uniqueness checks
  check(
    !seenTaglines.has(city.taglineAr) && !seenTaglines.has(city.taglineSv),
    `${prefix} Unique taglines`,
    `${prefix} Duplicate tagline detected`
  );
  seenTaglines.add(city.taglineAr);
  seenTaglines.add(city.taglineSv);

  check(
    !seenQuestions.has(city.familyQuestion.ar),
    `${prefix} Unique family question`,
    `${prefix} Duplicate family question detected`
  );
  seenQuestions.add(city.familyQuestion.ar);

  check(
    !seenCharacters.has(city.character.verifiedAr),
    `${prefix} Unique character description`,
    `${prefix} Duplicate character description detected`
  );
  seenCharacters.add(city.character.verifiedAr);

  // 4 Swedish words with Arabic meanings
  check(
    Array.isArray(city.vocab) && city.vocab.length === 4,
    `${prefix} Has 4 Swedish vocabulary words`,
    `${prefix} Expected 4 vocab words, found ${city.vocab?.length}`
  );
  const vocabSv = new Set((city.vocab || []).map((v) => v.sv.toLowerCase()));
  check(
    vocabSv.size === 4 && (city.vocab || []).every((v) => v.sv && v.ar),
    `${prefix} All 4 vocabulary words unique with Arabic meanings`,
    `${prefix} Duplicate or incomplete vocabulary entry`
  );

  // At least 2 sources, at least 1 official municipality/region, all documented in SOURCES.md
  check(
    Array.isArray(city.sources) && city.sources.length >= 2,
    `${prefix} Has ${city.sources?.length || 0} verified sources (>= 2)`,
    `${prefix} Fewer than 2 sources`
  );
  const hasOfficialMunicipalOrRegion = (city.sources || []).some(
    (s) => s.type === "official_municipality" || s.type === "official_region"
  );
  check(
    hasOfficialMunicipalOrRegion,
    `${prefix} Includes official municipality or region source`,
    `${prefix} Missing official municipality/region source`
  );

  for (const src of city.sources || []) {
    let parsedUrl = null;
    try {
      parsedUrl = new URL(src.url);
    } catch {
      parsedUrl = null;
    }
    check(
      parsedUrl !== null && parsedUrl.protocol === "https:",
      `${prefix} Valid HTTPS source URL (${src.url})`,
      `${prefix} Invalid or non-HTTPS source URL: ${src.url}`
    );
    check(
      src.accessed === "2026-12-26",
      `${prefix} Source access date recorded as 2026-12-26`,
      `${prefix} Unexpected source access date: ${src.accessed}`
    );
    check(
      sourcesMd.includes(src.url),
      `${prefix} Source URL documented in SOURCES.md`,
      `${prefix} Source URL missing from SOURCES.md: ${src.url}`
    );
  }

  // No population/timetable/price patterns
  const combinedCopy = requiredTextFields.join(" ");
  for (const { regex, label } of forbiddenDataPatterns) {
    check(
      !regex.test(combinedCopy),
      `${prefix} Free of ${label}`,
      `${prefix} Contains forbidden pattern (${label})`
    );
  }
}

// 4. SOURCES.md structural checks
check(
  ACCESS_DATE === "2026-12-26" && sourcesMd.includes("2026-12-26"),
  "SOURCES.md records access date 2026-12-26",
  "SOURCES.md missing access date 2026-12-26"
);
check(
  sourcesMd.includes("درجة الثقة") && sourcesMd.includes("مراجعة بشرية"),
  "SOURCES.md includes confidence levels and human review notes",
  "SOURCES.md missing confidence or human review sections"
);
for (const city of CITIES) {
  check(
    sourcesMd.includes(city.nameSv) && sourcesMd.includes(city.nameAr),
    `SOURCES.md covers ${city.nameSv} (${city.nameAr})`,
    `SOURCES.md missing section for ${city.nameSv}`
  );
}

// 5. Visible AI disclosure in both Arabic and Swedish
check(
  html.includes("الذكاء الاصطناعي") && html.includes("مراجعة بشرية"),
  "Arabic AI disclosure & human review notice present in index.html",
  "Missing Arabic AI disclosure in index.html"
);
check(
  html.includes("AI-stöd") && html.includes("mänsklig granskning"),
  "Swedish AI disclosure & human review notice present in index.html",
  "Missing Swedish AI disclosure in index.html"
);

// 6. Linktree tourist links block (exact 4 confirmed URLs from main project)
const expectedTourismEntries = [
  {
    labelAr: "جولة ستوكهولم الخاصة",
    url: "https://calendly.com/raedshihab/stockholm-tour?month=2026-12"
  },
  {
    labelAr: "GetYourGuide Stockholm",
    url: "https://www.getyourguide.com/s/?partner_id=P1UQ3WU&q=Stockholm&et=165393"
  },
  {
    labelAr: "دليل السفر إلى السويد بالعربية",
    url: "https://www.raedshihab.com/السويد/"
  },
  {
    labelAr: "كل روابط Linktree",
    url: "https://linktr.ee/raedshihab"
  }
];
check(
  TOURISM_LINKS.length === 4,
  "Linktree tourist links block contains all 4 links",
  `Expected 4 Linktree tourist links, found ${TOURISM_LINKS.length}`
);
for (const expected of expectedTourismEntries) {
  const match = TOURISM_LINKS.find(
    (item) => item.labelAr === expected.labelAr && item.url === expected.url
  );
  check(
    Boolean(match),
    `Confirmed tourism link matches exact URL: ${expected.labelAr} -> ${expected.url}`,
    `Missing or mismatched confirmed tourism link: ${expected.labelAr} (expected ${expected.url})`
  );
}
for (const item of TOURISM_LINKS) {
  check(
    sourcesMd.includes(item.url),
    `Tourism link URL documented in SOURCES.md (${item.id})`,
    `Tourism link URL missing from SOURCES.md: ${item.url}`
  );
}

const removedLegacyUrls = [
  "getyourguide.com/stockholm-l50",
  "raed-sweden-guide.a-abushihab.chatgpt.site"
];
const allProjectText = html + css + appJs + dataJs + sourcesMd + readText("README.md");
for (const legacyUrl of removedLegacyUrls) {
  check(
    !allProjectText.includes(legacyUrl),
    `Removed legacy URL absent from project: ${legacyUrl}`,
    `Legacy URL must be removed from project: ${legacyUrl}`
  );
}

// Check rel="noopener noreferrer" & target="_blank" in app.js external anchors
const anchorMatches = appJs.match(/<a[\s\S]*?>/g) || [];
check(
  anchorMatches.length >= 2,
  `Found ${anchorMatches.length} dynamic external anchor templates in js/app.js`,
  "Expected external anchor templates in js/app.js"
);
for (const tag of anchorMatches) {
  check(
    tag.includes('target="_blank"') && tag.includes('rel="noopener noreferrer"'),
    "External anchor template includes target=\"_blank\" and rel=\"noopener noreferrer\"",
    `External anchor missing target="_blank" or rel="noopener noreferrer": ${tag}`
  );
}

// 7. Only allowlisted external domains across runtime code (ignore SVG XML namespace)
const runtimeFiles = [
  { name: "index.html", content: html },
  { name: "styles.css", content: css },
  { name: "js/app.js", content: appJs },
  { name: "data/cities.js", content: dataJs }
];

const urlRegex = /https?:\/\/[^\s"'`<>()]+/g;
for (const file of runtimeFiles) {
  const urls = file.content.match(urlRegex) || [];
  for (const rawUrl of urls) {
    if (rawUrl === "http://www.w3.org/2000/svg") continue;
    let parsed;
    try {
      parsed = new URL(rawUrl);
    } catch {
      errors.push(`Malformed URL in ${file.name}: ${rawUrl}`);
      continue;
    }
    check(
      parsed.protocol === "https:",
      `HTTPS enforced in ${file.name}: ${parsed.hostname}`,
      `Non-HTTPS URL found in ${file.name}: ${rawUrl}`
    );
    check(
      ALLOWED_EXTERNAL_HOSTS.has(parsed.hostname),
      `Allowlisted external host in ${file.name}: ${parsed.hostname}`,
      `Unallowlisted external host in ${file.name}: ${parsed.hostname} (${rawUrl})`
    );
  }
}

// 8. Zero externally loaded resources, tracking scripts, network calls, or API keys
const externalAssetChecks = [
  { name: "external <link>", regex: /<link[^>]+href=["']https?:/i, content: html },
  { name: "external <script>", regex: /<script[^>]+src=["']https?:/i, content: html },
  { name: "external <img>", regex: /<img[^>]+src=["']https?:/i, content: html + appJs },
  { name: "<iframe> embed", regex: /<iframe\b/i, content: html + appJs },
  { name: "CSS external @import/url()", regex: /(?:@import|url\()\s*['"]?https?:/i, content: css },
  { name: "runtime fetch/XHR/sendBeacon", regex: /\b(fetch\s*\(|XMLHttpRequest|sendBeacon)\b/, content: appJs + dataJs },
  {
    name: "analytics/tracking scripts",
    regex: /\b(gtag|google-analytics|googletagmanager|fbq|hotjar|plausible|matomo|clarity\.ms)\b/i,
    content: html + appJs + dataJs
  },
  {
    name: "API keys or tokens",
    regex: /\b(AIza[0-9A-Za-z\-_]{20,}|sk-[0-9A-Za-z]{20,}|ghp_[0-9A-Za-z]{20,}|Bearer\s+[A-Za-z0-9\-_.]+)\b/,
    content: html + css + appJs + dataJs
  }
];

for (const item of externalAssetChecks) {
  check(
    !item.regex.test(item.content),
    `Zero ${item.name} detected`,
    `Forbidden ${item.name} detected!`
  );
}

// Summary
console.log(`\n=== 02 Familjebron — Svenska städer Verification ===`);
console.log(`Passed checks: ${passed.length}`);
console.log(`Failed checks: ${errors.length}`);

if (errors.length > 0) {
  console.error("\nFailures:");
  for (const err of errors) {
    console.error(`  ✗ ${err}`);
  }
  process.exit(1);
}

console.log("\nAll verification checks passed cleanly.\n");
