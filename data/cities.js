/**
 * 02 Familjebron — المدن السويدية | Svenska städer
 * Verified bilingual dataset (Arabic Fusha + Swedish) for 10 Swedish cities.
 *
 * Editorial policy:
 * - Verified facts are separated from family/editorial suggestions.
 * - Population counts, timetables, and changing ticket prices are intentionally omitted.
 * - Every city has at least 2 directly checked official sources (verified 2026-12-26).
 * - Content was drafted with AI assistance and requires human review before public release.
 */

export const ACCESS_DATE = "2026-12-26";

export const REGIONS = [
  {
    id: "all",
    nameAr: "كل المناطق",
    nameSv: "Alla landsdelar",
    shortAr: "الكل (10)",
    shortSv: "Alla (10)",
    descAr:
      "تُقسَّم السويد تقليديًا إلى ثلاث مناطق جغرافية وتاريخية كبرى من الشمال إلى الجنوب: نورلاند (الشمال)، وسفيالاند (الوسط)، ويوتالاند (الجنوب).",
    descSv:
      "Sverige delas traditionellt in i tre stora landsdelar från norr till söder: Norrland (norr), Svealand (mellersta) och Götaland (söder)."
  },
  {
    id: "norrland",
    nameAr: "الشمال — Norrland",
    nameSv: "Norrland (norr)",
    shortAr: "الشمال (Norrland)",
    shortSv: "Norrland",
    descAr:
      "نورلاند هي المنطقة الشمالية الأوسع مساحةً في السويد؛ تمتاز بالغابات والأنهار والجبال وتباين الفصول بين شتاء ثلجي طويل وصيف مضيء، وتضم مدنًا جامعية وقطبية مثل أوميو وكيرونا.",
    descSv:
      "Norrland är Sveriges största landsdel till ytan, präglad av skogar, älvar, fjäll och tydliga årstider – från snörika vintrar till ljusa somrar, med städer som Umeå och Kiruna."
  },
  {
    id: "svealand",
    nameAr: "الوسط — Svealand",
    nameSv: "Svealand (mellersta)",
    shortAr: "الوسط (Svealand)",
    shortSv: "Svealand",
    descAr:
      "سفيالاند هي قلب السويد التاريخي والإداري حول بحيرة مالارين والسهول الوسطى؛ تجمع العاصمة ستوكهولم ومدينة أوبسالا الجامعية العريقة ومدينة أوريبرو بقلعتها النهرية.",
    descSv:
      "Svealand är Sveriges mellersta landsdel kring Mälaren och slättbygderna, där huvudstaden Stockholm, universitetsstaden Uppsala och slottsstaden Örebro ligger."
  },
  {
    id: "gotaland",
    nameAr: "الجنوب — Götaland",
    nameSv: "Götaland (söder)",
    shortAr: "الجنوب (Götaland)",
    shortSv: "Götaland",
    descAr:
      "يوتالاند هي المنطقة الجنوبية الأكثر تنوعًا ساحليًا وجزريًا، وتضم الساحل الغربي وميناء غوتنبرغ، وجنوب سكونه في مالمو ولوند، وبحيرة فيتيرن في يونشوبينغ، وجزيرة غوتلاند في فيسبي.",
    descSv:
      "Götaland är Sveriges södra landsdel med varierade kuster, öar och jordbrukslandskap – från Göteborg på västkusten till Malmö, Lund, Jönköping vid Vättern och Visby på Gotland."
  }
];

export const TOURISM_LINKS = [
  {
    id: "stockholm-private-tour",
    labelAr: "جولة ستوكهولم الخاصة",
    labelSv: "Privat rundtur i Stockholm",
    descAr: "حجز جولة عربية خاصة في ستوكهولم مباشرة عبر Calendly مع خبرة محلية.",
    descSv: "Boka en privat arabiskspråkig rundtur i Stockholm direkt via Calendly.",
    url: "https://calendly.com/raedshihab/stockholm-tour?month=2026-12",
    badgeAr: "رابط خارجي · Calendly",
    badgeSv: "Extern länk · Calendly"
  },
  {
    id: "getyourguide-stockholm",
    labelAr: "GetYourGuide Stockholm",
    labelSv: "GetYourGuide Stockholm",
    descAr: "أنشطة وجولات بحرية ومتاحف مختارة في ستوكهولم عبر رابط GetYourGuide الرسمي للمشروع.",
    descSv: "Utvalda båtturer, museer och aktiviteter i Stockholm via projektets GetYourGuide-länk.",
    url: "https://www.getyourguide.com/s/?partner_id=P1UQ3WU&q=Stockholm&et=165393",
    badgeAr: "رابط خارجي · GetYourGuide",
    badgeSv: "Extern länk · GetYourGuide"
  },
  {
    id: "arabic-sweden-travel-guide",
    labelAr: "دليل السفر إلى السويد بالعربية",
    labelSv: "Reseguide till Sverige på arabiska",
    descAr: "دليل السفر إلى السويد باللغة العربية على موقع رائد شهاب.",
    descSv: "Reseguide till Sverige på arabiska på raedshihab.com.",
    url: "https://www.raedshihab.com/السويد/",
    badgeAr: "رابط خارجي · دليل عربي",
    badgeSv: "Extern länk · Arabisk guide"
  },
  {
    id: "all-linktree",
    labelAr: "كل روابط Linktree",
    labelSv: "Alla Linktree-länkar",
    descAr: "الوصول إلى جميع مشاريع جسر الأسرة وأدلة السويد وجولات ستوكهولم في مكان واحد.",
    descSv: "Samlingssida för Familjebron, Sverigeguider och rundturer i Stockholm.",
    url: "https://linktr.ee/raedshihab",
    badgeAr: "رابط خارجي · Linktree",
    badgeSv: "Extern länk · Linktree"
  }
];

