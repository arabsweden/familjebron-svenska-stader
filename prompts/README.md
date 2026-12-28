# مكتبة برومبتات الإنتاج والمونتاج (`prompts/`)

تضم هذه المكتبة برومبتات جاهزة للنسخ والاستخدام مع Antigravity/Gemini والمهارات المثبّتة (`shot-director`, `watch`, `threejs-*`) لتوليد مخرجات متسقة تمامًا مع [`STYLE-BIBLE.md`](../STYLE-BIBLE.md) وسياسة التوثيق الصارمة في [`SOURCES.md`](../SOURCES.md).

| # | الملف | المرحلة الإنتاجية | المهارة / القالب المرتبط |
|---|---|---|---|
| 1 | [`01-video-brief-prompt.md`](./01-video-brief-prompt.md) | توليد بريف فيديو منظم | `templates/video-brief.md` |
| 2 | [`02-bilingual-script-prompt.md`](./02-bilingual-script-prompt.md) | كتابة سيناريو ثنائي اللغة (AR/SV) موثّق | `templates/script.md` + `SOURCES.md` |
| 3 | [`03-shot-director-prompt.md`](./03-shot-director-prompt.md) | بناء جدول لقطات وتعليمات كاميرا سينمائية | مهارة `shot-director` + `templates/shot-list.md` |
| 4 | [`04-storyboard-and-threejs-prompt.md`](./04-storyboard-and-threejs-prompt.md) | ستوري بورد + مشهد خريطة/موشن ثلاثي الأبعاد | مهارات `threejs-*` + `templates/storyboard.md` |
| 5 | [`05-voiceover-and-titles-prompt.md`](./05-voiceover-and-titles-prompt.md) | تجهيز التعليق الصوتي، نطق السويدية، العناوين والوصف | `templates/voiceover.md` + `templates/titles-and-description.md` |
| 6 | [`06-reference-watch-analysis-prompt.md`](./06-reference-watch-analysis-prompt.md) | تحليل فيديو مرجعي من `refs/` لاستخراج الإيقاع والأسلوب | مهارة `watch` + `refs/README.md` |
| 7 | [`07-pre-publish-review-prompt.md`](./07-pre-publish-review-prompt.md) | مراجعة نهائية شاملة قبل التصدير والنشر | `templates/pre-publish-checklist.md` + `STYLE-BIBLE.md` |
