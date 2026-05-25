# 🚗 Oussama Rent Car — موقع تأجير سيارات فاخرة

موقع متكامل لتأجير السيارات الفاخرة في الجزائر مع لوحة تحكم إدارية كاملة.

---

## 🗂️ هيكل الملفات

```
oussama-rent-car/
├── index.html              ← الموقع الرئيسي
├── dashboard.html          ← لوحة التحكم
├── login.html              ← صفحة الدخول
├── style.css               ← تصميم الموقع
├── dash.css                ← تصميم لوحة التحكم
├── script.js               ← JavaScript الموقع
├── script_update.js        ← مزامنة البيانات
├── dash.js                 ← JavaScript لوحة التحكم
├── supabase.js             ← قاعدة البيانات (Supabase)
├── cloudinary-uploader.js  ← رفع الصور (Cloudinary)
├── admin-check.js          ← التحقق من الجلسة
├── database.sql            ← SQL لإنشاء قاعدة البيانات
├── netlify.toml            ← إعداد Netlify
├── .gitignore              ← ملفات مستثناة من Git
└── README.md               ← هذا الملف
```

---

## 🚀 خطوات النشر

### 1. إنشاء قاعدة البيانات (Supabase)

1. اذهب إلى [supabase.com](https://supabase.com) → Sign Up مجاناً
2. أنشئ مشروع جديد (New Project)
3. اذهب إلى **SQL Editor** وانسخ محتوى `database.sql` كاملاً وشغّله
4. اذهب إلى **Settings → API** وانسخ:
   - `Project URL` → ضعه في `supabase.js` في `SUPABASE_URL`
   - `anon public` key → ضعه في `supabase.js` في `SUPABASE_ANON`

### 2. إعداد رفع الصور (Cloudinary)

1. اذهب إلى [cloudinary.com](https://cloudinary.com) → Sign Up مجاناً
2. من Dashboard انسخ **Cloud Name**
3. اذهب إلى Settings → Upload → **Add upload preset** → اختر `Unsigned` → احفظ
4. من لوحة التحكم: الإعدادات → إعداد Cloudinary → أدخل البيانات

**أو** ضعها مباشرة في `cloudinary-uploader.js`:
```js
const CLOUDINARY_CONFIG = {
  cloudName:    'اسم_السحابة',
  uploadPreset: 'اسم_الـ_preset'
};
```

### 3. رفع على GitHub

```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/USERNAME/oussama-rent-car.git
git push -u origin main
```

### 4. نشر على Netlify

1. اذهب إلى [netlify.com](https://netlify.com) → Sign Up
2. **New site from Git** → اختر GitHub → اختر الـ repository
3. Build settings: اتركها فارغة (Static site)
4. **Deploy site** → ستحصل على رابط مثل `oussama-rent-car.netlify.app`

**أو بالسحب والإفلات:**
اسحب مجلد المشروع إلى [app.netlify.com/drop](https://app.netlify.com/drop)

---

## 🔐 بيانات الدخول

| المستخدم  | كلمة المرور  | الصلاحية |
|-----------|-------------|---------|
| `admin`   | `Oussama2024@` | مسؤول كامل |
| `manager` | `Manager123!`  | مدير |
| `staff`   | `Staff2024#`   | موظف |

---

## 🛠️ التقنيات

- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Database:** Supabase (PostgreSQL) — مجاني
- **Image Storage:** Cloudinary — مجاني
- **Hosting:** Netlify — مجاني
- **Fonts:** Tajawal (Google Fonts)
- **Icons:** Font Awesome 6

---

## 📞 التواصل

- **هاتف:** +213 56 370 1707
- **واتساب:** [wa.me/213563701707](https://wa.me/213563701707)
- **إنستغرام:** [@oussama.rent.car](https://www.instagram.com/oussama.rent.car)