export const CITIES = [
  {
    id: "stockholm",
    nameSv: "Stockholm",
    nameAr: "ستوكهولم",
    kommunSv: "Stockholms stad",
    kommunAr: "بلدية ستوكهولم",
    lanSv: "Stockholms län",
    lanAr: "محافظة ستوكهولم",
    region: "svealand",
    mapCoords: { x: 180, y: 318 },
    taglineAr: "عاصمة الجزر والمتاحف بين البحيرة وبحر البلطيق",
    taglineSv: "Öarnas och museernas huvudstad mellan Mälaren och Östersjön",
    character: {
      verifiedAr:
        "عاصمة السويد، تقوم على أربع عشرة جزيرة تتوسط التقاء المياه العذبة والمالحة، وتعود أقدم إشارة موثقة لاسمها إلى عام 1252 في جزيرة «ستادسهولمن» (المدينة القديمة حاليًا). تشتهر بدار البلدية (Stadshuset) المفتتح عام 1923 وبمتاحفها الكبرى مثل متحف فاسا في جزيرة يورغوردن.",
      verifiedSv:
        "Sveriges huvudstad, byggd på fjorton öar där Mälaren möter Östersjön. De äldsta skriftliga beläggen för namnet är från 1252 kring Stadsholmen (Gamla stan). Känd för Stadshuset från 1923 och stora museer som Vasamuseet på Djurgården."
    },
    familyOverview: {
      editorialAr:
        "مناسبة جدًا للعائلات بفضل سهولة الجمع في يوم واحد بين المشي الهادئ على الأرصفة المائية وزيارة المتاحف التفاعلية والحدائق المفتوحة. تمنح الجسور والعبارات الأطفال شعورًا دائمًا بالاكتشاف دون الحاجة إلى مسافات طويلة.",
      editorialSv:
        "Mycket familjevänlig eftersom det är lätt att kombinera vattennära promenader med interaktiva museer och stora parker under samma dag. Broar och färjor gör själva förflyttningen till en del av upplevelsen."
    },
    natureWater: {
      verifiedAr:
        "تحيط المياه بالمدينة من كل جانب وتبدأ جزر أرخبيل ستوكهولم على مسافة قريبة من المركز، بينما توفر جزيرة يورغوردن والحدائق العامة مساحات خضراء واسعة داخل العاصمة.",
      verifiedSv:
        "Vattnet är ständigt närvarande med närhet till Stockholms skärgård, och öar som Djurgården erbjuder stora grönområden och promenadstråk mitt i huvudstaden."
    },
    landmark: {
      verifiedAr:
        "متحف فاسا (Vasamuseet) في جزيرة يورغوردن يعرض سفينة حربية حقيقية من القرن السابع عشر غرقت عام 1628 وانتُشلت بعد 333 عامًا، مع مسارات وأدلة صوتية مخصصة للأطفال، إلى جانب جولة في أزقة المدينة القديمة (Gamla stan) ومشاهدة دار البلدية.",
      verifiedSv:
        "Vasamuseet på Djurgården visar 1600-talsskeppet Vasa som sjönk 1628 och bärgades efter 333 år, med familjespår och barnaudioguide – gärna kombinerat med en promenad i Gamla stan och vid Stadshuset."
    },
    transportNote: {
      editorialAr:
        "تعتمد المدينة على شبكة نقل عام مترابطة تشمل المترو والحافلات والترام وبعض العبّارات الداخلية؛ يُنصح بمراجعة تطبيق أو موقع الجهة المحلية للنقل (SL) قبيل الزيارة لمعرفة المسارات واللوائح المحدثة.",
      editorialSv:
        "Staden har ett sammanhängande kollektivtrafiknät med tunnelbana, buss, spårvagn och pendelbåt. Kontrollera alltid aktuell reseplanerare och biljettregler hos SL inför besöket."
    },
    seasonalTip: {
      editorialAr:
        "في الصيف والربيع تكون الرحلات المائية والجلوس في حدائق يورغوردن مثالية؛ أما في الشتاء فيُفضَّل التناوب بين جولات مشي قصيرة وزيارة المتاحف الدافئة مع ارتداء ملابس متعددة الطبقات وحذاء مقاوم للانزلاق.",
      editorialSv:
        "Sommar och vår passar utmärkt för båtturer och parker på Djurgården. Under vintern är det skönt att varva kortare promenader med inomhusmuseer och klä sig i lager med bra skor."
    },
    vocab: [
      { sv: "skärgård", ar: "أرخبيل (مجموعة جزر ساحلية)", noteAr: "تُستخدم كثيرًا لوصف جزر ستوكهولم البحرية" },
      { sv: "bro", ar: "جسر", noteAr: "تربط الجسور بين جزر المدينة وأحيائها" },
      { sv: "stadshus", ar: "دار البلدية", noteAr: "مبنى بلدية ستوكهولم الشهير ببرجه" },
      { sv: "skepp", ar: "سفينة", noteAr: "كلمة مفتاحية عند زيارة متحف فاسا" }
    ],
    familyQuestion: {
      ar: "لو كنا نعيش على إحدى جزر ستوكهولم، هل نختار التنقل يوميًا عبر الجسر أم بالعبّارة المائية، ولماذا؟",
      sv: "Om vi bodde på en av Stockholms öar, skulle ni helst resa till vardags över en bro eller med båt – och varför?"
    },
    sources: [
      {
        titleAr: "ستوكهولم تصبح مدينة — أرشيف بلدية ستوكهولم (Stockholmskällan)",
        titleSv: "Stockholm blir en stad — Stockholmskällan (Stockholms stad)",
        org: "Stockholms stad",
        type: "official_municipality",
        url: "https://stockholmskallan.stockholm.se/teman/stockholms-aldsta-historia/stockholm-blir-en-stad/",
        accessed: ACCESS_DATE
      },
      {
        titleAr: "دار بلدية ستوكهولم — أرشيف بلدية ستوكهولم (Stockholmskällan)",
        titleSv: "Stadshuset — Stockholmskällan (Stockholms stad)",
        org: "Stockholms stad",
        type: "official_municipality",
        url: "https://stockholmskallan.stockholm.se/teman/Stockholmsplatser/stadshuset/",
        accessed: ACCESS_DATE
      },
      {
        titleAr: "الموقع الرسمي لمتحف فاسا — معلومات الزيارة والعائلات",
        titleSv: "Sveriges mest besökta museum — Vasamuseet",
        org: "Statens museer för maritim, transport- och försvarshistoria",
        type: "official_institution",
        url: "https://www.vasamuseet.se/besok/infor-ditt-besok/sveriges-mest-besokta-museum",
        accessed: ACCESS_DATE
      },
      {
        titleAr: "الحياة في ستوكهولم — جامعة ستوكهولم",
        titleSv: "Living in Stockholm — Stockholms universitet",
        org: "Stockholms universitet",
        type: "official_university",
        url: "https://www.su.se/english/about-the-university/work-at-su/relocation/living-in-stockholm",
        accessed: ACCESS_DATE
      }
    ]
  },
  {
    id: "goteborg",
    nameSv: "Göteborg",
    nameAr: "غوتنبرغ",
    kommunSv: "Göteborgs Stad",
    kommunAr: "بلدية غوتنبرغ",
    lanSv: "Västra Götalands län",
    lanAr: "محافظة فيسترا يوتالاند",
    region: "gotaland",
    mapCoords: { x: 88, y: 368 },
    taglineAr: "بوابة السويد الغربية: ميناء تاريخي وأرخبيل هادئ بلا سيارات",
    taglineSv: "Sveriges port mot väster: hamnhistoria och bilfri skärgård",
    character: {
      verifiedAr:
        "تقع على الساحل الغربي عند مصب نهر يوتا إلف (Göta älv)، وحصلت على ميثاقها المدني عام 1621 في عهد الملك غوستاف الثاني أدولف لتكون بوابة السويد البحرية نحو الغرب. ارتبط تاريخها بالملاحة والتجارة الدولية وشركة الهند الشرقية السويدية (1731)، وتحوّلت مناطق أحواض السفن السابقة إلى أحياء حضرية ومراكز تقنية حديثة.",
      verifiedSv:
        "Belägen på västkusten vid Göta älvs mynning, med stadsprivilegier från 1621. Sjöfart, handelshistoria och tidigare varvsområden har format staden, som i dag rymmer moderna stadsdelar och teknikföretag."
    },
    familyOverview: {
      editorialAr:
        "تجمع غوتنبرغ بين ودّ المدن الساحلية وسهولة التنقل مع الأطفال. يمكن للعائلة أن تبدأ صباحها بين القنوات المائية والميناء ثم تنتقل في رحلة قصيرة إلى جزر الأرخبيل الهادئة حيث يسير الأطفال بأمان.",
      editorialSv:
        "Göteborg förenar kuststadens avslappnade stämning med enkla utflykter för barnfamiljer. Ni kan promenera längs kanaler och hamnkajer på förmiddagen och åka ut till lugna skärgårdsöar på eftermiddagen."
    },
    natureWater: {
      verifiedAr:
        "يمتد أرخبيل غوتنبرغ كسلسلة جزر قبالة الساحل؛ وتتميز جزر الأرخبيل الجنوبي بأنها خالية تمامًا من السيارات، بينما يضم الأرخبيل الشمالي عشر جزر مأهولة تجمع بين الشواطئ الصخرية ومحميات الطبيعة وموانئ الصيد.",
      verifiedSv:
        "Göteborgs skärgård breder ut sig som ett pärlband utanför kusten. Den södra skärgården är helt bilfri, medan den norra består av tio bebodda öar med klippor, badplatser, naturreservat och hamnar."
    },
    landmark: {
      verifiedAr:
        "رحلة بحرية عائلية إلى الأرخبيل الجنوبي الخالي من السيارات (مثل Styrsö أو Vrångö) أو زيارة جزيرة Hönö وميناء Hönö Klåva في الأرخبيل الشمالي، مع المشي على الواجهة البحرية للميناء الداخلي.",
      verifiedSv:
        "En båtutflykt till den bilfria södra skärgården (till exempel Styrsö eller Vrångö) eller till Hönö Klåva i norra skärgården, i kombination med en promenad längs stadens hamnstråk."
    },
    transportNote: {
      editorialAr:
        "تُعد عبّارات الأرخبيل الجنوبي جزءًا من شبكة النقل العام الإقليمية (Västtrafik) إلى جانب الترام والحافلات، وتنطلق من محطة Saltholmen ومن Stenpiren، بينما تخدم عبّارات طريق مجانية الأرخبيل الشمالي من Lilla Varholmen. راجع تطبيق Västtrafik للتفاصيل المحدثة.",
      editorialSv:
        "Färjorna till södra skärgården ingår i Västtrafiks kollektivtrafik tillsammans med spårvagn och buss (från Saltholmen och Stenpiren), medan avgiftsfria vägfärjor går till norra skärgården från Lilla Varholmen. Kontrollera aktuella linjer hos Västtrafik."
    },
    seasonalTip: {
      editorialAr:
        "طقس الساحل الغربي متقلب وقد يكون عاصفًا حتى في الأيام المشمسة؛ احمل دائمًا سترة واقية من الرياح والمطر لكل أفراد الأسرة، خصوصًا عند ركوب عبّارات الأرخبيل.",
      editorialSv:
        "Västkustvädret växlar snabbt och det blåser ofta friskt vid havet. Packa vind- och regntäta jackor till hela familjen, särskilt vid båtturer ut i skärgården."
    },
    vocab: [
      { sv: "hamn", ar: "ميناء", noteAr: "ركيزة أساسية في تاريخ غوتنبرغ البحري" },
      { sv: "spårvagn", ar: "ترام (قطار شوارع)", noteAr: "وسيلة نقل أيقونية في شوارع غوتنبرغ" },
      { sv: "färja", ar: "عبّارة بحرية", noteAr: "تنقل الركاب إلى جزر الأرخبيل" },
      { sv: "bilfri", ar: "خالٍ من السيارات", noteAr: "صفة جزر الأرخبيل الجنوبي الآمنة للمشي" }
    ],
    familyQuestion: {
      ar: "كيف يتغير شعورنا بالمكان عندما نزور جزيرة خالية تمامًا من السيارات مقارنةً بشوارع المدينة المزدحمة؟",
      sv: "Hur förändras känslan på en plats när en hel ö är helt bilfri jämfört med en livlig stadsgata?"
    },
    sources: [
      {
        titleAr: "تاريخ غوتنبرغ وشعارها — بلدية غوتنبرغ (Göteborgs Stad)",
        titleSv: "Göteborgs historia och stadsvapen — Göteborgs Stad",
        org: "Göteborgs Stad",
        type: "official_municipality",
        url: "https://goteborg.se/wps/portal?uri=gbglnk%3Agbg.page.f0547a49-c364-49e1-a0aa-bcfe234ec1e4",
        accessed: ACCESS_DATE
      },
      {
        titleAr: "أرخبيل غوتنبرغ — الدليل الرسمي لمدينة غوتنبرغ (Göteborg & Co)",
        titleSv: "Gothenburg's archipelago — goteborg.com (Göteborg & Co)",
        org: "Göteborg & Co (Göteborgs Stad)",
        type: "official_tourism",
        url: "https://www.goteborg.com/en/attractions/archipelago",
        accessed: ACCESS_DATE
      },
      {
        titleAr: "الوصول إلى أرخبيل غوتنبرغ — goteborg.com",
        titleSv: "Getting to the Gothenburg archipelago — goteborg.com",
        org: "Göteborg & Co (Göteborgs Stad)",
        type: "official_tourism",
        url: "https://www.goteborg.com/en/guides/getting-to-the-archipelago",
        accessed: ACCESS_DATE
      }
    ]
  },
  {
    id: "malmo",
    nameSv: "Malmö",
    nameAr: "مالمو",
    kommunSv: "Malmö stad",
    kommunAr: "بلدية مالمو",
    lanSv: "Skåne län",
    lanAr: "محافظة سكونه",
    region: "gotaland",
    mapCoords: { x: 100, y: 454 },
    taglineAr: "مدينة التنوع وجسر أوريسوند والحدائق المفتوحة على البحر",
    taglineSv: "Mångfaldens kuststad vid Öresundsbron och gröna parker",
    character: {
      verifiedAr:
        "تقع في أقصى جنوب السويد على مضيق أوريسوند المقابل للدنمارك. منذ افتتاح جسر أوريسوند عام 2000 — الذي يجمع طريقًا للسيارات وخطًا للسكك الحديدية ويعبر عبر جزيرة اصطناعية ونفق قرب كوبنهاغن — أصبحت مالمو نقطة وصل رئيسية بين السويد والدنمارك ومركزًا شابًا للابتكار والتصميم.",
      verifiedSv:
        "Belägen vid Öresund i södra Sverige. Sedan Öresundsbron öppnade år 2000 – med både motorväg och järnväg över bro, konstgjord ö och tunnel mot Danmark – är Malmö en viktig knutpunkt för resor, kultur och innovation."
    },
    familyOverview: {
      editorialAr:
        "مدينة منبسطة وصديقة للعائلات وعربات الأطفال والدراجات، تجمع بين الحدائق الشعبية المليئة بالملاعب والشاطئ الحضري القريب من المركز وتنوع المطابخ العالمية في ساحاتها.",
      editorialSv:
        "En plan och cykelvänlig stad som är lätt att upptäcka med barnvagn. Här ryms både stora lekparker, stadsnära strandliv och matkulturer från hela världen."
    },
    natureWater: {
      verifiedAr:
        "تطل على مضيق أوريسوند بشاطئ ريبرسبوري (Ribersborg) وأرصفته البحرية وحمامه المفتوح، كما تحتضن حدائق عريقة مثل كونغسباركن وسلوتسباركن التي تعود للقرن التاسع عشر وحديقة بيلدامسباركن.",
      verifiedSv:
        "Staden möter Öresund vid Ribersborgsstranden och Västra Hamnen, samtidigt som historiska parker som Kungsparken, Slottsparken och Pildammsparken ger gott om grönska."
    },
    landmark: {
      verifiedAr:
        "الواجهة البحرية الحديثة في «فيسترا هامنن» (Västra Hamnen) حيث يظهر برج Turning Torso الملتف بزاوية 90 درجة وإطلالة جسر أوريسوند، إلى جانب حديقة الشعب (Folkets Park) التي تتغير أنشطتها وفق الفصول.",
      verifiedSv:
        "Västra Hamnen med utsikt mot Öresundsbron och landmärket Turning Torso (190 meter och 90 graders vridning), samt Folkets Park med lekplatser och säsongsanpassade aktiviteter."
    },
    transportNote: {
      editorialAr:
        "يتميز وسط مالمو بصغر المسافات وسهولة المشي وركوب الدراجات، وتربطه حافلات وقطارات Skånetrafiken ببقية مدن سكونه وبالدنمارك عبر جسر أوريسوند. تحقّق من مسارات النقل عبر Skånetrafiken قبل الانطلاق.",
      editorialSv:
        "Centrala Malmö är kompakt och lätt att nå till fots eller med cykel, med bussar och regionaltåg via Skånetrafiken inom Skåne och vidare över Öresund. Se Skånetrafiken för aktuell reseinformation."
    },
    seasonalTip: {
      editorialAr:
        "يتمتع جنوب السويد بشتاء أدفأ نسبيًا لكنه قد يكون رطبًا وعاصفًا قرب الساحل، بينما يمتد موسم المشي على الشاطئ والتنزه في الحدائق من أواخر الربيع حتى مطلع الخريف.",
      editorialSv:
        "Södra Sverige har ofta mildare men blåsigare och fuktigare vintrar vid kusten, medan promenader längs stranden och i parkerna passar från sen vår till tidig höst."
    },
    vocab: [
      { sv: "sund", ar: "مضيق بحري", noteAr: "كما في Öresund بين السويد والدنمارك" },
      { sv: "strand", ar: "شاطئ", noteAr: "مثل شاطئ Ribersborgsstranden" },
      { sv: "cykelväg", ar: "مسار دراجات", noteAr: "تشتهر مالمو بشبكة مساراتها المنبسطة" },
      { sv: "gräns", ar: "حدود (بين دولتين)", noteAr: "تسهل الرحلات العابرة للحدود نحو كوبنهاغن" }
    ],
    familyQuestion: {
      ar: "لماذا تبني الدول جسورًا وأنفاقًا تربط بينها، وكيف يؤثر ذلك في حياة الأسر التي تسكن على ضفتي المضيق؟",
      sv: "Varför bygger länder broar och tunnlar mellan sig, och hur påverkar det familjer som bor på båda sidor av sundet?"
    },
    sources: [
      {
        titleAr: "مالمو مركزًا للابتكار وجسر أوريسوند — بلدية مالمو (Malmö stad)",
        titleSv: "Malmö – a Hub for Innovation — Malmö stad",
        org: "Malmö stad",
        type: "official_municipality",
        url: "https://malmo.se/Welcome-to-Malmo/Business-in-Malmo/Whats-up-in-Malmo/Malmo---a-Hub-for-Innovation.html",
        accessed: ACCESS_DATE
      },
      {
        titleAr: "أبرز المعالم السياحية في مالمو — Visit Malmö",
        titleSv: "Tourist attractions in Malmö – sights & landmarks — Visit Malmö",
        org: "Visit Malmö",
        type: "official_tourism",
        url: "https://www.visitmalmo.se/en/tourist-attractions-in-malmo/",
        accessed: ACCESS_DATE
      }
    ]
  },
  {
    id: "uppsala",
    nameSv: "Uppsala",
    nameAr: "أوبسالا",
    kommunSv: "Uppsala kommun",
    kommunAr: "بلدية أوبسالا",
    lanSv: "Uppsala län",
    lanAr: "محافظة أوبسالا",
    region: "svealand",
    mapCoords: { x: 174, y: 296 },
    taglineAr: "أقدم جامعة في شمال أوروبا بين التلال التاريخية ونهر فيريسأون",
    taglineSv: "Nordens äldsta universitet mellan historiska högar och Fyrisån",
    character: {
      verifiedAr:
        "من أعرق المدن التاريخية والعلمية في السويد؛ تحتضن جامعة أوبسالا التي تأسست عام 1477 (أقدم جامعة في دول الشمال) إلى جانب الجامعة السويدية للعلوم الزراعية (SLU)، وتعمل البلدية والجامعة في شراكة استراتيجية للبحث وتطوير المدينة. تضم كاتدرائية أوبسالا المكرّسة عام 1435 وترتبط بإرث العالمين كارل فون ليني وأندرس سيلسيوس.",
      verifiedSv:
        "En av Sveriges mest anrika kunskaps- och historiestäder. Här finns Uppsala universitet (grundat 1477, Nordens äldsta) och SLU, Uppsala domkyrka (invigd 1435) samt arvet efter Carl von Linné och Anders Celsius."
    },
    familyOverview: {
      editorialAr:
        "وجهة تعليمية ممتعة للعائلات بمسافات قريبة وهادئة؛ يمكن للأبناء رؤية قصص العلوم والنبات والتاريخ القديم في يوم واحد دون إرهاق، مع حدائق واسعة للراحة واللعب.",
      editorialSv:
        "Ett lättillgängligt utflyktsmål för nyfikna familjer där historia, botanik och vetenskap ligger på kort gångavstånd från varandra, omgivna av lugna parker."
    },
    natureWater: {
      verifiedAr:
        "يخترق نهر فيريسأون (Fyrisån) قلب المدينة وصولًا إلى بحيرة مالارين، وتوفر الحديقة النباتية (Botaniska trädgården) وحديقة المدينة (Stadsträdgården) مساحات خضراء وأزهارًا في وسط أوبسالا.",
      verifiedSv:
        "Fyrisån rinner rakt genom stadskärnan på väg mot Mälaren, och Botaniska trädgården samt Stadsträdgården skapar gröna oaser mitt i staden."
    },
    landmark: {
      verifiedAr:
        "غاملَا أوبسالا (Gamla Uppsala) على بُعد نحو خمسة كيلومترات شمال المركز حيث تلال الدفن الملكية من القرن السادس، إلى جانب كاتدرائية أوبسالا ومحيط الجامعة والحديقة النباتية.",
      verifiedSv:
        "Gamla Uppsala cirka fem kilometer norr om centrum med kungshögarna från 500-talet, samt Uppsala domkyrka, universitetskvarteren och Botaniska trädgården."
    },
    transportNote: {
      editorialAr:
        "تشتهر أوبسالا بثقافة الدراجات وسهولة المشي داخل المركز، كما ترتبط بقطارات إقليمية وحافلات محلية عبر هيئة النقل في محافظة أوبسالا (UL). يُرجى مراجعة UL للخطوط المحدثة.",
      editorialSv:
        "Uppsala är en utpräglad cykel- och promenadstad med lokala bussar och regionaltåg via UL. Kontrollera aktuella linjer och resevillkor hos UL inför resan."
    },
    seasonalTip: {
      editorialAr:
        "الربيع وأوائل الصيف هما أجمل وقت لتفتح الحديقة النباتية والتنزه بجانب نهر فيريسأون، بينما يمنح الخريف ألوانًا هادئة عند تلال غاملا أوبسالا مع ضرورة ملابس دافئة للرياح.",
      editorialSv:
        "Vår och försommar bjuder på blomning i Botaniska trädgården och liv längs Fyrisån. Under hösten ger Gamla Uppsala fina färger, men ta med varma kläder mot vinden på högarna."
    },
    vocab: [
      { sv: "universitet", ar: "جامعة", noteAr: "جامعة أوبسالا تأسست عام 1477" },
      { sv: "domkyrka", ar: "كاتدرائية", noteAr: "معلم معماري وتاريخي بارز في قلب المدينة" },
      { sv: "trädgård", ar: "حديقة / بستان", noteAr: "مثل الحديقة النباتية Botaniska trädgården" },
      { sv: "kunskap", ar: "معرفة / علم", noteAr: "تعكس هوية المدينة البحثية والطلابية" }
    ],
    familyQuestion: {
      ar: "لو أردنا ابتكار تجربة علمية بسيطة أو تسمية نبتة نراها في الحديقة مثل العالم ليني، فما الشيء الذي يثير فضولكم في الطبيعة؟",
      sv: "Om vi fick undersöka naturen som Carl von Linné, vilken växt eller vilket naturfenomen skulle ni vilja lära er mer om?"
    },
    sources: [
      {
        titleAr: "التعاون مع جامعة أوبسالا — بلدية أوبسالا (Uppsala kommun)",
        titleSv: "Samarbete med Uppsala universitet — Uppsala kommun",
        org: "Uppsala kommun",
        type: "official_municipality",
        url: "https://www.uppsala.se/kommun-och-politik/sa-arbetar-vi-med-olika-amnen/universitetssamverkan/uppsala-universitet/",
        accessed: ACCESS_DATE
      },
      {
        titleAr: "حقائق وتاريخ أوبسالا — الوجهة الرسمية (Destination Uppsala)",
        titleSv: "Facts and history of Uppsala — Destination Uppsala",
        org: "Destination Uppsala",
        type: "official_tourism",
        url: "https://destinationuppsala.se/en/good-to-know/facts-and-history-of-uppsala/",
        accessed: ACCESS_DATE
      }
    ]
  },
  {
    id: "lund",
    nameSv: "Lund",
    nameAr: "لوند",
    kommunSv: "Lunds kommun",
    kommunAr: "بلدية لوند",
    lanSv: "Skåne län",
    lanAr: "محافظة سكونه",
    region: "gotaland",
    mapCoords: { x: 109, y: 444 },
    taglineAr: "مدينة الألف عام والجامعة العريقة والأزقة المرصوفة بالحصى",
    taglineSv: "Tusenårig universitetsstad med kullersten och kulturhistoria",
    character: {
      verifiedAr:
        "من أقدم مدن الدول الإسكندنافية؛ تظهر في السجلات التاريخية منذ نحو عام 990، واكتمل بناء كاتدرائيتها الرومانسكية عام 1145. أصبحت مدينة سويدية بعد معاهدة روسكيلده عام 1658، وتأسست فيها جامعة لوند عام 1666 (وبدأ التدريس عام 1668)، ما جعلها مركزًا حيويًا للعلم والثقافة والابتكار في منطقة أوريسوند.",
      verifiedSv:
        "En av Skandinaviens äldsta städer, belagd omkring år 990 och känd för sin romanska domkyrka (färdigställd 1145). Lunds universitet grundades 1666 och präglar i dag stadens kultur-, forsknings- och studentliv."
    },
    familyOverview: {
      editorialAr:
        "مدينة صغيرة المسافات ومريحة جدًا للمشي مع الأطفال؛ تمنح الشوارع المرصوفة بالحصى والأفنية الخلفية والمتاحف القريبة إحساسًا بكتاب تاريخ حي يسهل استكشافه بهدوء.",
      editorialSv:
        "En lättvandrad och lugn stad för familjer där medeltida gränder, små torg, museer och gröna gårdar ligger tätt intill varandra."
    },
    natureWater: {
      verifiedAr:
        "تقع الحديقة النباتية الجامعية (Botaniska trädgården) في قلب لوند منذ ستينيات القرن التاسع عشر وتضم نباتات وبيوتًا زجاجية متنوعة، إلى جانب حديقة المدينة (Stadsparken) والطبيعة الريفية المفتوحة في سكونه.",
      verifiedSv:
        "Botaniska trädgården från 1860-talet ligger mitt i staden med rik växtlighet och växthus, tillsammans med Stadsparken och det öppna skånska landskapet runt omkring."
    },
    landmark: {
      verifiedAr:
        "متحف «كولتورين» (Kulturen) المفتوح في وسط لوند — أحد أقدم المتاحف المفتوحة في العالم بمبانٍ تاريخية موزعة على مربعين سكنيين — إلى جانب كاتدرائية لوند وميدان الجامعة ومتحف الرسوم التخطيطية (Skissernas museum).",
      verifiedSv:
        "Friluftsmuseet Kulturen mitt i centrala Lund – ett av världens första friluftsmuseer med historiska byggnader – samt Lunds domkyrka, Universitetsplatsen och Skissernas museum."
    },
    transportNote: {
      editorialAr:
        "تصل معظم معالم لوند سيرًا على الأقدام من محطة القطار، وتخدم المدينة حافلات محلية وقطارات إقليمية ضمن شبكة Skånetrafiken. يُنصح بمراجعة مسارات النقل عبر Skånetrafiken قبل السفر.",
      editorialSv:
        "De flesta sevärdheter nås till fots från tågstationen, och både stadsbussar och regionaltåg körs inom Skånetrafiken. Kontrollera aktuella förbindelser i Skånetrafikens reseplanerare."
    },
    seasonalTip: {
      editorialAr:
        "أواخر الربيع وبداية الخريف مناسبان جدًا للتجول في الحديقة النباتية و«كولتورين» عندما تنبض المدينة بحركة الطلاب؛ أما في الأيام الممطرة فيوفر بيت النباتات الزجاجي والمتاحف بدائل دافئة.",
      editorialSv:
        "Sen vår och tidig höst är utmärkta för Botaniska trädgården och Kulturen när studentstaden lever upp. Regniga dagar erbjuder växthusen och museerna fina alternativ inomhus."
    },
    vocab: [
      { sv: "kullersten", ar: "حصى رصف الشوارع", noteAr: "يميز شوارع مركز لوند العتيق" },
      { sv: "friluftsmuseum", ar: "متحف مفتوح في الهواء الطلق", noteAr: "مثل متحف Kulturen في قلب لوند" },
      { sv: "bibliotek", ar: "مكتبة", noteAr: "تشتهر لوند بمبنى مكتبتها الجامعية التاريخي" },
      { sv: "studentstad", ar: "مدينة طلابية", noteAr: "وصف مشترك بين لوند وأوبسالا وأوميو" }
    ],
    familyQuestion: {
      ar: "ما الفرق بين قراءة التاريخ في كتاب وبين الدخول إلى بيوت قديمة داخل متحف مفتوح مثل Kulturen؟",
      sv: "Vad är skillnaden mellan att läsa historia i en bok och att kliva in i äldre hus på ett friluftsmuseum som Kulturen?"
    },
    sources: [
      {
        titleAr: "عن لوند ومركز المدينة والجامعة — بلدية لوند (Lunds kommun)",
        titleSv: "About Lund and the City Hall — Lunds kommun",
        org: "Lunds kommun",
        type: "official_municipality",
        url: "https://lund.se/uppleva-och-gora/vad-hander-i-lunds-kommun/eu-days/about-lund-and-the-venue",
        accessed: ACCESS_DATE
      },
      {
        titleAr: "تاريخ لوند — Visit Lund (تابع لبلدية لوند)",
        titleSv: "History of Lund — Visit Lund AB (Lunds kommun)",
        org: "Visit Lund AB / Lunds kommun",
        type: "official_tourism",
        url: "https://visitlund.se/en/find-tourist-information/history-of-lund",
        accessed: ACCESS_DATE
      }
    ]
  },
  {
    id: "orebro",
    nameSv: "Örebro",
    nameAr: "أوريبرو",
    kommunSv: "Örebro kommun",
    kommunAr: "بلدية أوريبرو",
    lanSv: "Örebro län",
    lanAr: "محافظة أوريبرو",
    region: "svealand",
    mapCoords: { x: 141, y: 317 },
    taglineAr: "مدينة القلعة النهرية والتاريخ الحاضر في قلب السويد",
    taglineSv: "Slottet mitt i Svartån och levande kultur i hjärtat av Sverige",
    character: {
      verifiedAr:
        "تتوسط السويد وتتمحور هويتها البصرية حول قلعة أوريبرو (Örebro slott) التي تعود إلى القرن الرابع عشر وتحيط بها مياه نهر سفارتأون في قلب المدينة. شهدت القلعة محطات مفصلية في تاريخ السويد، منها برلمان عام 1810 الذي اختار جان بابتيست برنادوت وليًا للعهد، وتُعد مقرًا لمحافظ المقاطعة منذ عام 1766، كما تُفتح للزوار بالمعارض والجولات.",
      verifiedSv:
        "Centralt belägen i Sverige med Örebro slott från 1300-talet omgivet av Svartån mitt i stan. Slottet har spelat en viktig roll i svensk historia – bland annat vid riksdagen 1810 – är landshövdingens residens sedan 1766 och öppet för besökare."
    },
    familyOverview: {
      editorialAr:
        "مدينة مريحة ومتوازنة للزيارات العائلية؛ القلعة ليست مبنى صامتًا بل فضاء حيّ يضم أنشطة مخصصة للأطفال، وبالقرب منها يسهل المشي على ضفاف النهر نحو البيوت الخشبية القديمة.",
      editorialSv:
        "En överskådlig och välkomnande stad för familjer där slottet bjuder in med barnaktiviteter, och där åpromenaden leder vidare mot historiska trähusmiljöer."
    },
    natureWater: {
      verifiedAr:
        "يمر نهر سفارتأون (Svartån) بوسط المدينة محيطًا بالقلعة وممتدًا نحو الحدائق والمسارات المائية، كما تقع محمية كارلسلوند (Karlslund) الثقافية والطبيعية على مسافة قريبة من المركز.",
      verifiedSv:
        "Svartån rinner genom stadskärnan runt slottet med fina åpromenader, och kulturreservatet Karlslund ligger bara några kilometer från centrum."
    },
    landmark: {
      verifiedAr:
        "قلعة أوريبرو بفعالياتها العائلية مثل «برج الأطفال» والمعارض والجولات التاريخية، يليها المشي على طول النهر إلى حي «فادشوبينغ» (Wadköping) ببيوته الخشبية ومتاحفه التي تجسد عمارة المدينة القديمة.",
      verifiedSv:
        "Örebro slott med utställningar, guidade visningar och barnaktiviteter som Barnens torn, följt av en promenad längs Svartån till trähuskvarteren i Wadköping."
    },
    transportNote: {
      editorialAr:
        "تقع أوريبرو على تقاطع مهم للقطارات والطرق وسط السويد، ويمكن استكشاف مركزها بين القلعة وفادشوبينغ مشيًا أو عبر حافلات Länstrafiken Örebro. يُنصح بالتحقق من المسارات المحدثة محليًا.",
      editorialSv:
        "Örebro ligger centralt för tågresor i landet, och stadskärnan mellan slottet och Wadköping nås enkelt till fots eller med Länstrafiken Örebro. Kontrollera aktuella linjer inför resan."
    },
    seasonalTip: {
      editorialAr:
        "في الصيف تنشط الساحات والفعاليات الثقافية على ضفاف نهر سفارتأون، بينما تشتهر القلعة في عطلة الخريف والشتاء بأمسيات موسيقية وحكايات تاريخية دافئة داخل القاعات الحجرية.",
      editorialSv:
        "Sommaren bjuder på livliga åpromenader och utomhuskultur, medan höstlov och vinter ofta ger stämningsfulla aktiviteter och konserter inne på slottet."
    },
    vocab: [
      { sv: "slott", ar: "قلعة / قصر", noteAr: "معلم أوريبرو الأبرز في وسط النهر" },
      { sv: "å", ar: "نهر صغير / مجرى مائي", noteAr: "كما في نهر Svartån وسط أوريبرو" },
      { sv: "trähus", ar: "بيت خشبي", noteAr: "الطابع المعماري لحي Wadköping التاريخي" },
      { sv: "utställning", ar: "معرض", noteAr: "تستضيف القلعة معارض تاريخية وثقافية متجددة" }
    ],
    familyQuestion: {
      ar: "لو عشنا قبل مئات السنين داخل قلعة محاطة بالماء مثل قلعة أوريبرو، ما أصعب شيء في الحياة اليومية وما أجمل ما فيها؟",
      sv: "Om vår familj hade levt för flera hundra år sedan i ett slott omgivet av vatten, vad tror ni hade varit svårast – och vad hade varit roligast?"
    },
    sources: [
      {
        titleAr: "قلعة أوريبرو — بلدية أوريبرو (Örebro kommun)",
        titleSv: "Örebro slott — Örebro kommun",
        org: "Örebro kommun",
        type: "official_municipality",
        url: "https://www.orebro.se/kultur--fritid/kultur--sevardheter/orebro-slott.html",
        accessed: ACCESS_DATE
      },
      {
        titleAr: "قلعة أوريبرو في قلب المدينة — Visit Örebro (Örebrokompaniet)",
        titleSv: "Örebro Castle – right in the heart of the city — Visit Örebro",
        org: "Visit Örebro / Örebrokompaniet",
        type: "official_tourism",
        url: "https://www.visitorebro.se/en/article/orebro-castle/",
        accessed: ACCESS_DATE
      }
    ]
  },
  {
    id: "jonkoping",
    nameSv: "Jönköping",
    nameAr: "يونشوبينغ",
    kommunSv: "Jönköpings kommun",
    kommunAr: "بلدية يونشوبينغ",
    lanSv: "Jönköpings län",
    lanAr: "محافظة يونشوبينغ",
    region: "gotaland",
    mapCoords: { x: 127, y: 374 },
    taglineAr: "شاطئ رملي في قلب المدينة على الطرف الجنوبي لبحيرة فيتيرن",
    taglineSv: "Sandstrand mitt i staden vid södra spetsen av Vättern",
    character: {
      verifiedAr:
        "تقع على الشاطئ الجنوبي لبحيرة فيتيرن (Vättern) — ثاني أكبر بحيرة في السويد بطول 135 كيلومترًا ومتوسط عرض نحو 15 كيلومترًا وعمق يصل إلى 128 مترًا جنوب جزيرة فيسينغسو. وتجمع المدينة بين الواجهة البحيرية المفتوحة وتراثها الصناعي التاريخي في «حي أعواد الثقاب» (Tändsticksområdet).",
      verifiedSv:
        "Ligger vid södra spetsen av Vättern, Sveriges näst största sjö (135 km lång, i snitt 15 km bred och som djupast 128 meter söder om Visingsö). Här möts sjöliv, stadskärna och industrihistoria i Tändsticksområdet."
    },
    familyOverview: {
      editorialAr:
        "وجهة صيفية وعائلية مبهجة لأن الشاطئ الرملي والمساحات العشبية وملاعب الأطفال تقع مباشرة بجوار وسط المدينة، مع إمكانية التوسع في رحلات يومية نحو بلدة غرينا وجزيرة فيسينغسو.",
      editorialSv:
        "En uppskattad familjestad där sandstrand, stora gräsytor och lekplatser ligger precis intill centrum, med nära till utflykter som Gränna och Visingsö."
    },
    natureWater: {
      verifiedAr:
        "يمتد شاطئ فيتيرستراندن (Vätterstranden) الرملي الناعم عدة كيلومترات من منطقة روزنلوند شرقًا حتى مركز المدينة، وتُعرف بحيرة فيتيرن بمياهها الصافية والنقية مع مسارات مشي ودراجات على طول الساحل.",
      verifiedSv:
        "Vätterstranden breder ut sig med finkornig sandstrand, gräsytor och gång- och cykelväg från Rosenlund in mot centrum, längs Vätterns klara och rena vatten."
    },
    landmark: {
      verifiedAr:
        "شاطئ فيتيرستراندن بملاعبه ومرافق النزهة والشواء ومسار المشي الموازي للبحيرة، إلى جانب جولة في حي Tändsticksområdet التاريخي المطل على المياه، أو استكشاف الطبيعة على ضفاف بحيرة فيتيرن.",
      verifiedSv:
        "Vätterstranden med bad, lekplats, grillplatser och strandpromenad, samt ett besök i det historiska Tändsticksområdet och utflykter längs Vätterns stränder."
    },
    transportNote: {
      editorialAr:
        "يمكن الوصول إلى شاطئ فيتيرستراندن ووسط المدينة بسهولة سيرًا على الأقدام أو بالدراجة أو عبر حافلات النقل العام في المحافظة (Jönköpings Länstrafik). يُرجى التحقق من الخطوط المحدثة قبل الزيارة.",
      editorialSv:
        "Till Vätterstranden och centrum tar man sig enkelt till fots, med cykel eller med lokalbuss via Jönköpings Länstrafik. Kontrollera alltid aktuella resvägar inför besöket."
    },
    seasonalTip: {
      editorialAr:
        "مياه بحيرة فيتيرن العميقة تبقى باردة نسبيًا حتى في الصيف؛ لذلك يُنصح بتفقد حالة المياه وإشعارات الشاطئ على موقع البلدية، والاستمتاع بالمشي والنزهات على الساحل في بقية الفصول.",
      editorialSv:
        "Vätterns djupa vatten kan vara svalt även under sommaren. Kontrollera gärna kommunens aktuella badplatsinformation inför bad, och njut av strandpromenader resten av året."
    },
    vocab: [
      { sv: "sjö", ar: "بحيرة", noteAr: "بحيرة Vättern هي ثاني أكبر بحيرة في السويد" },
      { sv: "sandstrand", ar: "شاطئ رملي", noteAr: "وصف شاطئ Vätterstranden في قلب يونشوبينغ" },
      { sv: "promenadstråk", ar: "ممشى / مسار مشي", noteAr: "يمتد على طول البحيرة بين الحدائق والمركز" },
      { sv: "lekplats", ar: "ملعب أطفال", noteAr: "متوفر على امتداد الشاطئ والحدائق المجاورة" }
    ],
    familyQuestion: {
      ar: "ما الفرق بين السباحة أو اللعب بجانب بحيرة عذبة كبيرة مثل فيتيرن وبين اللعب على شاطئ بحر مالح؟",
      sv: "Vad märker man för skillnad när man besöker en stor insjö som Vättern jämfört med ett salt hav?"
    },
    sources: [
      {
        titleAr: "شاطئ فيتيرستراندن ومرافقه — بلدية يونشوبينغ (Jönköpings kommun)",
        titleSv: "Vätterstranden, Jönköping — Jönköpings kommun",
        org: "Jönköpings kommun",
        type: "official_municipality",
        url: "https://www.jonkoping.se/v%C3%A4tterstranden",
        accessed: ACCESS_DATE
      },
      {
        titleAr: "دليل زيارة بحيرة فيتيرن — الوجهة الرسمية (Destination Jönköping / JKPG)",
        titleSv: "Visit Vättern — JKPG (Destination Jönköping)",
        org: "Destination Jönköping",
        type: "official_tourism",
        url: "https://jkpg.com/en/guides/visit-vattern",
        accessed: ACCESS_DATE
      }
    ]
  },
  {
    id: "visby",
    nameSv: "Visby",
    nameAr: "فيسبي",
    kommunSv: "Region Gotland (Gotlands kommun)",
    kommunAr: "إقليم وبلدية غوتلاند",
    lanSv: "Gotlands län",
    lanAr: "محافظة غوتلاند",
    region: "gotaland",
    mapCoords: { x: 196, y: 386 },
    taglineAr: "المدينة الهانزية المسوّرة وجوهرة التراث العالمي في جزيرة غوتلاند",
    taglineSv: "Den muromgärdade hansestaden och världsarvet på Gotland",
    character: {
      verifiedAr:
        "المدينة الرئيسية في جزيرة غوتلاند وسط بحر البلطيق، وتتولى «Region Gotland» مهام البلدية والإقليم معًا. أُدرجت «المدينة الهانزية فيسبي» على قائمة التراث العالمي لليونسكو عام 1995 بوصفها نموذجًا فريدًا لمدينة تجارية شمالية مسوّرة من العصور الوسطى، حيث تتجاور أطلال الكنائس والمخازن العتيقة مع بيوت الحجر والخشب.",
      verifiedSv:
        "Huvudort på ön Gotland i Östersjön, där Region Gotland ansvarar för både kommunala och regionala uppgifter. Hansestaden Visby togs upp på Unescos världsarvslista 1995 för sin välbevarade medeltida stadsmiljö och ringmur."
    },
    familyOverview: {
      editorialAr:
        "تشبه فيسبي قصة مصوّرة من العصور الوسطى؛ يعشق الأطفال تتبّع أبراج السور الحجري والأزقة المزهرة، كما أن الرحلة البحرية بالعبّارة إلى جزيرة غوتلاند تشكّل مغامرة ممتعة بحد ذاتها.",
      editorialSv:
        "Visby känns som en levande sagostad där barn gärna räknar torn längs ringmuren och utforskar små gränder. Själva båtresan till Gotland blir ofta en höjdpunkt."
    },
    natureWater: {
      verifiedAr:
        "تقع فيسبي مباشرة على ساحل بحر البلطيق تحت جرف طبيعي، وتحيط بها في جزيرة غوتلاند سواحل صخرية وشواطئ رملية ومروج مفتوحة ومناخ جزري معتدل نسبيًا.",
      verifiedSv:
        "Staden ligger direkt vid Östersjön nedanför en brant klint, och Gotland erbjuder både karga klippkuster, sandstränder, ängar och ett förhållandevis milt ö-klimat."
    },
    landmark: {
      verifiedAr:
        "سور مدينة فيسبي الحجري (Ringmuren) وأطلال الكنائس من العصور الوسطى داخل المدينة القديمة، بالإضافة إلى الحديقة النباتية وممشى البحر المطل على بحر البلطيق.",
      verifiedSv:
        "Visby ringmur och de medeltida kyrkoruinerna i innerstaden, tillsammans med botaniska trädgården och strandpromenaden längs Östersjön."
    },
    transportNote: {
      editorialAr:
        "يتم الوصول إلى جزيرة غوتلاند بالعبّارة البحرية من البر الرئيسي السويدي أو عبر الطيران، بينما تتنقل داخل المدينة القديمة سيرًا على الأقدام وبين أنحاء الجزيرة عبر حافلات Gotlands kollektivtrafik أو الدراجة. راجع الجهات المشغّلة قبل الحجز.",
      editorialSv:
        "Gotland nås med färja från fastlandet eller med flyg. Innanför muren passar det bäst att gå till fots, och på ön finns Gotlands kollektivtrafik samt cykelvägar. Kontrollera aktuella förbindelser inför resan."
    },
    seasonalTip: {
      editorialAr:
        "يشهد الصيف ذروة الزوار والفعاليات الثقافية في فيسبي؛ بينما يوفر أواخر الربيع أو مطلع الخريف أجواءً أكثر هدوءًا للمشي حول السور واكتشاف الجزيرة مع العائلة.",
      editorialSv:
        "Sommaren är högsäsong med många besökare och evenemang. Sen vår och tidig höst ger ofta ett lugnare tempo för familjepromenader kring ringmuren och utflykter på ön."
    },
    vocab: [
      { sv: "världsarv", ar: "تراث عالمي", noteAr: "فيسبي مُدرجة على قائمة اليونسكو منذ 1995" },
      { sv: "ringmur", ar: "سور دائري محيط بالمدينة", noteAr: "السور الحجري الشهير الذي يطوّق وسط فيسبي" },
      { sv: "ö", ar: "جزيرة", noteAr: "غوتلاند جزيرة كبرى في وسط بحر البلطيق" },
      { sv: "medeltid", ar: "العصور الوسطى", noteAr: "الحقبة التي صاغت معالم فيسبي الهانزية" }
    ],
    familyQuestion: {
      ar: "لماذا كانت المدن القديمة تبني أسوارًا عالية حولها، ولماذا يهتم العالم اليوم بحمايتها كتراث مشترك للجميع؟",
      sv: "Varför byggde man höga murar runt städer förr i tiden, och varför väljer världen i dag att skydda dem som gemensamt världsarv?"
    },
    sources: [
      {
        titleAr: "المدينة الهانزية فيسبي — إقليم غوتلاند (Region Gotland)",
        titleSv: "The Hanseatic town of Visby — Region Gotland",
        org: "Region Gotland",
        type: "official_region",
        url: "https://gotland.se/region-gotland-in-english/the-hanseatic-town-of-visby",
        accessed: ACCESS_DATE
      },
      {
        titleAr: "هذه هي غوتلاند — الموقع الإلهامي الرسمي لغوتلاند (gotland.com)",
        titleSv: "This is Gotland — Gotlands officiella inspirationssida",
        org: "Region Gotland / gotland.com",
        type: "official_tourism",
        url: "https://gotland.com/this-is-gotland/",
        accessed: ACCESS_DATE
      }
    ]
  },
  {
    id: "umea",
    nameSv: "Umeå",
    nameAr: "أوميو",
    kommunSv: "Umeå kommun",
    kommunAr: "بلدية أوميو",
    lanSv: "Västerbottens län",
    lanAr: "محافظة فيستربوتن",
    region: "norrland",
    mapCoords: { x: 200, y: 196 },
    taglineAr: "عاصمة الثقافة والجامعة والطبيعة القريبة في شمال السويد",
    taglineSv: "Norra Sveriges universitets- och kulturstad nära naturen",
    character: {
      verifiedAr:
        "مركز تعليمي وثقافي بارز في شمال السويد بمحافظة فيستربوتن؛ تضم جامعتين هما جامعة أوميو والجامعة السويدية للعلوم الزراعية (SLU)، كما حملت لقب عاصمة الثقافة الأوروبية عام 2014. وتشتهر بحضورها الفني النشط ومنه متحف الفن المعاصر «بيلدموسييت» (Bildmuseet) وأول متحف في السويد لتاريخ المرأة.",
      verifiedSv:
        "Norra Sveriges växande universitets- och kulturstad i Västerbotten, hem för både Umeå universitet och SLU. Umeå var Europas kulturhuvudstad 2014 och rymmer bland annat Bildmuseet och Kvinnohistoriskt museum."
    },
    familyOverview: {
      editorialAr:
        "تمنح أوميو العائلات خدمات المدينة الحديثة على مقياس هادئ وقريب؛ حيث تتداخل الأنشطة الثقافية والرياضية مع الغابات والثلج في الشتاء والشواطئ النهرية في الصيف.",
      editorialSv:
        "Umeå erbjuder storstadens kultur och service i en överskådlig skala, där skog, älv, idrott och familjevänliga museer finns nära varje stadsdel."
    },
    natureWater: {
      verifiedAr:
        "يجمع طابع المدينة بين نهر أوميه (Umeälven) والطبيعة الهادئة القريبة من مختلف الأحياء، مما يجعل المشي وركوب الدراجات والأنشطة الخارجية جزءًا يوميًا من الحياة.",
      verifiedSv:
        "Närheten till Umeälven och lugna naturområden intill stadens olika delar gör friluftsliv och rörelse till en naturlig del av vardagen."
    },
    landmark: {
      verifiedAr:
        "مجمع الفنون على ضفة النهر حيث يقع «بيلدموسييت» (Bildmuseet) التابع لجامعة أوميو، إلى جانب الفعاليات الثقافية والحدائق النهرية ومساحات الرياضة العائلية في المدينة.",
      verifiedSv:
        "Konstnärligt campus vid älven med Bildmuseet, kombinerat med stadens kulturhus, älvspromenader och familjevänliga idrotts- och utomhusmiljöer."
    },
    transportNote: {
      editorialAr:
        "تتسم أوميو بسهولة المشي وركوب الدراجات، وفي الشتاء تخدم الأحياء حافلات كهربائية دافئة ومنتظمة ضمن النقل المحلي (Ultra / Länstrafiken Västerbotten). يُرجى مراجعة الجهة المحلية للخطوط المحدثة.",
      editorialSv:
        "Många mål i Umeå nås till fots eller med cykel, och under vintern trafikerar varma elbussar stadens stadsdelar. Se lokal kollektivtrafikinformation (Ultra) för aktuella linjer."
    },
    seasonalTip: {
      editorialAr:
        "تختلف أوميو بشكل لافت بين صيف شمالي طويل النهار ومعتدل وبين شتاء ثلجي حقيقي؛ جهّز أحذية شتوية دافئة وعاكسات ضوئية (reflexer) للأطفال في أشهر الخريف والشتاء المظلمة.",
      editorialSv:
        "Kontrasten mellan ljusa sommarnätter och snörika vintrar är tydlig. Använd varma vinterkläder och reflexer för hela familjen under höst- och vintermånaderna."
    },
    vocab: [
      { sv: "kultur", ar: "ثقافة", noteAr: "حملت أوميو لقب عاصمة الثقافة الأوروبية 2014" },
      { sv: "elbuss", ar: "حافلة كهربائية", noteAr: "تُستخدم في شبكة النقل المحلي بأوميو" },
      { sv: "älv", ar: "نهر شمالي كبير", noteAr: "تُستخدم للأنهار الكبرى في شمال السويد" },
      { sv: "reflex", ar: "عاكس ضوئي للسلامة", noteAr: "ضروري للأطفال والمشاة في مساءات الشتاء" }
    ],
    familyQuestion: {
      ar: "كيف يمكن للفن والموسيقى والمكتبات أن تجعل الشتاء الطويل والمظلم أكثر دفئًا وبهجة للعائلة؟",
      sv: "Hur kan kultur, konst, musik och bibliotek göra en lång och mörk vinter varmare och roligare för en familj?"
    },
    sources: [
      {
        titleAr: "الدراسة والحياة في أوميو — بلدية أوميو (Umeå kommun)",
        titleSv: "Study in Umeå — Umeå kommun",
        org: "Umeå kommun",
        type: "official_municipality",
        url: "https://www.umea.se/flytta/english/movetoumea/studyinumea.4.3062064417f8b7979381562.html",
        accessed: ACCESS_DATE
      },
      {
        titleAr: "لماذا أوميو؟ الثقافة والجامعة والابتكار — Visit Umeå",
        titleSv: "Why Umeå — Visit Umeå",
        org: "Visit Umeå",
        type: "official_tourism",
        url: "https://visitumea.se/en/why-umea",
        accessed: ACCESS_DATE
      }
    ]
  },
  {
    id: "kiruna",
    nameSv: "Kiruna",
    nameAr: "كيرونا",
    kommunSv: "Kiruna kommun",
    kommunAr: "بلدية كيرونا",
    lanSv: "Norrbottens län",
    lanAr: "محافظة نوربوتن",
    region: "norrland",
    mapCoords: { x: 204, y: 66 },
    taglineAr: "المدينة القطبية التي تنقل مركزها وتحتفي بثقافة الشعب السامي",
    taglineSv: "Den arktiska staden i stadsomvandling och hemvist för samisk kultur",
    character: {
      verifiedAr:
        "أقصى مدن السويد شمالًا في محافظة نوربوتن؛ تعيش تحولًا حضريًا استثنائيًا (Stadsomvandling) بسبب تأثير التعدين في منجم LKAB منذ إقراره عام 2004، حيث افتُتح مركز المدينة الجديد عام 2022 مع استمرار نقل وتوثيق مبانٍ تاريخية وتشييد مرافق حديثة. كما تُعد بلدية كيرونا منطقة إدارية رسمية لثلاث لغات أقلية وطنية: السامية (السامية الشمالية) والفنلندية والميانكيلي، حيث تتعايش الثقافة السامية وثقافة تورنيدالن والسويدية جنبًا إلى جنب.",
      verifiedSv:
        "Sveriges nordligaste stad i Norrbotten. På grund av gruvbrytningen pågår en unik stadsomvandling – det nya centrumet invigdes 2022 och ombyggnaden fortsätter. Kiruna kommun är också förvaltningsområde för samiska, finska och meänkieli, där samisk, tornedalsk och svensk kultur har levt sida vid sida under lång tid."
    },
    familyOverview: {
      editorialAr:
        "تجربة استثنائية تفتح للأطفال نافذة حقيقية على الجغرافيا القطبية والتعدين واحترام ثقافة الشعوب الأصلية (الشعب السامي) ورعي الرنّة، وتعلّمهم كيف تتكيف المدن والناس مع الطبيعة القاسية.",
      editorialSv:
        "En oförglömlig plats för familjer som vill lära sig om arktisk natur, stadsflytt och urfolket samernas levande kultur och renskötsel med respekt och nyfikenhet."
    },
    natureWater: {
      verifiedAr:
        "تحيط بها جبال الفيل (fjäll) والغابات شبه القطبية ونهر تورنِه (Torneälven) الذي يمر بقرية يوكاسيارفي القريبة، حيث يشكّل الجليد والماء والثلج إيقاع الطبيعة على مدار العام.",
      verifiedSv:
        "Omgiven av fjällvärld, arktiska skogar och Torneälven vid Jukkasjärvi, där samspelet mellan älv, snö, is, midnattssol och vintermörker formar landskapet."
    },
    landmark: {
      verifiedAr:
        "مركز كيرونا الجديد الذي يوثّق قصة انتقال المدينة، والمتحف السامي المفتوح «ماركانبايكي» (Márkanbáiki) في يوكاسيارفي على ضفة نهر تورنِه للتعرّف على ثقافة الشعب السامي وتقاليده وحيوان الرنّة.",
      verifiedSv:
        "Kirunas nya centrum där stadsomvandlingen syns på nära håll, samt Márkanbáiki samiskt friluftsmuseum i Jukkasjärvi vid Torneälven där familjen kan lära sig om samisk kultur, historia och renar."
    },
    transportNote: {
      editorialAr:
        "تصل إلى كيرونا قطارات الليل والرحلات الجوية الإقليمية، وتخدم المنطقة حافلات محلية وإقليمية (Länstrafiken Norrbotten). نظرًا لاتساع المسافات وتغيّر الأحوال الجوية القطبية، يُنصح بمراجعة المواصلات المحلية مسبقًا.",
      editorialSv:
        "Kiruna nås med tåg och flyg, och lokala samt regionala bussar körs i Norrbotten. Eftersom avstånden är stora och vädret kan skifta snabbt bör resor planeras i god tid via lokala trafikaktörer."
    },
    seasonalTip: {
      editorialAr:
        "في الشتاء تكون البرودة شديدة والنهار قصيرًا جدًا (ما يتيح فرص مشاهدة الشفق القطبي عند صفاء السماء) وتتطلب ملابس قطبية عازلة؛ أما في الصيف فتعيش المدينة شمس منتصف الليل وتحتاج ستائر معتمة لنوم الأطفال وواقيًا من البعوض.",
      editorialSv:
        "Vintern bjuder på sträng kyla, mörker och chans till norrsken vid klar himmel – klä er varmt i ull och vindtäta lager. Sommaren har midnattssol; ta med sovmask för barn och myggskydd."
    },
    vocab: [
      { sv: "stadsomvandling", ar: "تحوّل / نقل المدينة", noteAr: "المشروع التاريخي لنقل مركز كيرونا" },
      { sv: "samisk", ar: "ساميّ (نسبةً للشعب السامي)", noteAr: "السامية لغة رسمية في بلدية كيرونا" },
      { sv: "ren", ar: "حيوان الرنّة", noteAr: "ركيزة تقليدية في الحياة السامية بالشمال" },
      { sv: "norrsken", ar: "الشفق القطبي", noteAr: "ظاهرة ضوئية شتوية في سماء الشمال الصافية" }
    ],
    familyQuestion: {
      ar: "لو احتاجت مدينتنا إلى الانتقال بضعة كيلومترات إلى موقع جديد، ما الأماكن والمباني التي يجب أن نحملها معنا أولًا لنحافظ على ذاكرتنا؟",
      sv: "Om vår egen stad behövde flyttas några kilometer, vilka byggnader eller minnesplatser skulle ni vilja flytta med först?"
    },
    sources: [
      {
        titleAr: "تحوّل مدينة كيرونا (Stadsomvandling) — بلدية كيرونا (Kiruna kommun)",
        titleSv: "Vår stad i omvandling — Kiruna kommun",
        org: "Kiruna kommun",
        type: "official_municipality",
        url: "https://kiruna.se/stadsomvandling/startsida.html",
        accessed: ACCESS_DATE
      },
      {
        titleAr: "لغات الأقليات في كيرونا (السامية، الفنلندية، الميانكيلي) — بلدية كيرونا",
        titleSv: "Våra minoritetsspråk — Kiruna kommun",
        org: "Kiruna kommun",
        type: "official_municipality",
        url: "https://kiruna.se/kommun--demokrati/vara-minoritetssprak.html",
        accessed: ACCESS_DATE
      },
      {
        titleAr: "المتحف السامي المفتوح Márkanbáiki في يوكاسيارفي — Kiruna Lapland",
        titleSv: "Márkanbáiki Samiskt friluftsmuseum — Kiruna Lapland",
        org: "Kiruna Lapland",
        type: "official_tourism",
        url: "https://kirunalapland.se/aktiviteter/markanbaiki/",
        accessed: ACCESS_DATE
      }
    ]
  }
];
