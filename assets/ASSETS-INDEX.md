# فهرس الأصول (`assets/ASSETS-INDEX.md`)

يُنظّم هذا المجلد جميع أصول الإنتاج والمونتاج الخاصة بمشروع **02 Familjebron — المدن السويدية** و**RAED7 Sweden Video Studio** دون التأثير على سياسة الموقع الثابت (`Zero dependencies` / صفر موارد خارجية في `index.html`).

> **قاعدة GitHub Pages وحجم المستودع:**
> لا ترفع ملفات فيديو أو صوت خام ضخمة إلى مستودع Git. احتفظ بالملفات الخام الكبيرة في Google Drive أو التخزين المحلي، واستخدم هذا الفهرس لتتبع كل أصل ومكانه وترخيصه بدقة.

---

## هيكل مجلدات الأصول

| المجلد | الغرض | الصيغ المعتمدة | قاعدة التسمية |
|---|---|---|---|
| `assets/video/` | مقاطع A-roll وB-roll ولقطات المدن السويدية | `.mp4` (H.264/H.265), `.mov` (ProRes) | `VID_<city>_<subject>_<fps>_<YYYYMMDD>.mp4` |
| `assets/audio/` | التعليق الصوتي، الموسيقى الخلفية، أصوات البيئة (`Ambience`), و`SFX` | `.wav` (48kHz/24-bit), `.flac`, `.mp3` (للمعاينة فقط) | `AUD_<type>_<name>_<bpm-or-lang>.wav` |
| `assets/images/` | صور فوتوغرافية موثقة ومصرح بها، صور مصغرة (`Thumbnails`), وخلفيات | `.png`, `.jpg`, `.webp` | `IMG_<city>_<subject>_<YYYYMMDD>.webp` |
| `assets/graphics/` | الشعارات (`SVG/PNG`)، الشارات (`حقيقة موثّقة`/`اقتراح عائلي`)، قوالب Lower Thirds، ومشاهد Three.js المصدرة | `.svg`, `.png` (شفاف), `.mov` (ProRes 4444) | `GFX_<component>_<lang>_<variant>.svg` |
| `assets/fonts/` | حزم الخطوط العربية والسويدية المرخّصة للاستخدام في برامج المونتاج (محليًا فقط — لا تُحمّل من CDN في الموقع) | `.ttf`, `.otf`, `.woff2` | `<Family>-<Weight>.ttf` |
| `assets/exports/` | النسخ النهائية المصدّرة ونسخ المراجعة (قبل اعتماد النشر) | `.mp4` (Master 4K/1080p), `.srt` / `.vtt` | `EXP_<YYYYMMDD>_<style>_<city>_<aspect>_v1.mp4` |

---

## سجل الأصول الحالية والمشاريع المرتبطة

| المعرّف | اسم الأصل / المجموعة | الفئة | الموقع الفعلي | الحالة | الترخيص |
|---|---|---|---|---|---|
| `AST-001` | شعار جسر الأسرة SVG المضمّن (`brand__mark` + favicon) | `graphics` | مضمّن داخل `index.html` | جاهز ومستخدم | ملكية مشروع Familjebron |
| `AST-002` | خريطة السويد SVG المبسطة (3 مناطق + 10 مدن) | `graphics` | مضمّن داخل `index.html` و`js/app.js` | جاهز ومستخدم | ملكية مشروع Familjebron |
| `AST-003` | `gamla-stan-shahrazad-montage.mp4` | `video` (مرجع) | Google Drive (`Raed Abushihab`) | موجود — مرجع أسلوب `S02` | ملكية رائد شهاب |
| `AST-004` | `Raed Desk Clips` | `video` (A-roll) | Google Drive (`Raed Abushihab`) | موجود — مرجع تقديم | ملكية رائد شهاب |
| `AST-005` | خط عربي للمونتاج (مقترح: `IBM Plex Sans Arabic` / `Noto Sans Arabic`) | `fonts` | يحتاج تحميلًا محليًا عند المونتاج | قيد التجهيز | SIL OFL 1.1 |
| `AST-006` | خط سويدي للمونتاج (مقترح: `Inter` / `IBM Plex Sans` بدعم `Å Ä Ö`) | `fonts` | يحتاج تحميلًا محليًا عند المونتاج | قيد التجهيز | SIL OFL 1.1 |
| `AST-007` | حزمة شارات موشن (`حقيقة موثّقة` / `اقتراح عائلي` / `بطاقة 4 كلمات`) | `graphics` | تُنشأ داخل `assets/graphics/` | قيد التجهيز | ملكية مشروع Familjebron |

---

## نموذج إضافة أصل جديد
انسخ هذا السطر إلى الجدول أعلاه، ثم أضف تفاصيل ترخيصه في [`assets/LICENSES.md`](./LICENSES.md):
```markdown
| `AST-008` | اسم الأصل | video/audio/images/graphics/fonts/exports | المسار أو Drive | جاهز | رقم سجل الترخيص `LIC-XXX` |
```
