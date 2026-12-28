# سجل المهارات المثبّتة — Skills Manifest
**مشروع:** `02 Familjebron — المدن السويدية | Svenska städer`  
**تاريخ التثبيت والتحقق:** `2026-12-26`  
**مسار التثبيت المعتمد (مرة واحدة دون تكرار):** `/home/antigravity/.gemini/config/skills/` (`~/.gemini/config/skills/`)

> **سبب اختيار المسار:** يطابق المسار الرسمي لـ Antigravity Global Configuration (`~/.gemini/config/skills/<name>/SKILL.md`) والمذكور في الإرشاد (`gemini/config/skills`)، ويبقي جذر المستودع `arabsweden/familjebron-svenska-stader` (المنشور مباشرة عبر GitHub Pages مع `.nojekyll`) خاليًا من 21 مجلد مهارة لجهات خارجية.

---

## ملخص الحزم الأربع (إجمالي 21 مجلد مهارة)

| # | الحزمة / المهارة | المصدر الرسمي | آخر Commit / إصدار ظاهر | تاريخ Commit | الترخيص المحفوظ | عدد المهارات |
|---|---|---|---|---|---|---|
| 1 | `threejs-*` (Three.js Skills) | https://github.com/cloudai-x/threejs-skills (`skills/threejs-*`) | `9dd1234d3a3b` (`9dd1234d3a3bbc23be6d0d46bce63c2962b940c6`) | `2026-12-23` | `MIT` (`LICENSE` داخل كل مهارة) | 18 |
| 2 | `watch` | https://github.com/bradautomates/claude-video (`skills/watch`) | `03ceb42f7fa2` (`release 0.3.2`) | `2026-09-25` | `MIT` (`LICENSE`) | 1 |
| 3 | `shot-director` | https://github.com/AustinZ21/cinematic-skills (`skills/shot-director`) | `0e5b3fe57574` (`0e5b3fe575740cd022d9ffdec7b7568684c885a5`) | `2026-11-13` | `MIT` (`LICENSE` + `NOTICE.md`) | 1 |
| 4 | `webapp-testing` | https://github.com/anthropics/skills (`skills/webapp-testing`) | `719bc4d77075` (`719bc4d770751e89b8937629f83a2f87bcdef070`) | `2026-12-22` | `LICENSE.txt` + `THIRD_PARTY_NOTICES.md` | 1 |

**الإجمالي:** **21 مهارة مثبّتة ومتحقَّق من وجود `SKILL.md` وحقل `name` في كل منها.**

---

## المسارات الدقيقة لجميع المهارات الـ 21

### 1. مهارات Three.js (18 مهارة)
1. `/home/antigravity/.gemini/config/skills/threejs-animation/SKILL.md`
2. `/home/antigravity/.gemini/config/skills/threejs-asset-pipeline/SKILL.md`
3. `/home/antigravity/.gemini/config/skills/threejs-audio/SKILL.md`
4. `/home/antigravity/.gemini/config/skills/threejs-exporters/SKILL.md`
5. `/home/antigravity/.gemini/config/skills/threejs-fundamentals/SKILL.md`
6. `/home/antigravity/.gemini/config/skills/threejs-geometry/SKILL.md`
7. `/home/antigravity/.gemini/config/skills/threejs-interaction/SKILL.md`
8. `/home/antigravity/.gemini/config/skills/threejs-labels/SKILL.md`
9. `/home/antigravity/.gemini/config/skills/threejs-lighting/SKILL.md`
10. `/home/antigravity/.gemini/config/skills/threejs-loaders/SKILL.md`
11. `/home/antigravity/.gemini/config/skills/threejs-materials/SKILL.md`
12. `/home/antigravity/.gemini/config/skills/threejs-performance/SKILL.md`
13. `/home/antigravity/.gemini/config/skills/threejs-physics/SKILL.md`
14. `/home/antigravity/.gemini/config/skills/threejs-postprocessing/SKILL.md`
15. `/home/antigravity/.gemini/config/skills/threejs-react-three-fiber/SKILL.md`
16. `/home/antigravity/.gemini/config/skills/threejs-shaders/SKILL.md`
17. `/home/antigravity/.gemini/config/skills/threejs-textures/SKILL.md`
18. `/home/antigravity/.gemini/config/skills/threejs-webxr/SKILL.md`

### 2. مهارة `watch`
- `/home/antigravity/.gemini/config/skills/watch/SKILL.md`
- **نتيجة الفحص الصامت (`python3 ~/.gemini/config/skills/watch/scripts/setup.py --json`):**
  - `python3`: متوفر (`/opt/pyenv/shims/python3`) ✅
  - `node`: متوفر (`/opt/nvm/current/bin/node`) ✅
  - `ffmpeg`: غير مثبّت ❌
  - `ffprobe`: غير مثبّت ❌
  - `yt-dlp`: غير مثبّت ❌
  - `Whisper` / `WhisperX`: غير مثبّت ❌ (`whisperx_ready: false`)
  - `GEMINI_API_KEY`: غير مُعدّ في `~/.config/watch/.env` (`gemini_key_present: false`)
  - **ملاحظة:** لم تُثبَّت أي حزم نظام احترامًا لقرار عدم التثبيت دون موافقة صريحة. لتفعيل `watch` محليًا لاحقًا يلزم اعتماد تثبيت `ffmpeg` و`yt-dlp` (واختياريًا `whisperx` أو محرك `gemini` عبر مفتاح API).

### 3. مهارة `shot-director`
- `/home/antigravity/.gemini/config/skills/shot-director/SKILL.md`
- تتضمن مجلد `references/` الكامل (8 ملفات مرجعية لحركات الكاميرا والزمن والمكان والمراجعة) + `LICENSE` + `NOTICE.md`.

### 4. مهارة `webapp-testing`
- `/home/antigravity/.gemini/config/skills/webapp-testing/SKILL.md`
- تتضمن `scripts/with_server.py` + `examples/` + `LICENSE.txt` + `THIRD_PARTY_NOTICES.md`.
- **نتيجة فحص المتطلبات:** `python3` ✅، حزمة `playwright 1.65.2` ✅، متصفحات `/opt/ms-playwright` ✅ (جاهزة للتنفيذ الفوري).
