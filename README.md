# Todo App (React + TypeScript + Redux Toolkit)

این پروژه برای تسک فنی شرکت پیاده‌سازی شده و یک Todo App با رابط فارسی، مدیریت وضعیت با Redux، و استایل‌دهی با Styled-components است.

## تکنولوژی‌ها

- React 19
- TypeScript
- Redux Toolkit + React Redux
- Styled-components
- Vite
- JSON Server (Fake API)
- Vite PWA Plugin

## قابلیت‌های فعلی

- دریافت لیست تسک‌ها از API محلی (`http://localhost:3001/tasks`)
- افزودن تسک جدید
- ویرایش عنوان تسک
- تغییر وضعیت تسک (`pending/completed`)
- حذف تسک
- گروه‌بندی تسک‌ها بر اساس وضعیت با تابع `groupByStatus`
- نمایش وضعیت لودینگ، خطا، و empty state
- طراحی کاملاً کامپوننت‌محور با Styled-components

## نحوه اجرا

### پیش‌نیاز

- Node.js 18 یا بالاتر
- npm

### مراحل

```bash
npm install
npm run dev
```

اسکریپت `dev` به صورت همزمان این دو سرویس را بالا می‌آورد:

- فرانت‌اند Vite روی `http://localhost:5173`
- JSON Server روی `http://localhost:3001`

## اسکریپت‌ها

```bash
npm run dev      # اجرای همزمان فرانت و fake API
npm run build    # بیلد production
npm run preview  # پیش‌نمایش بیلد
npm run lint     # بررسی lint
```

## ساختار پروژه

```text
src/
  app/
    store.ts
  components/
    AddTask/
    TaskItem/
    TaskList/
  features/
    tasks/
      tasksSlice.ts
  styles/
    GlobalStyles.ts
  types/
    index.ts
  utils/
    groupByStatus.ts
  App.tsx
  main.tsx
db.json
```

## توضیح معماری

- `src/features/tasks/tasksSlice.ts`: مدیریت state تسک‌ها، شامل reducers:
  - `addTask`
  - `editTask`
  - `toggleTask`
  - `removeTask`
  - و async thunk: `fetchTasks`
- `src/utils/groupByStatus.ts`: گروه‌بندی آرایه تسک‌ها به `pending` و `completed`
- `src/components/TaskList/TaskList.tsx`: نمایش لیست گروه‌بندی‌شده و شمارنده هر بخش
- `src/components/TaskItem/TaskItem.tsx`: نمایش آیتم، تغییر وضعیت، ویرایش و حذف
- `src/components/AddTask/AddTask.tsx`: ورودی افزودن تسک جدید
- `src/App.tsx`: اتصال جریان داده بین Redux و UI + مدیریت وضعیت‌های صفحه

## تطابق با تسک شرکت

- بخش `groupByStatus`: انجام شده
- بخش `TaskList` با تایپ TypeScript و Styled-components: انجام شده
- بخش `tasksSlice` شامل state/reducers/thunk: انجام شده
- ترکیب نهایی با `useEffect` + Redux + فرم افزودن: انجام شده

توجه: در پیاده‌سازی فعلی، داده از Fake API محلی (`db.json`) خوانده می‌شود نه `jsonplaceholder`.
