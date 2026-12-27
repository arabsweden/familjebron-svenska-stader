# برومبت 04 — الستوري بورد ومشهد الخريطة ثلاثي الأبعاد (`04-storyboard-and-threejs-prompt.md`)

```text
استنادًا إلى STYLE-BIBLE.md وmontage-styles/04-threejs-map-motion/STYLE-GUIDE.md وقائمة اللقطات [03-shot-list.md]:

الجزء الأول — الستوري بورد:
- أنشئ بطاقات ستوري بورد للمشاهد المحورية وفق templates/storyboard.md، محدّدًا المقدمة/الوسط/الخلفية، والإطار المرجعي المقابل في refs/ref-frames/، ومناطق الأمان للنصوص الثنائية (AR RTL + SV LTR).

الجزء الثاني — مشهد Three.js (عند استخدام أسلوب S04):
- استخدم مهارات threejs-* المثبّتة في ~/.gemini/config/skills/ (خاصة threejs-fundamentals, threejs-lighting, threejs-materials, threejs-animation, threejs-labels, threejs-performance).
- صمّم مشهد خريطة/انتقال ثلاثي الأبعاد للسويد يلتزم بدقة بألوان الهوية:
  - Norrland: #2D5A7B | Svealand: #9E6B1E | Götaland: #2A6A52
  - الخلفية: #EAF1F5 (نهاري) أو #102D44 (ليلي) | الدبابيس والمسار: #E5B95C
- اجعل الكاميرا تتحرك بمسار سلس واحد (FOV 38°–42°) مع ثبات نهائي 1.2s فوق التسمية الثنائية.
- قيد مهم: أنشئ كود مشهد Three.js داخل مجلد إنتاج منفصل للتصدير الفيديو فقط، ولا تضف أي مكتبات خارجية أو CDN إلى ملفات الموقع الثابت (index.html / styles.css / js/app.js).
```
