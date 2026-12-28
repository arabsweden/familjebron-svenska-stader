/* ==========================================================================
   استوديو الحلقة — Episode Studio (رائد شهاب | عرب السويد)
   ملف المنطق الكامل بدون أي مكتبات خارجية — يعمل محليًا من file:// أو أي متصفح
   ========================================================================== */

(function (globalScope) {
  "use strict";

  /* ========================================================================
     1) سجل الحلقات المنشورة والمنفّذة (قابل للتعديل بسهولة من رائد)
     ------------------------------------------------------------------------
     لإضافة حلقة جديدة بعد نشرها أو تنفيذها:
     أضف سطرًا جديدًا داخل المصفوفة DONE_EPISODES_REGISTRY أدناه بنفس الصيغة:
     {
       axis: "مدن السويد",          // أو: "الأمثال السويدية" / "تاريخ السويد" / "جسر الأسرة"
       title: "الاسم بالعربية",
       aliases: ["الاسم بالسويدية", "صيغة بديلة اختيارية"]
     }
     ======================================================================== */
  const DONE_EPISODES_REGISTRY = [
    // --- الأمثال السويدية ---
    {
      axis: "الأمثال السويدية",
      title: "مثل «لا تصرخ قبل أن تعبر»",
      aliases: [
        "لا تصرخ قبل أن تعبر",
        "لا تصرخ قبل ان تعبر",
        "Man ska inte ropa hej förrän man är över bäcken",
        "Man ska inte ropa hej forran man ar over backen",
        "ropa hej",
        "över bäcken",
        "over backen"
      ]
    },

    // --- مدن السويد ---
    {
      axis: "مدن السويد",
      title: "هالمستاد",
      aliases: ["Halmstad", "هالمشتاد"]
    },
    {
      axis: "مدن السويد",
      title: "يونشوبينغ",
      aliases: ["Jönköping", "Jonkoping", "يونشوبنج", "يونكوبينغ"]
    },
    {
      axis: "مدن السويد",
      title: "لوليو",
      aliases: ["Luleå", "Lulea", "لوليا"]
    },
    {
      axis: "مدن السويد",
      title: "أوميو",
      aliases: ["Umeå", "Umea", "اوميو", "أوميا"]
    },
    {
      axis: "مدن السويد",
      title: "هوغاناس",
      aliases: ["Höganäs", "Hoganas", "هوغانس", "هوغانيس"]
    },
    {
      axis: "مدن السويد",
      title: "كيفك",
      aliases: ["Kivik", "كيفيك"]
    },
    {
      axis: "مدن السويد",
      title: "مارستراند",
      aliases: ["Marstrand", "مارشتراند"]
    },
    {
      axis: "مدن السويد",
      title: "فادستينا",
      aliases: ["Vadstena", "فادشتينا"]
    },
    {
      axis: "مدن السويد",
      title: "ترانوس",
      aliases: ["Tranås", "Tranas", "تراناس"]
    },
    {
      axis: "مدن السويد",
      title: "ألمهولت",
      aliases: ["Älmhult", "Almhult", "المهولت"]
    },
    {
      axis: "مدن السويد",
      title: "بورلينغه",
      aliases: ["Borlänge", "Borlange", "بورلينغي", "بورلانغه"]
    },
    {
      axis: "مدن السويد",
      title: "لوما",
      aliases: ["Lomma"]
    },

    // --- تاريخ السويد ---
    {
      axis: "تاريخ السويد",
      title: "لوتزن",
      aliases: ["Lützen", "Lutzen", "معركة لوتزن", "لوتسن", "Slaget vid Lützen"]
    },
    {
      axis: "تاريخ السويد",
      title: "الملكة كريستينا",
      aliases: ["Kristina", "Drottning Kristina", "كريستينا", "Queen Kristina", "Queen Christina"]
    },
    {
      axis: "تاريخ السويد",
      title: "عبور البحر المتجمد 1658",
      aliases: [
        "عبور البحر المتجمد",
        "البحر المتجمد 1658",
        "Tåget över Bält",
        "Taget over Balt",
        "Tåget över Bält 1658"
      ]
    },
    {
      axis: "تاريخ السويد",
      title: "نارفا",
      aliases: ["Narva", "معركة نارفا", "Slaget vid Narva"]
    },

    // --- جسر الأسرة ---
    {
      axis: "جسر الأسرة",
      title: "التواصل بين الأسرة والمدرسة (كاروسيل)",
      aliases: [
        "التواصل بين الأسرة والمدرسة",
        "التواصل مع المدرسة",
        "الأسرة والمدرسة",
        "Skola och familj"
      ]
    }
  ];

  /* ========================================================================
     2) الإعدادات الثابتة: المحاور، العبارات الدوّارة، وقائمة القواعد الـ 11
     ======================================================================== */
  const AXIS_CONFIG = {
    "الأمثال السويدية": {
      badge: "سلسلة الأمثال السويدية · عرب السويد",
      channel: "Arabsweden والمجموعات",
      isFamily: false,
      hashtags: ["#الأمثال_السويدية", "#السويد", "#عرب_السويد", "#رائد_شهاب"],
      coverPrefix: "مثل سويدي",
      visualSetting: "warm cozy Swedish Nordic living room and street cafe in Stockholm during soft daylight",
      dailyContext: "موقف يومي شائع في العمل أو الدراسة أو الحياة اليومية في السويد يوضح متى يستخدم السويديون هذا المثل"
    },
    "مدن السويد": {
      badge: "سلسلة مدن السويد · عرب السويد",
      channel: "Arabsweden والمجموعات",
      isFamily: false,
      hashtags: ["#مدن_السويد", "#السويد", "#عرب_السويد", "#رائد_شهاب"],
      coverPrefix: "مدينة",
      visualSetting: "authentic Swedish Nordic townscape with waterfront, clean cobblestone streets, colorful wooden houses, and natural sky",
      dailyContext: "كيف يلمس الزائر أو المقيم العربي طابع هذه المدينة في المواصلات أو الطبيعة أو الحياة العائلية"
    },
    "تاريخ السويد": {
      badge: "سلسلة تاريخ السويد · عرب السويد",
      channel: "Arabsweden والمجموعات",
      isFamily: false,
      hashtags: ["#تاريخ_السويد", "#السويد", "#عرب_السويد", "#رائد_شهاب"],
      coverPrefix: "قصة من التاريخ",
      visualSetting: "cinematic historical Swedish atmosphere with Nordic stone architecture, misty winter sea or museum-grade period ambience",
      dailyContext: "كيف نرى أثر هذا الحدث التاريخي اليوم في أسماء الأماكن أو الثقافة السويدية المعاصرة"
    },
    "جسر الأسرة": {
      badge: "سلسلة جسر الأسرة · Familjebron",
      channel: "Familjebron (لمواضيع الأسرة فقط)",
      isFamily: true,
      hashtags: ["#جسر_الأسرة", "#Familjebron", "#السويد", "#رائد_شهاب"],
      coverPrefix: "جسر الأسرة",
      visualSetting: "warm respectful Nordic family home, calm Swedish neighborhood park, parents and children in natural daylight (no close-up identifiable strangers)",
      dailyContext: "موقف تربوي أو عائلي عملي يواجه الأسرة العربية في السويد مع خطوة هادئة قابلة للتطبيق"
    }
  };

  const ROTATING_CLOSING_LINES = [
    "اكتبوا اقتراحاتكم",
    "ما مشكلتكم؟",
    "اقترحوا موضوعا",
    "نحن معكم",
    "انتظرونا في المنشور التالي"
  ];

  const RULES_CHECKLIST = [
    { id: "dup", label: "فحص تكرار" },
    { id: "cover", label: "كفر واضح أول إطار لا يغطي الوجه" },
    { id: "swedish_latin", label: "كلمات سويدية بحروف لاتينية على الشاشة" },
    { id: "center_text", label: "كتابة وسط الشاشة بخط كبير بعيدة عن الوجوه" },
    { id: "no_boxes", label: "لا مربعات" },
    { id: "branding", label: "علامة رائد شهاب + علم السويد + صفحة عرب السويد" },
    { id: "clean_audio", label: "صوت بلا صدى" },
    { id: "light_sfx", label: "مؤثرات خفيفة" },
    { id: "ai_label", label: "زر AI label" },
    { id: "spacing_3h", label: "فاصل 3 ساعات" },
    { id: "ig_manual", label: "إنستغرام/ستوري ينشرهما رائد" }
  ];

  // كلمات عامة تُستبعد من مطابقة الكلمة الواحدة حتى لا تعطي تحذيرًا خاطئًا لموضوع جديد
  const GENERIC_STOPWORDS = new Set([
    "مثل", "امثال", "مدينه", "مدن", "تاريخ", "السويد", "السويديه", "السويدي",
    "حلقه", "سلسله", "قصه", "جوله", "في", "من", "الي", "علي", "عن", "مع", "بين",
    "الاسره", "اسره", "جسر", "كاروسيل", "معركه", "الملكه", "ملكه", "عرب", "رائد",
    "شهاب", "موضوع", "جديد", "فيديو", "الحلقه", "sweden", "svenska", "sverige",
    "stad", "historia", "familj", "och", "vid", "man", "ska", "inte", "att", "det"
  ]);

  /* ========================================================================
     3) دوال التطبيع والمطابقة الذكية (عربي + سويدي)
     ======================================================================== */
  function normalizeText(raw) {
    if (!raw) return "";
    return String(raw)
      .toLowerCase()
      // إزالة التشكيل العربي والتطويل
      .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, "")
      // توحيد الحروف العربية المتقاربة
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي")
      .replace(/ؤ/g, "و")
      .replace(/ئ/g, "ي")
      // توحيد الحروف السويدية واللاتينية المعلمة
      .replace(/[åäàáâ]/g, "a")
      .replace(/[öòóô]/g, "o")
      .replace(/[éèêë]/g, "e")
      .replace(/[üùúû]/g, "u")
      // إزالة علامات الترقيم والأقواس والرموز مع إبقاء الحروف والأرقام
      .replace(/[^\u0621-\u064A0-9a-z\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function stripArabicPrefix(token) {
    if (!token || token.length < 4) return token;
    const stripped = token.replace(/^(وال|بال|كال|فال|لل|ال)/, "");
    return stripped.length >= 3 ? stripped : token;
  }

  function tokenizeMeaningful(normText) {
    if (!normText) return [];
    return normText
      .split(" ")
      .map(stripArabicPrefix)
      .filter((tok) => tok.length >= 2 && !GENERIC_STOPWORDS.has(tok));
  }

  function levenshteinDistance(a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;

    const prev = new Array(b.length + 1);
    const curr = new Array(b.length + 1);

    for (let j = 0; j <= b.length; j += 1) {
      prev[j] = j;
    }

    for (let i = 1; i <= a.length; i += 1) {
      curr[0] = i;
      for (let j = 1; j <= b.length; j += 1) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        curr[j] = Math.min(
          prev[j] + 1,
          curr[j - 1] + 1,
          prev[j - 1] + cost
        );
      }
      for (let j = 0; j <= b.length; j += 1) {
        prev[j] = curr[j];
      }
    }
    return prev[b.length];
  }

  function stringSimilarity(a, b) {
    if (!a || !b) return 0;
    if (a === b) return 1;
    const maxLen = Math.max(a.length, b.length);
    if (maxLen === 0) return 1;
    return 1 - levenshteinDistance(a, b) / maxLen;
  }

  function evaluateTargetMatch(normInput, inputTokens, rawTarget) {
    const normTarget = normalizeText(rawTarget);
    if (!normTarget || normTarget.length < 3) return null;

    // 1. تطابق كامل مباشر
    if (normInput === normTarget) {
      return { score: 1.0, reason: "تطابق تام", matchedText: rawTarget };
    }

    const targetTokens = tokenizeMeaningful(normTarget);
    const strippedTarget = stripArabicPrefix(normTarget);
    const strippedInput = stripArabicPrefix(normInput);

    if (strippedInput === strippedTarget) {
      return { score: 0.98, reason: "تطابق مباشر", matchedText: rawTarget };
    }

    // 2. تطابق جزئي آمن
    if (normTarget.length <= 5) {
      // للأسماء القصيرة (مثل لوما، كيفك، نارفا) نطابق ككلمة مستقلة حتى لا يقع تطابق خاطئ داخل كلمة مثل «معلومات»
      for (const tok of inputTokens) {
        if (tok === strippedTarget || tok === normTarget) {
          return { score: 0.95, reason: "تطابق بالاسم", matchedText: rawTarget };
        }
        if (tok.length >= 5 && normTarget.length >= 5 && stringSimilarity(tok, strippedTarget) >= 0.8) {
          return { score: 0.85, reason: "تشابه إملائي قريب", matchedText: rawTarget };
        }
      }
    } else {
      // للأسماء والعناوين الأطول (6 أحرف فأكثر مثل هالمستاد أو Halmstad أو المثل السويدي)
      if (normInput.includes(normTarget)) {
        return { score: 0.94, reason: "يحتوي على موضوع منفّذ", matchedText: rawTarget };
      }
      if (normInput.length >= 5 && normTarget.includes(normInput)) {
        return { score: 0.9, reason: "جزء من موضوع منفّذ", matchedText: rawTarget };
      }
    }

    // 3. تشابه نصي شامل (Levenshtein) للعبارات المتقاربة
    if (normInput.length >= 5 && normTarget.length >= 5) {
      const fullSim = stringSimilarity(normInput, normTarget);
      if (fullSim >= 0.78) {
        return { score: fullSim, reason: "تشابه إملائي مرتفع", matchedText: rawTarget };
      }
    }

    // 4. تطابق الكلمات المفتاحية (للمواضيع المركّبة أو الأخطاء الإملائية البسيطة)
    if (inputTokens.length > 0 && targetTokens.length > 0) {
      let matchedMeaningfulCount = 0;
      let bestTokSim = 0;

      for (const tTok of targetTokens) {
        for (const iTok of inputTokens) {
          if (iTok === tTok) {
            matchedMeaningfulCount += 1;
            bestTokSim = Math.max(bestTokSim, 1);
            break;
          }
          if (iTok.length >= 5 && tTok.length >= 5) {
            const sim = stringSimilarity(iTok, tTok);
            if (sim >= 0.8) {
              matchedMeaningfulCount += 1;
              bestTokSim = Math.max(bestTokSim, sim);
              break;
            }
          }
        }
      }

      // إذا كانت العبارة كلمة مميزة واحدة (مثل هالمستاد أو يونشوبينغ) وتطابقت بقوة
      if (targetTokens.length === 1 && matchedMeaningfulCount === 1 && targetTokens[0].length >= 4) {
        return { score: Math.max(0.84, bestTokSim * 0.92), reason: "تطابق كلمة مفتاحية", matchedText: rawTarget };
      }

      // إذا كانت العبارة متعددة الكلمات (مثل التواصل بين الأسرة والمدرسة أو عبور البحر المتجمد)
      if (targetTokens.length >= 2 && matchedMeaningfulCount >= 2) {
        const overlapRatio = matchedMeaningfulCount / targetTokens.length;
        if (overlapRatio >= 0.6) {
          return { score: 0.88, reason: "تطابق موضوع مشترك", matchedText: rawTarget };
        }
      }
    }

    return null;
  }

  function checkDuplicate(inputText, registry) {
    const list = Array.isArray(registry) ? registry : DONE_EPISODES_REGISTRY;
    const normInput = normalizeText(inputText);

    if (!normInput || normInput.length < 2) {
      return {
        status: "idle",
        isDuplicate: false,
        match: null
      };
    }

    const inputTokens = tokenizeMeaningful(normInput);
    let bestMatch = null;

    for (const item of list) {
      const candidates = [item.title].concat(Array.isArray(item.aliases) ? item.aliases : []);
      for (const candidate of candidates) {
        const hit = evaluateTargetMatch(normInput, inputTokens, candidate);
        if (hit && (!bestMatch || hit.score > bestMatch.score)) {
          bestMatch = {
            item: item,
            score: hit.score,
            reason: hit.reason,
            matchedText: hit.matchedText
          };
        }
      }
    }

    if (bestMatch) {
      return {
        status: "duplicate",
        isDuplicate: true,
        match: bestMatch
      };
    }

    return {
      status: "new",
      isDuplicate: false,
      match: null
    };
  }

  /* ========================================================================
     4) دوال التوليد والتدوير وتنظيف اسم الملف
     ======================================================================== */
  function getRotatingClosingLine(episodeNumber) {
    const parsed = parseInt(episodeNumber, 10);
    const ep = Number.isFinite(parsed) && parsed >= 1 ? parsed : 1;
    const index = (ep - 1) % ROTATING_CLOSING_LINES.length;
    return {
      episodeNumber: ep,
      index: index,
      positionInCycle: index + 1,
      totalInCycle: ROTATING_CLOSING_LINES.length,
      text: ROTATING_CLOSING_LINES[index]
    };
  }

  function buildCoverTitle(topic, axis) {
    const clean = String(topic || "")
      .replace(/[«»"'()[\]؟?!.:،؛]/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    if (!clean) return "حلقة جديدة اليوم";

    const words = clean.split(" ").filter(Boolean);
    if (words.length >= 2 && words.length <= 4) {
      return words.join(" ");
    }
    if (words.length > 4) {
      return words.slice(0, 4).join(" ");
    }

    // كلمة واحدة فقط -> نضيف كلمة وصفية من المحور لتكون ضمن 2–4 كلمات
    const cfg = AXIS_CONFIG[axis] || AXIS_CONFIG["مدن السويد"];
    if (axis === "مدن السويد") return "مدينة " + words[0] + " السويدية";
    if (axis === "الأمثال السويدية") return "مثل " + words[0] + " السويدي";
    if (axis === "تاريخ السويد") return "قصة " + words[0] + " التاريخية";
    if (axis === "جسر الأسرة") return "جسر الأسرة: " + words[0];
    return cfg.coverPrefix + " " + words[0];
  }

  function sanitizeFilename(topic, episodeNumber) {
    const parsed = parseInt(episodeNumber, 10);
    const ep = Number.isFinite(parsed) && parsed >= 1 ? parsed : 1;
    const epTag = "ep" + String(ep).padStart(2, "0");

    const cleaned = String(topic || "")
      .trim()
      // استبدال الحروف غير الصالحة لأسماء الملفات عبر الأنظمة
      .replace(/[\\/:*?"<>|«»'()[\]؟!،؛,.]+/g, " ")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 64);

    if (!cleaned) {
      return epTag + "-episode-pack.md";
    }
    return epTag + "-" + cleaned + ".md";
  }

  function generateEpisodePack(input) {
    const axis = AXIS_CONFIG[input.axis] ? input.axis : "الأمثال السويدية";
    const cfg = AXIS_CONFIG[axis];
    const topic = String(input.topic || "").trim() || "موضوع الحلقة";
    const ep = Math.max(1, parseInt(input.episodeNumber, 10) || 1);
    const platform = String(input.platform || "فيسبوك ريلز (Facebook Reels)").trim();
    const notes = String(input.notes || "").trim();
    const closing = getRotatingClosingLine(ep);
    const coverHeadline = buildCoverTitle(topic, axis);
    const notesLine = notes ? notes : "[لا توجد ملاحظات إضافية — أضف الزاوية أو المصدر الرسمي هنا]";

    // 1) سكربت فصيح 60 ثانية
    const script = [
      "【معلومات الحلقة】",
      `المحور: ${axis} | الحلقة #${ep} | القناة المقترحة: ${cfg.channel}`,
      `الموضوع: ${topic}`,
      `ملاحظة تحريرية: ${notesLine}`,
      "",
      "1) هوك (00:00 – 00:02) — خطّاف سريع مع ظهور الكفر من أول إطار:",
      `هل سمعتم من قبل عن «${topic}» في السويد؟ في ستين ثانية سنفهم القصة بوضوح وبساطة!`,
      "",
      "2) الشرح (00:02 – 00:32) — عربية فصحى حديثة + نطق سويدي بطيء وواضح:",
      `• المصطلح أو الاسم بالسويدية (يُعرض بحروف لاتينية سليمة Å/Ä/Ö): [أدخل الاسم أو العبارة بالسويدية هنا]`,
      `• التوثيق الرسمي (حقيقة موثّقة): [حقيقة موثقة من مصدر رسمي حول «${topic}» — اكتب المصدر وتاريخ التحقق YYYY-MM-DD]`,
      `• الفكرة الجوهرية للأسرة والمقيم العربي: [اشرح المعنى أو الخلفية في جملتين قصيرتين بدون أي حقائق غير موثّقة]`,
      "",
      "3) مثال يومي (00:32 – 00:50) — ربط مباشر بالحياة في السويد (اقتراح تحريري):",
      `• ${cfg.dailyContext}.`,
      `• مثال عملي بسيط: [اكتب مثالًا يوميًا قصيرًا من الحياة اليومية في السويد يقرّب «${topic}» للمشاهد العربي].`,
      "",
      "4) سؤال ختامي (00:50 – 01:00) — تحفيز التعليقات:",
      `هل مررتم بتجربة أو موقف يذكّركم بـ «${topic}» في السويد؟ شاركونا رأيكم في التعليقات، و${closing.text}!`
    ].join("\n");

    // 2) برومبتات 6 مشاهد Flow عمودية (9:16) بدون نص داخل المشهد
    const noTextRule =
      "STRICT RULE: NO text, NO letters, NO words, NO numbers, NO subtitles, NO watermarks, NO logos, NO readable signs anywhere in the frame.";
    const prompts = [
      `【تنبيه بوابة الاعتماد】 أنتج المشهد 1 + الصوت أولًا واعتمدهما قبل توليد المشاهد 2–6.`,
      `【المقاس】 عمودي 9:16 ملء الشاشة | إضاءة سويدية طبيعية | مساحة هادئة في أعلى الوسط لتركيب النص العربي لاحقًا في المونتاج.`,
      "",
      `المشهد 1 (00:00–00:05 | الهوك — بوابة الموافقة الأولى):`,
      `Vertical 9:16 full-frame cinematic opening shot for "${topic}" (${axis} in Sweden), ${cfg.visualSetting}. Smooth slow dolly push-in, clean uncluttered upper-center area for later editing overlay, crisp natural Nordic daylight, realistic human scale reference. ${noTextRule}`,
      "",
      `المشهد 2 (00:05–00:15 | التأسيس البصري):`,
      `Vertical 9:16 establishing wide shot showing authentic Swedish atmosphere connected to "${topic}", ${cfg.visualSetting}. One single sealed slow pan from right to left, balanced natural Nordic color grading, calm documentary tone. ${noTextRule}`,
      "",
      `المشهد 3 (00:15–00:28 | تفصيل ملمسي قريب):`,
      `Vertical 9:16 medium close-up detail shot capturing real-life Nordic textures and everyday objects linked to "${topic}" in Sweden. Gentle steady handheld realism, shallow depth of field, soft natural window or daylight illumination. ${noTextRule}`,
      "",
      `المشهد 4 (00:28–00:40 | المثال اليومي الحي):`,
      `Vertical 9:16 medium shot illustrating an everyday Swedish life moment related to "${topic}" (${cfg.visualSetting}), natural candid human movement from a respectful distance (no close-up faces of strangers or children), warm trustworthy mood. ${noTextRule}`,
      "",
      `المشهد 5 (00:40–00:50 | لحظة السكون الممسوكة Held Moment):`,
      `Vertical 9:16 locked-off calm held shot (2.5 seconds stillness) of peaceful Swedish scenery or meaningful focal detail evoking "${topic}", soft golden-hour Nordic light, subtle water/wind ambient motion, dignified documentary feel. ${noTextRule}`,
      "",
      `المشهد 6 (00:50–01:00 | الخاتمة والسؤال):`,
      `Vertical 9:16 warm closing wide-to-medium shot in Sweden with inviting Nordic horizon and soft evening glow, gentle slow pull-back leaving clean upper-middle space for closing caption and Raed Shihab watermark added later in post. ${noTextRule}`
    ].join("\n");

    // 3) نص صوت Google AI Studio
    const voice = [
      "【تعليمات الأداء الصوتي لـ Google AI Studio — لا تُقرأ بصوت عالٍ】",
      "- اللغة: عربية فصحى حديثة واضحة، نبرة دافئة وموثوقة بلا تكلف.",
      "- المدة المستهدفة: 55–60 ثانية، صوت صافٍ بلا صدى.",
      "- نطق الكلمات السويدية: rikssvenska صحيحة وببطء ووضوح تام.",
      "",
      "【النص الجاهز للقراءة】",
      `هل سمعتم من قبل عن ${topic} في السويد؟`,
      "...",
      `في هذه الدقيقة سنتعرف معًا على معنى وقصة ${topic} ببساطة ووضوح.`,
      "...",
      `[أدخل هنا جملة الحقيقة الموثّقة من مصدر رسمي مع الكلمة السويدية بنطق بطيء].`,
      "...",
      `وفي الحياة اليومية هنا في السويد، يظهر هذا الأمر بوضوح عندما [أدخل المثال اليومي القصير هنا].`,
      "...",
      `والآن أخبرونا في التعليقات: ما تجربتكم أو رأيكم حول ${topic}؟`,
      `${closing.text}!`
    ].join("\n");

    // 4) عنوان كفر ضخم (2–4 كلمات) + شارة السلسلة
    const cover = [
      `العنوان الضخم المقترح (2–4 كلمات): ${coverHeadline}`,
      `شارة السلسلة: ${cfg.badge} | الحلقة #${ep}`,
      `القناة: ${cfg.channel}`,
      "",
      "خيارات بديلة (2–4 كلمات):",
      `1) ${coverHeadline}`,
      `2) سر ${coverHeadline.split(" ").slice(0, 2).join(" ")}`,
      `3) تعرّف على ${coverHeadline.split(" ").slice(0, 2).join(" ")}`,
      "",
      "قواعد التصميم على أول إطار:",
      "- خط عربي ضخم جدًا ومقروء من أول إطار دون تغطية الوجه.",
      "- كتابة أي اسم/كلمة سويدية بخط لاتيني نظيف يدعم (Å / Ä / Ö) بلا مربعات.",
      "- العلامة المائية: «عرب السويد رائد شهاب» + علم السويد + اسم صفحة عرب السويد."
    ].join("\n");

    // 5) نص نشر بأربعة هاشتاغات فقط + إفصاح AI
    const hashtagsLine = cfg.hashtags.join(" ");
    const caption = [
      `🇸🇪 ${coverHeadline} — الحلقة ${ep}`,
      "",
      `هل سمعتم من قبل عن «${topic}»؟`,
      `في هذا الفيديو القصير نتناول الموضوع بالعربية الفصحى المبسطة مع النطق السويدي الصحيح.`,
      `• معلومة موثّقة: [حقيقة موثقة من مصدر رسمي — أضف المصدر وتاريخ التحقق].`,
      `• فائدة يومية: [أضف خلاصة سطر واحد تهم الأسرة أو المقيم العربي في السويد].`,
      "",
      `💬 ما رأيكم أو تجربتكم مع «${topic}»؟ ${closing.text}!`,
      "",
      `القناة: ${cfg.channel} | المنصة: ${platform}`,
      "",
      "إفصاح الذكاء الاصطناعي: تم إنتاج بعض العناصر البصرية أو الصوتية بمساعدة الذكاء الاصطناعي ومراجعتها بشريًا بواسطة رائد شهاب. (تذكير: تفعيل زر AI label في المنصة إلزامي قبل النشر).",
      "AI-upplysning: Visst visuellt/ljudmaterial är AI-assisterat och granskat av människa.",
      "",
      hashtagsLine
    ].join("\n");

    // 6) عبارة نهاية قصيرة دوّارة
    const closingBlock = [
      closing.text,
      "",
      `(العبارة رقم ${closing.positionInCycle} من ${closing.totalInCycle} — تدور تلقائيًا حسب رقم الحلقة #${ep})`
    ].join("\n");

    // 7) تعليق سؤال للتثبيت
    const pinned = [
      `📌 سؤال الحلقة #${ep}: ما تجربتكم أو أكثر شيء لفت انتباهكم حول «${topic}» في السويد؟`,
      `شاركوا تعليقكم ليستفيد الجميع — ${closing.text}!`
    ].join("\n");

    return {
      meta: {
        axis: axis,
        channel: cfg.channel,
        topic: topic,
        episodeNumber: ep,
        platform: platform,
        notes: notes,
        coverHeadline: coverHeadline,
        seriesBadge: cfg.badge,
        hashtags: cfg.hashtags.slice(),
        closing: closing
      },
      sections: {
        script: script,
        prompts: prompts,
        voice: voice,
        cover: cover,
        caption: caption,
        closing: closingBlock,
        pinned: pinned
      }
    };
  }

  function calculateCredits(scenesCount, creditPerScene, balanceInput) {
    const scenes = Math.max(0, parseInt(scenesCount, 10) || 0);
    const perScene = Math.max(0, parseInt(creditPerScene, 10) || 0);
    const total = scenes * perScene;

    const hasBalance = balanceInput !== "" && balanceInput !== null && balanceInput !== undefined && !Number.isNaN(Number(balanceInput));
    if (!hasBalance) {
      return {
        scenes: scenes,
        perScene: perScene,
        total: total,
        hasBalance: false,
        balance: null,
        remaining: null,
        isSufficient: null
      };
    }

    const balance = Number(balanceInput);
    const remaining = balance - total;
    return {
      scenes: scenes,
      perScene: perScene,
      total: total,
      hasBalance: true,
      balance: balance,
      remaining: remaining,
      isSufficient: remaining >= 0
    };
  }

  function buildFullMarkdown(state) {
    const meta = state.meta || {};
    const sections = state.sections || {};
    const dup = state.duplicateResult || { status: "idle" };
    const credits = state.credits || calculateCredits(6, 30, "");
    const checkedIds = new Set(state.checkedRuleIds || []);

    const dupText =
      dup.status === "duplicate" && dup.match
        ? `⚠️ منشور/منفذ من قبل — لا تكرر (المطابق: ${dup.match.item.title})`
        : dup.status === "new"
          ? "✅ جديد — أكمل"
          : "غير مفحوص";

    const rulesLines = RULES_CHECKLIST.map(function (rule) {
      const mark = checkedIds.has(rule.id) ? "x" : " ";
      return `- [${mark}] ${rule.label}`;
    }).join("\n");

    const creditSummary = credits.hasBalance
      ? `عدد المشاهد: ${credits.scenes} × ${credits.perScene} = ${credits.total} كريدت | الرصيد الحالي: ${credits.balance} | المتبقي: ${credits.remaining}`
      : `عدد المشاهد: ${credits.scenes} × ${credits.perScene} = ${credits.total} كريدت`;

    return [
      `# استوديو الحلقة — الحلقة #${meta.episodeNumber || 1}: ${meta.topic || ""}`,
      "",
      `- **المحور:** ${meta.axis || ""}`,
      `- **القناة الموصى بها:** ${meta.channel || ""}`,
      `- **المنصة المستهدفة:** ${meta.platform || ""}`,
      `- **حالة فحص التكرار:** ${dupText}`,
      `- **حاسبة الكريدت:** ${creditSummary}`,
      meta.notes ? `- **ملاحظات:** ${meta.notes}` : "- **ملاحظات:** لا توجد",
      "",
      "---",
      "",
      "## 1) سكربت فصيح 60 ثانية",
      sections.script || "",
      "",
      "---",
      "",
      "## 2) برومبتات 6 مشاهد Flow عمودية (9:16) — بلا نص داخل المشهد",
      sections.prompts || "",
      "",
      "---",
      "",
      "## 3) نص صوت Google AI Studio",
      sections.voice || "",
      "",
      "---",
      "",
      "## 4) عنوان كفر ضخم (2–4 كلمات) + شارة السلسلة",
      sections.cover || "",
      "",
      "---",
      "",
      "## 5) نص النشر (4 هاشتاغات فقط + إفصاح AI)",
      sections.caption || "",
      "",
      "---",
      "",
      "## 6) عبارة النهاية الدوّارة",
      sections.closing || "",
      "",
      "---",
      "",
      "## 7) تعليق سؤال للتثبيت",
      sections.pinned || "",
      "",
      "---",
      "",
      "## قائمة فحص قواعد الحلقة (11 قاعدة)",
      rulesLines,
      ""
    ].join("\n");
  }

  /* ========================================================================
     5) ربط الواجهة (يعمل فقط داخل المتصفح، ويسمح باستيراد الدوال في Node للاختبار)
     ======================================================================== */
  function initBrowserApp() {
    if (typeof document === "undefined") return;

    const form = document.getElementById("episode-form");
    if (!form) return;

    const axisRadios = Array.from(document.querySelectorAll('input[name="axis"]'));
    const channelRoutingNote = document.getElementById("channel-routing-note");
    const topicInput = document.getElementById("topic-input");
    const checkDupBtn = document.getElementById("check-dup-btn");
    const duplicateStatusEl = document.getElementById("duplicate-status");
    const duplicateOverrideBox = document.getElementById("duplicate-override-box");
    const forceGenerateBtn = document.getElementById("force-generate-btn");
    const episodeNumberInput = document.getElementById("episode-number");
    const closingPreviewHint = document.getElementById("closing-preview-hint");
    const platformSelect = document.getElementById("platform-select");
    const notesInput = document.getElementById("notes-input");
    const resetBtn = document.getElementById("reset-btn");

    const registryCountEl = document.getElementById("registry-count");
    const registryListEl = document.getElementById("registry-list");

    const scenesCountInput = document.getElementById("scenes-count");
    const creditPerSceneInput = document.getElementById("credit-per-scene");
    const creditBalanceInput = document.getElementById("credit-balance");
    const creditTotalEl = document.getElementById("credit-total");
    const creditRemainingEl = document.getElementById("credit-remaining");
    const creditRemainingNoteEl = document.getElementById("credit-remaining-note");
    const creditRemainingCard = document.getElementById("credit-remaining-card");

    const rulesChecklistEl = document.getElementById("rules-checklist");
    const rulesProgressEl = document.getElementById("rules-progress");
    const uncheckRulesBtn = document.getElementById("uncheck-rules-btn");

    const packEmptyState = document.getElementById("pack-empty-state");
    const packOutputs = document.getElementById("pack-outputs");
    const packMetaSummary = document.getElementById("pack-meta-summary");
    const closingCycleLabel = document.getElementById("closing-cycle-label");
    const copyAllBtn = document.getElementById("copy-all-btn");
    const downloadMdBtn = document.getElementById("download-md-btn");
    const toastEl = document.getElementById("toast");

    const outputEls = {
      script: document.getElementById("out-script"),
      prompts: document.getElementById("out-prompts"),
      voice: document.getElementById("out-voice"),
      cover: document.getElementById("out-cover"),
      caption: document.getElementById("out-caption"),
      closing: document.getElementById("out-closing"),
      pinned: document.getElementById("out-pinned")
    };

    let lastDuplicateResult = { status: "idle", isDuplicate: false, match: null };
    let lastGeneratedMeta = null;
    let toastTimer = null;

    function getSelectedAxis() {
      const checked = axisRadios.find(function (r) { return r.checked; });
      return checked ? checked.value : "الأمثال السويدية";
    }

    function showToast(message) {
      if (!toastEl) return;
      toastEl.textContent = message;
      toastEl.hidden = false;
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        toastEl.hidden = true;
      }, 2600);
    }

    async function copyToClipboard(text) {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        try {
          await navigator.clipboard.writeText(text);
          return true;
        } catch (_err) {
          // الانتقال إلى الطريقة الاحتياطية (خاصة عند الفتح عبر file://)
        }
      }
      try {
        const helper = document.createElement("textarea");
        helper.value = text;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.top = "-9999px";
        document.body.appendChild(helper);
        helper.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(helper);
        return ok;
      } catch (_err) {
        return false;
      }
    }

    function updateChannelNote() {
      const axis = getSelectedAxis();
      const cfg = AXIS_CONFIG[axis];
      if (!channelRoutingNote || !cfg) return;
      channelRoutingNote.classList.toggle("is-family", Boolean(cfg.isFamily));
      channelRoutingNote.innerHTML = cfg.isFamily
        ? "توجيه القناة: محور جسر الأسرة يُنشر حصريًا على قناة <strong>Familjebron</strong> (لمواضيع الأسرة فقط)."
        : "توجيه القناة: هذا المحور يُنشر على قناة <strong>Arabsweden والمجموعات</strong>.";
    }

    function updateClosingPreview() {
      const rot = getRotatingClosingLine(episodeNumberInput.value);
      if (closingPreviewHint) {
        closingPreviewHint.innerHTML =
          `عبارة النهاية الدوّارة للحلقة #${rot.episodeNumber} (${rot.positionInCycle}/${rot.totalInCycle}): <strong>${rot.text}</strong>`;
      }
    }

    function renderRegistryPreview() {
      if (!registryListEl || !registryCountEl) return;
      registryCountEl.textContent = String(DONE_EPISODES_REGISTRY.length);

      const grouped = {};
      for (const item of DONE_EPISODES_REGISTRY) {
        if (!grouped[item.axis]) grouped[item.axis] = [];
        grouped[item.axis].push(item);
      }

      registryListEl.innerHTML = "";
      for (const axisName of Object.keys(grouped)) {
        const groupEl = document.createElement("div");
        groupEl.className = "registry-group";

        const titleEl = document.createElement("h3");
        titleEl.textContent = `${axisName} (${grouped[axisName].length})`;
        groupEl.appendChild(titleEl);

        const tagsWrap = document.createElement("div");
        tagsWrap.className = "registry-tags";

        for (const entry of grouped[axisName]) {
          const tag = document.createElement("span");
          tag.className = "registry-tag";
          const swAlias = entry.aliases && entry.aliases[0] && /[a-zA-Z]/.test(entry.aliases[0])
            ? ` · ${entry.aliases[0]}`
            : "";
          tag.textContent = entry.title + swAlias;
          tagsWrap.appendChild(tag);
        }

        groupEl.appendChild(tagsWrap);
        registryListEl.appendChild(groupEl);
      }
    }

    function renderRulesChecklist() {
      if (!rulesChecklistEl) return;
      rulesChecklistEl.innerHTML = "";

      for (const rule of RULES_CHECKLIST) {
        const label = document.createElement("label");
        label.className = "rule-item";
        label.htmlFor = "rule-" + rule.id;

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.id = "rule-" + rule.id;
        checkbox.dataset.ruleId = rule.id;

        const span = document.createElement("span");
        span.className = "rule-text";
        span.textContent = rule.label;

        checkbox.addEventListener("change", function () {
          label.classList.toggle("is-checked", checkbox.checked);
          updateRulesProgress();
        });

        label.appendChild(checkbox);
        label.appendChild(span);
        rulesChecklistEl.appendChild(label);
      }

      updateRulesProgress();
    }

    function getCheckedRuleIds() {
      return Array.from(rulesChecklistEl.querySelectorAll('input[type="checkbox"]:checked'))
        .map(function (cb) { return cb.dataset.ruleId; });
    }

    function updateRulesProgress() {
      const checkedCount = getCheckedRuleIds().length;
      const total = RULES_CHECKLIST.length;
      if (rulesProgressEl) {
        rulesProgressEl.textContent = `${checkedCount} / ${total}`;
        rulesProgressEl.classList.toggle("is-complete", checkedCount === total);
      }
    }

    function renderDuplicateStatus(result) {
      lastDuplicateResult = result;
      duplicateStatusEl.classList.remove("dup-idle", "dup-warning", "dup-clear");

      if (result.status === "duplicate" && result.match) {
        duplicateStatusEl.classList.add("dup-warning");
        const matchedItem = result.match.item;
        const primaryAlias = matchedItem.aliases && matchedItem.aliases.length > 0
          ? matchedItem.aliases.find(function (a) { return /[a-zA-Z]/.test(a); }) || matchedItem.aliases[0]
          : "";
        const aliasLabel = primaryAlias && primaryAlias !== matchedItem.title
          ? ` (${primaryAlias})`
          : "";

        duplicateStatusEl.innerHTML = "";
        const wrap = document.createElement("div");
        wrap.className = "dup-status-main";

        const icon = document.createElement("span");
        icon.className = "dup-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = "!";

        const textWrap = document.createElement("div");
        const titleP = document.createElement("p");
        titleP.className = "dup-title";
        titleP.textContent = "منشور/منفذ من قبل — لا تكرر";

        const detailP = document.createElement("p");
        detailP.className = "dup-detail";
        detailP.textContent = `العنصر المطابق في السجل: «${matchedItem.title}»${aliasLabel} — محور: ${matchedItem.axis} (${result.match.reason}).`;

        textWrap.appendChild(titleP);
        textWrap.appendChild(detailP);
        wrap.appendChild(icon);
        wrap.appendChild(textWrap);
        duplicateStatusEl.appendChild(wrap);
      } else if (result.status === "new") {
        duplicateStatusEl.classList.add("dup-clear");
        duplicateOverrideBox.hidden = true;

        duplicateStatusEl.innerHTML = "";
        const wrap = document.createElement("div");
        wrap.className = "dup-status-main";

        const icon = document.createElement("span");
        icon.className = "dup-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = "✓";

        const textWrap = document.createElement("div");
        const titleP = document.createElement("p");
        titleP.className = "dup-title";
        titleP.textContent = "جديد — أكمل";

        const detailP = document.createElement("p");
        detailP.className = "dup-detail";
        detailP.textContent = "لم يُعثر على تكرار في السجل المدمج. يمكنك توليد حزمة الحلقة بأمان.";

        textWrap.appendChild(titleP);
        textWrap.appendChild(detailP);
        wrap.appendChild(icon);
        wrap.appendChild(textWrap);
        duplicateStatusEl.appendChild(wrap);
      } else {
        duplicateStatusEl.classList.add("dup-idle");
        duplicateOverrideBox.hidden = true;

        duplicateStatusEl.innerHTML = "";
        const wrap = document.createElement("div");
        wrap.className = "dup-status-main";

        const icon = document.createElement("span");
        icon.className = "dup-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = "ℹ";

        const textWrap = document.createElement("div");
        const titleP = document.createElement("p");
        titleP.className = "dup-title";
        titleP.textContent = "اكتب عنوان الحلقة لفحص التكرار أولًا";

        const detailP = document.createElement("p");
        detailP.className = "dup-detail";
        detailP.textContent = "سيتم التحقق تلقائيًا من السجل المدمج للأمثال والمدن والتاريخ وجسر الأسرة.";

        textWrap.appendChild(titleP);
        textWrap.appendChild(detailP);
        wrap.appendChild(icon);
        wrap.appendChild(textWrap);
        duplicateStatusEl.appendChild(wrap);
      }
    }

    function runDuplicateCheck() {
      const result = checkDuplicate(topicInput.value, DONE_EPISODES_REGISTRY);
      renderDuplicateStatus(result);
      return result;
    }

    function updateCreditsUI() {
      const calc = calculateCredits(
        scenesCountInput.value,
        creditPerSceneInput.value,
        creditBalanceInput.value
      );
      creditTotalEl.textContent = String(calc.total);
      creditRemainingCard.classList.remove("calc-stat-neutral", "calc-stat-ok", "calc-stat-low");

      if (!calc.hasBalance) {
        creditRemainingCard.classList.add("calc-stat-neutral");
        creditRemainingEl.textContent = "—";
        creditRemainingNoteEl.textContent = "أدخل رصيدك أعلاه";
      } else if (calc.isSufficient) {
        creditRemainingCard.classList.add("calc-stat-ok");
        creditRemainingEl.textContent = String(calc.remaining);
        const episodesPossible = calc.total > 0 ? Math.floor(calc.balance / calc.total) : 0;
        creditRemainingNoteEl.textContent =
          episodesPossible > 0
            ? `كافٍ (يكفي لـ ${episodesPossible} حلقة بهذا المعدل)`
            : "الرصيد كافٍ";
      } else {
        creditRemainingCard.classList.add("calc-stat-low");
        creditRemainingEl.textContent = String(calc.remaining);
        creditRemainingNoteEl.textContent = `الرصيد لا يكفي! ينقصك ${Math.abs(calc.remaining)} كريدت`;
      }
      return calc;
    }

    function renderGeneratedPack(allowDuplicateOverride) {
      const topicVal = topicInput.value.trim();
      if (!topicVal) {
        topicInput.focus();
        showToast("أدخل عنوان أو موضوع الحلقة أولًا");
        return;
      }

      const dupResult = runDuplicateCheck();
      if (dupResult.isDuplicate && !allowDuplicateOverride) {
        duplicateOverrideBox.hidden = false;
        duplicateStatusEl.scrollIntoView({ behavior: "smooth", block: "center" });
        showToast("تحذير: الموضوع منشور/منفذ من قبل — لا تكرر");
        return;
      }

      duplicateOverrideBox.hidden = true;

      const pack = generateEpisodePack({
        axis: getSelectedAxis(),
        topic: topicVal,
        episodeNumber: episodeNumberInput.value,
        platform: platformSelect.value,
        notes: notesInput.value
      });

      lastGeneratedMeta = pack.meta;

      outputEls.script.value = pack.sections.script;
      outputEls.prompts.value = pack.sections.prompts;
      outputEls.voice.value = pack.sections.voice;
      outputEls.cover.value = pack.sections.cover;
      outputEls.caption.value = pack.sections.caption;
      outputEls.closing.value = pack.sections.closing;
      outputEls.pinned.value = pack.sections.pinned;

      if (closingCycleLabel) {
        closingCycleLabel.textContent =
          `العبارة ${pack.meta.closing.positionInCycle} من ${pack.meta.closing.totalInCycle} حسب رقم الحلقة #${pack.meta.episodeNumber}.`;
      }

      if (packMetaSummary) {
        packMetaSummary.textContent =
          `الحلقة #${pack.meta.episodeNumber} · ${pack.meta.axis} · «${pack.meta.topic}» (${pack.meta.channel})`;
      }

      // تعليم بند فحص التكرار تلقائيًا إذا كان الموضوع جديدًا
      if (!dupResult.isDuplicate) {
        const dupCheckbox = document.getElementById("rule-dup");
        if (dupCheckbox && !dupCheckbox.checked) {
          dupCheckbox.checked = true;
          dupCheckbox.closest(".rule-item").classList.add("is-checked");
          updateRulesProgress();
        }
      }

      packEmptyState.hidden = true;
      packOutputs.hidden = false;
      copyAllBtn.disabled = false;
      downloadMdBtn.disabled = false;

      showToast("تم توليد حزمة الحلقة الكاملة بنجاح");
      document.getElementById("pack-section").scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function collectCurrentMarkdown() {
      const meta = lastGeneratedMeta || {
        axis: getSelectedAxis(),
        channel: AXIS_CONFIG[getSelectedAxis()].channel,
        topic: topicInput.value.trim() || "حلقة-جديدة",
        episodeNumber: Math.max(1, parseInt(episodeNumberInput.value, 10) || 1),
        platform: platformSelect.value,
        notes: notesInput.value.trim()
      };

      return buildFullMarkdown({
        meta: meta,
        duplicateResult: lastDuplicateResult,
        credits: updateCreditsUI(),
        checkedRuleIds: getCheckedRuleIds(),
        sections: {
          script: outputEls.script.value,
          prompts: outputEls.prompts.value,
          voice: outputEls.voice.value,
          cover: outputEls.cover.value,
          caption: outputEls.caption.value,
          closing: outputEls.closing.value,
          pinned: outputEls.pinned.value
        }
      });
    }

    // ربط الأحداث
    axisRadios.forEach(function (radio) {
      radio.addEventListener("change", updateChannelNote);
    });

    topicInput.addEventListener("input", runDuplicateCheck);

    checkDupBtn.addEventListener("click", function () {
      const res = runDuplicateCheck();
      if (res.status === "idle") {
        topicInput.focus();
        showToast("اكتب عنوان الحلقة أولًا لفحص التكرار");
      } else if (res.isDuplicate) {
        showToast("منشور/منفذ من قبل — لا تكرر");
      } else {
        showToast("جديد — أكمل");
      }
    });

    episodeNumberInput.addEventListener("input", updateClosingPreview);

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      renderGeneratedPack(false);
    });

    forceGenerateBtn.addEventListener("click", function () {
      renderGeneratedPack(true);
    });

    resetBtn.addEventListener("click", function () {
      topicInput.value = "";
      notesInput.value = "";
      duplicateOverrideBox.hidden = true;
      lastGeneratedMeta = null;
      renderDuplicateStatus({ status: "idle", isDuplicate: false, match: null });
      packEmptyState.hidden = false;
      packOutputs.hidden = true;
      copyAllBtn.disabled = true;
      downloadMdBtn.disabled = true;
      packMetaSummary.textContent = "اضغط «توليد حزمة الحلقة الكاملة» لإنشاء كل الأقسام القابلة للتعديل والنسخ.";
      topicInput.focus();
      showToast("تمت التهيئة لحلقة جديدة");
    });

    scenesCountInput.addEventListener("input", updateCreditsUI);
    creditPerSceneInput.addEventListener("input", updateCreditsUI);
    creditBalanceInput.addEventListener("input", updateCreditsUI);

    uncheckRulesBtn.addEventListener("click", function () {
      rulesChecklistEl.querySelectorAll('input[type="checkbox"]').forEach(function (cb) {
        cb.checked = false;
        cb.closest(".rule-item").classList.remove("is-checked");
      });
      updateRulesProgress();
      showToast("تمت إعادة ضبط قائمة القواعد");
    });

    // أزرار النسخ لكل قسم
    document.querySelectorAll(".btn-copy").forEach(function (btn) {
      btn.addEventListener("click", async function () {
        const targetId = btn.dataset.copyTarget;
        const targetEl = document.getElementById(targetId);
        if (!targetEl) return;

        const ok = await copyToClipboard(targetEl.value);
        if (ok) {
          const original = btn.textContent;
          btn.textContent = "تم النسخ ✓";
          btn.classList.add("copied");
          showToast("تم نسخ القسم إلى الحافظة");
          setTimeout(function () {
            btn.textContent = original;
            btn.classList.remove("copied");
          }, 1800);
        } else {
          showToast("تعذّر النسخ التلقائي — حدّد النص وانسخه يدويًا");
        }
      });
    });

    // نسخ الكل
    copyAllBtn.addEventListener("click", async function () {
      const md = collectCurrentMarkdown();
      const ok = await copyToClipboard(md);
      if (ok) {
        showToast("تم نسخ الحزمة الكاملة بصيغة Markdown ✓");
      } else {
        showToast("تعذّر النسخ التلقائي — جرّب تنزيل ملف Markdown");
      }
    });

    // تنزيل ملف Markdown باسم الحلقة
    downloadMdBtn.addEventListener("click", function () {
      const md = collectCurrentMarkdown();
      const epNum = lastGeneratedMeta ? lastGeneratedMeta.episodeNumber : episodeNumberInput.value;
      const topicForName = lastGeneratedMeta ? lastGeneratedMeta.topic : topicInput.value;
      const filename = sanitizeFilename(topicForName, epNum);

      const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 1000);

      showToast("تم تنزيل الملف: " + filename);
    });

    // تهيئة أولية
    updateChannelNote();
    updateClosingPreview();
    renderRegistryPreview();
    renderRulesChecklist();
    updateCreditsUI();
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", initBrowserApp);
    } else {
      initBrowserApp();
    }
  }

  // تصدير الدوال النقية للاختبار الآلي في Node دون التأثير على عمل المتصفح
  const api = {
    DONE_EPISODES_REGISTRY: DONE_EPISODES_REGISTRY,
    AXIS_CONFIG: AXIS_CONFIG,
    ROTATING_CLOSING_LINES: ROTATING_CLOSING_LINES,
    RULES_CHECKLIST: RULES_CHECKLIST,
    normalizeText: normalizeText,
    checkDuplicate: checkDuplicate,
    getRotatingClosingLine: getRotatingClosingLine,
    buildCoverTitle: buildCoverTitle,
    sanitizeFilename: sanitizeFilename,
    generateEpisodePack: generateEpisodePack,
    calculateCredits: calculateCredits,
    buildFullMarkdown: buildFullMarkdown
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    globalScope.EpisodeStudio = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
