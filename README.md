# 02 Familjebron — المدن السويدية | Svenska städer

- **الموقع المباشر (GitHub Pages):** https://arabsweden.github.io/familjebron-svenska-stader/
- **المستودع (GitHub):** https://github.com/arabsweden/familjebron-svenska-stader

> **إفصاح الذكاء الاصطناعي / AI-upplysning**
> أُعدّ محتوى هذا المشروع بمساعدة الذكاء الاصطناعي ويحتاج إلى مراجعة بشرية وتحريرية مستمرة للتحقق من دقته وملاءمته. جميع الحقائق البلدية والتاريخية موثّقة بمصادر رسمية بتاريخ `2026-12-26` في [SOURCES.md](./SOURCES.md).

نسخة ويب ثابتة ومستقلة متسقة مع مشروع **Familjebron (جسر الأسرة)**، مخصّصة لاستكشاف **عشر مدن سويدية** باللغتين **العربية الفصحى** و**السويدية** مع دعم كامل لاتجاه النص (**RTL/LTR**)، وخريطة SVG مبسّطة، وتمييز واضح بين الحقائق الموثقة والاقتراحات العائلية والتحريرية.

## المدن العشر المغطاة
- **الشمال (Norrland):** Kiruna (كيرونا)، Umeå (أوميو)
- **الوسط (Svealand):** Stockholm (ستوكهولم)، Uppsala (أوبسالا)، Örebro (أوريبرو)
- **الجنوب (Götaland):** Göteborg (غوتنبرغ)، Malmö (مالمو)، Lund (لوند)، Jönköping (يونشوبينغ)، Visby (فيسبي)

## بنية الملفات (جذر الفرع `main`)
- `.nojekyll`: يضمن تقديم الملفات الثابتة مباشرة على GitHub Pages دون معالجة Jekyll.
- `index.html`: الهيكل الدلالي الثنائي اللغة بمسارات نسبية (`./styles.css`، `./js/app.js`) متوافقة مع النشر تحت `/familjebron-svenska-stader/`، مع إفصاح الذكاء الاصطناعي بالعربية والسويدية وخريطة SVG مبسّطة ولوحة التفاصيل وكتلة الروابط السياحية المؤكدة.
- `styles.css`: تصميم متجاوب متسق مع الهوية الشمالية (RTL/LTR)، مناسب للهاتف (`390×844`) ولوحة المفاتيح دون أي خطوط أو موارد خارجية.
- `data/cities.js`: بيانات المدن العشر، شرح المناطق الثلاث (`Norrland` / `Svealand` / `Götaland`)، المصادر الرسمية المتحقّق منها، وكتلة روابط Linktree السياحية المؤكدة.
- `js/app.js`: منطق البحث الفوري، التصفية حسب المنطقة، تبديل اللغة واتجاه النص، وتفاعل خريطة SVG ولوحة المفاتيح.
- `SOURCES.md`: سجل التحقق الكامل من المصادر الرسمية لكل مدينة بتاريخ `2026-12-26` وروابط Linktree السياحية المؤكدة مع درجة الثقة وملاحظات المراجعة البشرية.
- `scripts/verify.mjs`: سكريبت فحص آلي يتحقق من سلامة البيانات والمصادر والروابط المسموحة فقط وإفصاح AI وانعدام الموارد الخارجية أو التتبع.

## الروابط السياحية الخارجية المؤكدة (كتلة Linktree)
تُعرض جميع الروابط أدناه موسومةً كروابط خارجية وتُفتح عند النقر فقط عبر `target="_blank" rel="noopener noreferrer"`:
1. جولة ستوكهولم الخاصة: `https://calendly.com/raedshihab/stockholm-tour?month=2026-12`
2. GetYourGuide Stockholm: `https://www.getyourguide.com/s/?partner_id=P1UQ3WU&q=Stockholm&et=165393`
3. دليل السفر إلى السويد بالعربية: `https://www.raedshihab.com/السويد/`
4. كل روابط Linktree: `https://linktr.ee/raedshihab`

## التحقق والتشغيل المحلي
لا يحتاج المشروع إلى أي حزم خارجية أو خطوات بناء (`Zero dependencies`).

1. **تشغيل الفحص الآلي قبل أي رفع أو تحديث:**
   ```bash
   node scripts/verify.mjs
   ```
2. **التشغيل المحلي للمعاينة:**
   ```bash
   python3 -m http.server 8092
   ```
   ثم افتح الصفحة في المتصفح وتحقّق من البحث والتصفية ومبدّل اللغة وعرض الهاتف (`390×844`) ووحدة التحكم.

## النشر عبر GitHub Pages
- المصدر: الفرع `main`، المجلد الجذري `/(root)`.
- جميع المسارات في `index.html` و`js/app.js` نسبية بالكامل لتعمل بسلاسة تحت المسار الفرعي `https://arabsweden.github.io/familjebron-svenska-stader/`.

## سياسة الخصوصية والمصادر
- **صفر موارد خارجية محمّلة:** لا خطوط CDN، لا صور خارجية، لا أدوات تتبع، لا ملفات تعريف ارتباط، ولا مفاتيح API.
- **الروابط الخارجية عند النقر فقط:** جميع روابط المصادر والروابط السياحية موسومة بـ `target="_blank" rel="noopener noreferrer"`.
- **تجنّب الأرقام المتغيرة:** لم تُدرَج أرقام السكان أو جداول المواعيد أو أسعار التذاكر المتغيرة في النسخة الأولى.

## بيئة الإنتاج والمونتاج وإعدادات Antigravity
- [GEMINI.md](./GEMINI.md): قواعد الـ Workspace التلقائية (الصلاحيات المعتمدة `Auto` للعمل اليومي الآمن ولا `Turbo` دون إذن، توجيه المهارات، ومنع اختراع الحقائق).
- [WORKFLOW.md](./WORKFLOW.md): دليل التشغيل السريع، إعدادات النماذج (`Gemini Neon High` / الأخف)، قواعد التسمية الموحدة، وقوائم بداية/نهاية جلسة المونتاج.
- [STYLE-BIBLE.md](./STYLE-BIBLE.md): الهوية البصرية، الألوان، الخطوط العربية/السويدية، الكاميرا (`shot-director`)، الصوت، قواعد `Three.js`، وقائمة `QA`.
- [SKILLS-MANIFEST.md](./SKILLS-MANIFEST.md): سجل المهارات الـ 21 المثبّتة مرة واحدة في `~/.gemini/config/skills/`.
- [categories/FAMILJEBRON-18-CATEGORIES.md](./categories/FAMILJEBRON-18-CATEGORIES.md): فهرس فئات Familjebron الـ 18 وربطها بالمدن العشر والمناطق الثلاث.
- [montage-styles/](./montage-styles/README.md) · [refs/](./refs/README.md) · [assets/](./assets/ASSETS-INDEX.md) · [templates/](./templates/README.md) · [prompts/](./prompts/README.md)

