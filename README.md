# لوحة إنتاج AFS — تطبيق الموبايل (PWA)

تطبيق صغير بيقرا من الجسر مباشرة، ويتثبت على شاشة الموبايل كتطبيق مستقل.

## الملفات
- `src/config.ts` — **كل النصوص والإعدادات**: اسم التطبيق، التابات، الألوان، نصوص الشاشة، وأسماء الفريق. أي تعديل في الكلام بيحصل هنا بس.
- `src/bridge.ts` — كل الكلام مع الجسر (`bridge.json` + `?queue` / `?clients` / `?posterimg`).
- `src/gate.ts` — باب كلمة السر لتاب العملاء (بيخزّن بصمة الكلمة، مش الكلمة).
- `src/views/` — تاب لكل ملف: `Queue.tsx`، `Team.tsx`، `Clients.tsx`.
- `src/App.tsx` — الهيدر والتابات والقراءة كل ٣٠ ثانية.
- `public/` — `manifest.webmanifest`، `sw.js`، والأيقونات.

## إزاي نضيف تاب جديد
1. في `src/config.ts` زوّد سطر في `TABS`: `{ id: 'reports', label: 'التقارير', locked: false }`.
2. اعمل ملف `src/views/Reports.tsx` فيه `export function ReportsView(...)`.
3. في `src/App.tsx` زوّد سطر واحد جوه `<main>`: `{tab === 'reports' ? <ReportsView ... /> : null}`.
4. لو التاب محتاج كلمة سر، خلي `locked: true` — الباب بيتعامل معاه أوتوماتيك.

## إزاي نغيّر حاجة تانية
- **كلام على الشاشة**: `TEXT` في `src/config.ts`.
- **أسماء الفريق الداخلية**: `PEOPLE` في `src/config.ts`.
- **لون أو شكل**: `src/style.css` (المتغيّرات في أول الملف).
- **كل قد إيه بنقرا**: `REFRESH_MS` في `src/config.ts`.

## البناء والنشر
```bash
npm install
npm run build      # بيطلع الملفات في dist/
```
النشر: نرفع محتويات `dist/` على ريبو `afs-production` في GitHub Pages (الفرع `main`، الجذر).
لما نغيّر الكود: `npm run build` وبعدها رفع جديد، وبعد كده غيّر رقم الكاش في `public/sw.js` (`afs-production-v1` → `v2`) عشان الموبايل يجيب النسخة الجديدة.
