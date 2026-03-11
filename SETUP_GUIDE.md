# 🛠️ Setup & Deployment Guide | دليل الإعداد والتشغيل

This guide provides step-by-step instructions to get the portfolio project up and running on your local machine and how to deploy it to production.

يقدم هذا الدليل تعليمات خطوة بخطوة لتشغيل مشروع معرض الأعمال على جهازك المحلي وكيفية رفعه للإنتاج.

---

## 📋 Prerequisites | المتطلبات الأساسية

Before you begin, ensure you have the following installed:
تأكد من تثبيت الأدوات التالية قبل البدء:

- **Node.js** (v18.0.0 or higher)
- **npm** (Node Package Manager)
- **Git** (Optional, for cloning)

---

## 💻 Local Setup | الإعداد المحلي

### 1. Clone the Repository | استنساخ المستودع
```bash
git clone <repository-url>
cd portfolio
```

### 2. Install Dependencies | تثبيت المكتبات
```bash
npm install
```

### 3. Run Development Server | تشغيل خادم التطوير
```bash
npm run dev
```
> The application will be available at `http://localhost:5173`.
> سيكون التطبيق متاحاً على الرابط المذكور أعلاه.

---

## 🏗️ Production Build | بناء نسخة الإنتاج

To create an optimized production build, run:
لإنشاء نسخة محسنة للإنتاج، قم بتشغيل:

```bash
npm run build
```
This will generate a `dist/` folder containing the static files for deployment.
سيؤدي ذلك إلى إنشاء مجلد `dist/` الذي يحتوي على الملفات الثابتة الجاهزة للرفع.

---

## 🚀 Deployment | النشر

The project is built with Vite and can be easily deployed to various platforms:
يمكن نشر المشروع بسهولة على عدة منصات:

### Vercel / Netlify (Recommended)
1. Push your code to GitHub.
2. Connect your repository to Vercel or Netlify.
3. The platform will automatically detect the Vite build settings and deploy.

### GitHub Pages
1. Install the `gh-pages` package: `npm install gh-pages --save-dev`.
2. Update `vite.config.js` with your base path.
3. Run `npm run build` and follow GitHub Pages instructions.

---

## 🔧 Maintenance | الصيانة

### Updating Content | تحديث المحتوى
To add a new project or update your skills:
لإضافة مشروع جديد أو تحديث مهاراتك:

1. Open `src/data/projects.js`.
2. Add a new object to the `projects` array with the required fields (Arabic and English).
3. Save the file; HMR (Hot Module Replacement) will update the UI immediately during development.

---

## 🐞 Troubleshooting | حل المشاكل
- **Node Modules Issues**: Delete `node_modules` and `package-lock.json`, then run `npm install` again.
- **Vite Cache**: If changes are not reflecting, try `npm run dev -- --force`.
