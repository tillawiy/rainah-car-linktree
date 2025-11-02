# Rainah Car Linktree

موقع Linktree احترافي لشركة Rainah Car مع دعم اللغة العربية والإنجليزية وتأثيرات 3D تفاعلية.

## المميزات

- ✅ دعم اللغة العربية والإنجليزية مع التبديل السهل
- ✅ تصميم متجاوب (Responsive) يعمل على جميع الأجهزة
- ✅ دعم RTL للغة العربية
- ✅ تأثيرات 3D تفاعلية (نجوم متحركة)
- ✅ روابط سريعة للخدمات والاتصال
- ✅ تصميم عصري بألوان الشركة (أسود وذهبي #d8bb6f)

## التقنيات المستخدمة

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **React Three Fiber** (للتأثيرات 3D)
- **React Icons**

## التطوير

```bash
# تثبيت الحزم
npm install

# تشغيل خادم التطوير
npm run dev

# بناء للمنتج
npm run build

# تشغيل النسخة المبنية
npm start
```

افتح [http://localhost:3000](http://localhost:3000) في المتصفح.

## النشر على Vercel

### الطريقة 1: عبر GitHub (مُوصى بها)

1. ارفع الكود إلى مستودع GitHub
2. اذهب إلى [Vercel](https://vercel.com)
3. سجل الدخول أو أنشئ حساب جديد
4. اضغط على "New Project"
5. اختر المستودع الخاص بك
6. Vercel سيكتشف Next.js تلقائياً
7. اضغط "Deploy"

### الطريقة 2: عبر Vercel CLI

```bash
# تثبيت Vercel CLI
npm install -g vercel

# نشر المشروع
vercel

# للنشر الإنتاجي
vercel --prod
```

## الروابط المدمجة

- **الموقع الرئيسي**: https://rainah-car.vercel.app/
- **حجز موعد**: https://rainah-car.vercel.app/ar/booking
- **طلب قطع الغيار**: https://rainah-car.vercel.app/ar/parts
- **واتساب**: https://wa.me/201029969195
- **إنستغرام**: https://www.instagram.com/rainah_car/

## التخصيص

### تعديل الروابط

يمكن تعديل الروابط في ملف `app/page.tsx`:

```typescript
const mainWebsiteUrl = 'https://rainah-car.vercel.app/'
const bookingUrl = 'https://rainah-car.vercel.app/ar/booking'
const partsUrl = 'https://rainah-car.vercel.app/ar/parts'
```

### تعديل النصوص

يمكن تعديل النصوص في:
- `app/components/Header.tsx` - العنوان والبايو
- `app/page.tsx` - نصوص الأزرار

### تعديل الألوان

يمكن تعديل الألوان في:
- `tailwind.config.js` - الألوان الأساسية
- `app/globals.css` - المتغيرات العامة

## الملفات المهمة

- `app/page.tsx` - الصفحة الرئيسية
- `app/components/Header.tsx` - رأس الصفحة
- `app/components/LinkButton.tsx` - أزرار الروابط
- `app/components/Background3D.tsx` - تأثيرات الخلفية
- `app/contexts/LanguageContext.tsx` - إدارة اللغة
- `public/icon.png` - أيقونة الموقع (Favicon)

## الدعم

للمساعدة أو الاستفسارات، يرجى التواصل مع فريق التطوير.

---

جميع الحقوق محفوظة © 2025 Rainah Car
