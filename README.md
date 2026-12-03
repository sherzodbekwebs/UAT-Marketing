# UzAuto TRAILER marketing markazi

React + Vite’da tayyorlangan, Vercel’ga joylash mumkin bo‘lgan marketing sahifasi.

## Ishga tushirish

**`index.html` faylini ikki marta bosib ochmang.** React/Vite appni server orqali ishlatish kerak.

Windows’da papkadagi `start-app.bat` faylini ikki marta bosing. Terminal ochilib, brauzerda appni ishga tushiradi. Terminal oynasini appdan foydalanayotgan paytda yopmang.

Yoki terminalda:

```bash
npm install
npm run dev
```

## Mahsulot varaqalari

13 ta PDF `public/catalogs/` ichida, ularning birinchi sahifalari `public/catalog-previews/` ichida. Kartadagi muqovani bosganda PDF sayt ichidagi oynada ochiladi. Yangi varaqa qo‘shish uchun PDF va birinchi sahifa rasmini shu papkalarga joylab, `src/App.jsx` dagi `leaflets` ro‘yxatiga kiriting.

## Vercel’ga joylash

GitHub repozitoriyga push qiling va Vercel’da **New Project** orqali import qiling. Vite sozlamalari:

- Build command: `npm run build`
- Output directory: `dist`

`package.json` kerakli skriptlarni allaqachon o‘z ichiga oladi.
