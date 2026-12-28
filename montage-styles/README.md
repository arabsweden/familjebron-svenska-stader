# أساليب المونتاج المعتمدة وقالب الفيديو الجديد (`montage-styles/`)

يحتوي هذا المجلد على **أربعة مجلدات مستقلة لأساليب المونتاج** المتناسقة مع هوية **02 Familjebron — المدن السويدية** و**RAED7 Sweden Video Studio**، إضافةً إلى **قالب مشروع فيديو جديد جاهز للنسخ (`_new-video-template/`)**.

| الرمز | المجلد | الاستخدام الأنسب | الأبعاد | المدة النموذجية |
|---|---|---|---|---|
| `S01` | [`01-nordic-family-documentary/`](./01-nordic-family-documentary/STYLE-GUIDE.md) | الحلقات العائلية الموثّقة عن المدن السويدية الـ 10 والفئات الـ 18 | `16:9` (4K / 1080p) | 6–12 دقيقة |
| `S02` | [`02-cinematic-city-walk/`](./02-cinematic-city-walk/STYLE-GUIDE.md) | جولات المدن والأحياء التاريخية بأسلوب Gamla Stan وRAED7 السينمائي | `16:9` (+ قص `9:16`) | 3–8 دقائق |
| `S03` | [`03-short-vertical-explainer/`](./03-short-vertical-explainer/STYLE-GUIDE.md) | مقاطع Reels / Shorts / TikTok: 4 كلمات سويدية، حقيقة موثقة، وسؤال عائلي | `9:16` (1080×1920) | 30–60 ثانية |
| `S04` | [`04-threejs-map-motion/`](./04-threejs-map-motion/STYLE-GUIDE.md) | مشاهد الخريطة التفاعلية ثلاثية الأبعاد (`Norrland`/`Svealand`/`Götaland`) والإنفوغرافيك الحركي عبر `threejs-*` | `16:9` أو `9:16` | 15–90 ثانية (كمقاطع مدمجة أو شروحات) |
| `TPL` | [`_new-video-template/`](./_new-video-template/README.md) | **قالب جاهز للنسخ** عند بدء أي فيديو جديد | حسب الأسلوب | متغير |

---

## كيف تبدأ فيديو جديدًا في 3 خطوات؟
1. انسخ المجلد [`_new-video-template/`](./_new-video-template/) باسم المشروع الجديد (مثل: `2026-12_S02_stockholm-gamla-stan/`).
2. اختر أحد الأساليب الأربعة أعلاه وراجع ملف `STYLE-GUIDE.md` الخاص به مع [`STYLE-BIBLE.md`](../STYLE-BIBLE.md).
3. املأ الملفات من `01-brief.md` حتى `07-qa-checklist.md` بالاستعانة بالبرومبتات الجاهزة في [`prompts/`](../prompts/) ومهارة `shot-director`.
