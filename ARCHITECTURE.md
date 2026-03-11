# 🏗️ Technical Architecture | البنية الهندسية للنظام

This document provides a technical overview of how the portfolio project is built and managed.

يوفر هذا المستند نظرة عامة فنية حول كيفية بناء وإدارة مشروع معرض الأعمال.

---

## 🏗️ System Architecture | هيكلية النظام

The project follows a **Component-Based Architecture** using React. It is designed to be highly modular, allowing for easy updates and maintenance.

يتبع المشروع **هيكلية قائمة على المكونات** باستخدام React. تم تصميمه ليكون قابلاً للتوسع (Modular)، مما يسهل عمليات التحديث والصيانة.

### Component Map | خريطة المكونات

```mermaid
graph TD
    App[App.jsx] --> Nav[Navbar.jsx]
    App --> Hero[Hero.jsx]
    App --> About[About.jsx]
    App --> Skills[Skills.jsx]
    App --> Tech[Tech.jsx]
    App --> Port[Portfolio.jsx]
    App --> Contact[Contact.jsx]
    App --> Footer[Footer.jsx]
    
    Context[LanguageContext.jsx] -.-> App
    Data[data/projects.js] -.-> Port
    Trans[data/translations.js] -.-> Context
```

---

## 🌍 Multilingual Strategy | استراتيجية دعم اللغات

Instead of hardcoding text, the project uses a centralized translation system powered by **React Context API**.

بدلاً من كتابة النصوص مباشرة داخل الكود، يستخدم المشروع نظام ترجمة مركزي يعتمد على **React Context API**.

- **`LanguageContext.jsx`**: Manages the global state of the selected language (`ar` or `en`).
    - يدير الحالة العامة للغة المختارة.
- **`translations.js`**: Contains a JSON-like object with all site strings in both languages.
    - يحتوي على كائن (Object) يضم جميع النصوص باللغتين.
- **RTL Support**: The application dynamically switches the `dir` attribute on the root element based on the selected language.
    - يدعم اتجاه الكتابة (RTL) بشكل ديناميكي بناءً على اللغة.

---

## 📊 Data Management | إدارة البيانات

To keep the UI clean, project details and skill sets are externalized:

للحفاظ على نظافة كود الواجهة، تم فصل تفاصيل المشاريع والمهارات:

- **`projects.js`**: A centralized repository for all portfolio items, including titles, descriptions, and technology tags for both languages.
- **Benefits**:
    - Add/Edit projects without touching component code.
    - Simplified scalability for future works.

---

## 🎨 Design System | نظام التصميم

- **Modern Aesthetics**: Uses gradients, glassmorphism, and smooth animations.
- **Visual Feedback**: Interactive cards and hover effects using CSS modules or Tailwind.
- **Performance**: Assets are optimized and served through Vite's efficient build pipeline.

---

## 🛠️ Development Patterns | أنماط التطوير

- **SOLID Principles**: Components are kept small and focused on a single responsibility.
- **Clean Code**: Meaningful naming conventions and organized file structure.
- **Environment**: ESM (ECMAScript Modules) usage for modern browser compatibility.
