# Safety — تحويل PWA إلى تطبيقات جوال وسطح مكتب

هذه الإضافة تضيف هيكلية بسيطة لتغليف تطبيق الويب الموجود في المستودع كـ:
- تطبيق سطح المكتب عبر Electron (Windows/macOS/Linux)
- مشروع جاهز لاستخدام Capacitor لبناء تطبيقات Android و iOS

ما أضفتُه: ملفات إعداد وشرح لبناء الحزم المحلية.

متطلبات مبدئية
- Node.js (LTS) و npm
- لبناء Android: Java JDK + Android SDK/Android Studio
- لبناء iOS: Xcode على macOS

أوامر سريعة
1) تثبيت الحزم
   npm install

2) تجهيز مجلد www (ينسخ ملفات الويب الحالية إلى www)
   npm run prepare:www

3) تشغيل نسخة Electron محلياً
   npm run electron:dev

4) بناء حزم Electron (exe/dmg/AppImage)
   npm run electron:build

5) تهيئة Capacitor (مرة واحدة)
   npm run capacitor:init

6) نسخ محتوى www إلى منصات Capacitor
   npm run capacitor:copy

7) فتح مشروع Android أو iOS
   npm run capacitor:open:android
   npm run capacitor:open:ios

ملاحظات
- السكربت prepare:www ينسخ index.html، manifest.json، service-worker.js، وأيقونات (icon-192.png و icon-512.png) إلى مجلد www. أضف أي مجلدات أصول أخرى إلى مصفوفة في scripts/copy-www.js إذا لزم.
- لبناء IPA أو نشر على متاجر التطبيقات ستحتاج حسابات التوقيع (Apple Developer / Google Play) ولا يمكنني رفعها نيابةً عنك.
- يمكنك تعديل package.json لتغيير appId أو إعدادات electron-builder حسب رغبتك.

إذا تحب أتابع وأقوم بتشغيل بناء أولي وأرفع ملفات الاختبار (إن رغبت) فاخبرني ما المنصات التي تريدني أن أركز عليها أولاً (Android / iOS / Windows / macOS / Linux).