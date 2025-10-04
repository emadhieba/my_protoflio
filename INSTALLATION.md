# تعليمات التثبيت والتشغيل

## 📋 المتطلبات الأساسية

### 1. تثبيت Node.js
- قم بتحميل Node.js من الموقع الرسمي: https://nodejs.org/
- اختر النسخة LTS (Long Term Support)
- قم بتثبيت Node.js على نظامك
- تأكد من التثبيت بنجاح عبر الأمر: `node --version`

### 2. تثبيت Angular CLI
```bash
npm install -g @angular/cli
```

## 🚀 تشغيل المشروع

### 1. تثبيت التبعيات
```bash
npm install
```

### 2. تشغيل خادم التطوير
```bash
npm start
```

### 3. فتح المتصفح
انتقل إلى: `http://localhost:4200`

## 🛠️ أوامر مفيدة

### بناء المشروع للإنتاج
```bash
npm run build
```

### تشغيل الاختبارات
```bash
npm test
```

### مراقبة التغييرات
```bash
npm run watch
```

## 📁 هيكل المشروع

```
my protoflio/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   └── home/
│   │   │       ├── hero-section/          ✅ مكتمل
│   │   │       ├── about-section/         ✅ مكتمل
│   │   │       ├── skills-section/        ✅ مكتمل
│   │   │       ├── projects-section/      ✅ مكتمل
│   │   │       ├── experience-section/    ✅ مكتمل
│   │   │       └── contact-section/       ✅ مكتمل
│   │   ├── models/                        ✅ مكتمل
│   │   ├── services/                      ✅ مكتمل
│   │   └── app.component.*                ✅ مكتمل
│   ├── assets/
│   │   ├── data/                          ✅ مكتمل
│   │   ├── img/                           ⚠️ يحتاج صور
│   │   └── css/                           ✅ مكتمل
│   ├── styles.scss                        ✅ مكتمل
│   ├── index.html                         ✅ مكتمل
│   ├── main.ts                            ✅ مكتمل
│   └── polyfills.ts                       ✅ مكتمل
├── angular.json                           ✅ مكتمل
├── package.json                           ✅ مكتمل
├── tsconfig.json                          ✅ مكتمل
├── README.md                              ✅ مكتمل
└── LICENSE                                ✅ مكتمل
```

## ⚠️ ملاحظات مهمة

### 1. الصور
- قم بإضافة صورك الشخصية في مجلد `src/assets/img/`
- الصور المطلوبة:
  - `profile.jpg` - صورتك الشخصية
  - `hero-bg.jpg` - صورة خلفية القسم الرئيسي
  - `project1.jpg`, `project2.jpg`, `project3.jpg` - صور المشاريع

### 2. الملف الشخصي
- قم بتحديث معلوماتك في `src/assets/data/info.json`
- أضف رابط CV الخاص بك
- حدث روابط التواصل الاجتماعي

### 3. التخصيص
- يمكنك تغيير الألوان في `src/styles.scss`
- يمكنك تعديل التصميم في ملفات `.scss` الخاصة بكل مكون

## 🔧 حل المشاكل الشائعة

### 1. خطأ "npm not found"
- تأكد من تثبيت Node.js
- أعد تشغيل Terminal
- تأكد من إضافة Node.js إلى PATH

### 2. خطأ في التبعيات
```bash
rm -rf node_modules package-lock.json
npm install
```

### 3. خطأ في البناء
```bash
ng build --verbose
```

## 📞 الدعم

إذا واجهت أي مشاكل:
- راجع رسائل الخطأ في Terminal
- تأكد من تثبيت جميع المتطلبات
- راجع ملف README.md للمزيد من المعلومات

---

**🎉 تهانينا! مشروع Portfolio الخاص بك جاهز للتشغيل والتخصيص!**
