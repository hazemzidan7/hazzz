# تشغيل صفحة التقديم (حوالي ربع ساعة)

## 1. الـ Google Sheet
1. افتح https://sheets.new وسمّيه "طلبات التقديم".
2. من Extensions اختار Apps Script.
3. امسح الموجود، والصق محتوى `apps-script.gs`، واحفظ.
4. Deploy ثم New deployment، والنوع Web app.
5. Execute as: **Me**. Who has access: **Anyone**. (ده بيخلي أي حد يبعت طلب، مش يشوف الشيت.)
6. وافق على الصلاحيات وانسخ رابط الـ Web app (آخره `/exec`).

## 2. اربط الصفحة
في `index.html` الصق الرابط بين علامتي التنصيص في السطر `const SCRIPT_URL = "";`

## 3. ارفع على Vercel
1. في vercel.com اختار Add New ثم Project، واربط الـ repo.
2. خلي Root Directory = `recruit-landing`، وFramework = Other.
3. اختار الـ branch اللي فيه الفولدر، ودوس Deploy.

بديل: Cloudflare Pages بنفس الإعدادات.

## 4. اختبر
قدّم طلب تجريبي من موبايلك واتأكد إنه ظهر في تاب Applications، وبعدين امسح الصف.
