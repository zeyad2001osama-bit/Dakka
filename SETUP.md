# تشغيل الحسابات (Firebase) — الخطوات بالظبط

## ١) المشروع
1. console.firebase.google.com من المتصفح المسجّل بـ zeyad.2001.osama@gmail.com.
2. Add project → الاسم `dakka` → Google Analytics: مقفول (أسرع، ومش محتاجينه).
3. الخطة Spark (مجانية).

## ٢) Authentication
- Build → Authentication → Get started → Sign-in method → **Google** → Enable → support email.
- (فيسبوك بعدين: محتاج App ID/Secret من مطوّري فيسبوك.)

## ٣) Firestore
- Build → Firestore Database → Create database → **Production mode** → location (europe-west مثلاً).
- Rules: الصق محتوى `firebase/firestore.rules` (كل لاعب على مستنده بس).

## ٤) Authorized domains
- Authentication → Settings → Authorized domains → أضف `eldakka.surge.sh` (localhost موجودة افتراضيًا).

## ٥) قيم الويب
- Project settings → Your apps → Web (`</>`) → اسم `dakka-web` → نسخ `firebaseConfig`.
- حطها في `src/accounts.tsx` → `FIREBASE_CONFIG` (apiKey, authDomain, projectId, appId).

## ٦) النشر
```
cd /downloads/dakka-web && cp -f ../dakka/src/*.tsx src/ && cp -f ../dakka/src/*.ts src/ \
  && cp -f ../dakka/src/style.css src/ && cp -f ../dakka/src/i18n/* src/i18n/ \
  && grep -rl "@instinct/files" src | xargs sed -i "s#from '@instinct/files'#from './kit'#g" \
  && node build.mjs && node finalize.mjs https://eldakka.surge.sh && ./node_modules/.bin/surge ./dist eldakka.surge.sh
```

## ٧) التجربة
- بروفايل نضيف → /account → الدخول بجوجل → العب جولة → اقفل → بروفايل تاني → نفس الحساب → نفس الرصيد.

## فيسبوك (لما يتقرر)
- مطوّري فيسبوك: Create app (نوع Consumer) → Facebook Login → Web → OAuth redirect:
  `https://<projectId>.firebaseapp.com/__/auth/handler` → App ID + Secret في Firebase provider.
- الـApp ID في `FIREBASE_CONFIG.facebookAppId` → زر فيسبوك يظهر لوحده.
