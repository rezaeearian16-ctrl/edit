# سرور اختصاصی «ستاد جنگ ۱۹۳۹» (Setad Jang 1939 — Production Backend v311)

سرور کامل، سریع، امن و آمادهٔ انتشار برای بازی **ستاد جنگ ۱۹۳۹** ساخته‌شده با **Node.js (نسخه ۲۲.۵ به بالا / ۲۴)**، پایگاه دادهٔ **SQLite در حالت WAL** (بدون نیاز به نصب کامپایلر C++ یا `node-gyp`)، **WebSocket استاندارد RFC-6455** و موتور **ضدتقلب (Anti-Cheat)** سمت سرور.

---

## امکانات کلیدی سرور

1. **اجرای فوری بدون وابستگی پیچیده (Zero Native Build Issues)**:
   - استفاده از `node:sqlite` (حالت پرسرعت `WAL`)، `node:http`، `node:crypto` و `node:zlib` داخلی Node.js.
   - سرو مستقیم فایل بازی `public/index.html` (`setad-jang-1939-v311.html`) با کش **Gzip** و **ETag** (کاهش حجم انتقال بازی به حدود ۳.۵ مگابایت).
   - اتصال خودکار کلاینت به `SETAD_API` و `SETAD_WS` بدون نیاز به هیچ تنظیم دستی.

2. **سیستم ورود کامل + ورود مهمان با نام فرمانده + فیلتر جامع کلمات رکیک**:
   - `POST /api/auth/guest`: ورود فوری مهمان تنها با انتخاب نام فرمانده (نمایش مستقیم کنار قاب پروفایل).
   - `POST /api/auth/register` / `POST /api/auth/login` / `POST /api/auth/logout` / `GET /api/me`
   - `POST /api/auth/otp/send` و `POST /api/auth/otp/verify` (ورود با شماره موبایل و کد ۵ رقمی).
   - `POST /api/profile/name`: تغییر نام فرمانده با فیلتر ضد فحش فارسی، فینگلیش، انگلیسی و کاراکترهای دورزننده (نیم‌فاصله، حروف عربی، تکرار حروف، لییت‌اسپیک).

3. **موتور ضدتقلب (Anti-Cheat) و اقتصاد سمت سرور**:
   - **بررسی هوشمند ذخیره‌های ابری (`PUT /api/save/local`)**: تشخیص دستکاری شمش طلا، تجربه (XP)، کلید صندوق و سطح بتل‌پس؛ در صورت تشخیص تقلب، امتیاز اعتماد (`trust_score`) کاهش می‌یابد، گزارش در `audit_logs` ثبت می‌شود و سرور با کد `409` نسخهٔ سالم قبلی را برمی‌گرداند تا کلاینت به‌طور خودکار بازیابی شود.
   - **مسدودسازی خودکار متقلبین تکرارکننده** (وقتی `trust_score <= 20`).
   - **باز کردن صندوق با CSPRNG سمت سرور (`POST /api/chests/open`)**: بدون دراپ شمش طلا (`bars: 0`) و با تضمین عدم تکرار کارت‌های نرماندی تا تکمیل مجموعه.
   - **دریافت جوایز بتل‌پس (`POST /api/bp/claim`) و روزانه (`POST /api/daily/claim`)**: با ساعت رسمی سرور (تهران) و قفل جلوگیری از دریافت تکراری.
   - **نبردهای امضاشده (`POST /api/match/start` و `POST /api/match/finish`)**: اعتبارسنجی توکن HMAC و تشخیص اسپیدهک (پیروزی غیرطبیعی در چند ثانیه).

4. **سرور آنلاین WebSocket (`/ws`)**:
   - سازگار ۱۰۰٪ با پروتکل `serverLayer()` داخل بازی (`auth`, `get`, `set`, `update`, `del`, `list`, `watch`, `unwatch`, `join`, `leave`, `emit`, `presence`).
   - فیلتر خودکار کلمات رکیک در پیام‌های چت آنلاین + محدودیت ضداسپم (Anti-Flood).

5. **پنل API مدیریت و مانیتورینگ (با هدر `X-Admin-Key`)**:
   - `GET /api/admin/overview` — آمار لحظه‌ای کاربران، نبردها، آنلاین‌ها و هشدارهای ضدتقلب
   - `GET /api/admin/users` — فهرست بازیکنان و امتیاز اعتماد
   - `GET /api/admin/flags` — گزارش‌های تخلف و تلاش‌های دستکاری
   - `POST /api/admin/ban` و `POST /api/admin/unban` — مسدودسازی و رفع مسدودیت فوری + ابطال نشست‌ها

---

## اجرای فوری روی سیستم شخصی (لوکال)

```bash
cd setad-jang-1939-server
cp .env.example .env
node server.js
```

سپس مرورگر را باز کرده و به آدرس زیر بروید:
- بازی: `http://localhost:3000/`
- وضعیت سرور: `http://localhost:3000/api/health`

اجرای تست‌های خودکار کامل (E2E):
```bash
npm test
```

---

## نصب خودکار روی VPS فقط با آی‌پی (بدون دامنه — Ubuntu / Debian)

بدون نیاز به خرید دامنه، سرور روی **پورت ۸۰** بالا می‌آید و بازیکنان مستقیماً با وارد کردن `http://YOUR_IP/` وارد بازی می‌شوند (پشتیبانی کامل از WebSocket و ذخیره ابری روی همان آی‌پی).

### روش اول (ساده‌ترین راه — یک دستور از ویندوز خودتان)

در کامپیوتر ویندوزی خود، PowerShell را باز کرده و دستور زیر را بزنید (به‌جای `1.2.3.4` آی‌پی VPS خود را بگذارید):

```powershell
cd C:\Users\KucholTAK\.gemini\antigravity\scratch\setad-jang-1939-server
.\upload-to-vps.ps1 -ServerIp 1.2.3.4
```

*(اگر نام کاربری VPS شما `root` نیست یا پورت SSH غیر از ۲۲ است: `.\upload-to-vps.ps1 -ServerIp 1.2.3.4 -User ubuntu -Port 2222`)*

این اسکریپت به‌طور خودکار فایل سرور را آپلود کرده و روی VPS کارهای زیر را انجام می‌دهد:
1. آپدیت کامل سیستم‌عامل (`apt update && apt upgrade`)
2. نصب خودکار **Node.js 24 LTS** (با پشتیبانی داخلی SQLite WAL)
3. نصب **PM2** و تنظیم اجرای دائمی پس از ری‌استارت سرور
4. ساخت خودکار کلیدهای امنیتی `JWT_SECRET` و `ADMIN_KEY` در `.env`
5. اجرای هر ۱۳ تست خودکار سرور جهت اطمینان از سلامت کامل
6. تنظیم **Nginx روی پورت ۸۰ برای آی‌پی خام** به‌همراه پروکسی کامل `/ws` (WebSocket)

### روش دوم (نصب دستی مستقیم داخل ترمینال VPS)

اگر فایل `setad-jang-1939-server-v311.zip` را با پنل سرور یا FileZilla در مسیر `/opt/` آپلود کرده‌اید، داخل SSH سرور بزنید:

```bash
sudo apt-get update -y && sudo apt-get install -y unzip
sudo unzip -o /opt/setad-jang-1939-server-v311.zip -d /opt/
sudo bash /opt/setad-jang-1939-server/install-vps.sh
```

### آپدیت سریع بازی در نسخه‌های بعدی (بدون پاک شدن اطلاعات بازیکنان)

```powershell
.\update-game-on-vps.ps1 -ServerIp 1.2.3.4 -HtmlFile "مسیر-فایل-جدید.html"
```

### اگر VPS شما ویندوز سرور (Windows Server) است:

1. نسخهٔ **Node.js 24 LTS** را از `nodejs.org` روی VPS نصب کنید.
2. پوشهٔ `setad-jang-1939-server` را روی سرور کپی کرده، فایل `.env.example` را به `.env` تغییر نام دهید و داخل آن `PORT=80` و `HOST=0.0.0.0` بگذارید.
3. در PowerShell (با دسترسی Administrator) بزنید:
```powershell
New-NetFirewallRule -DisplayName "Setad Jang 1939 HTTP" -Direction Inbound -Protocol TCP -LocalPort 80 -Action Allow
npm install -g pm2
cd C:\setad-jang-1939-server
pm2 start server.js --name setad-jang-1939
pm2 save
```
سپس بازی از طریق `http://YOUR_IP/` در دسترس خواهد بود.

---

## راه‌اندازی دستی روی VPS لینوکس (در صورت تمایل به تنظیم دامنه و HTTPS در آینده)

1. **نصب Node.js 24 و PM2**:
```bash
curl -fsSL https://deb.nodesource.com/setup_24.x | sudo -E bash -
sudo apt-get install -y nodejs
sudo npm install -g pm2
```

2. **پیکربندی `.env` در سرور واقعی**:
```env
PORT=3000
HOST=127.0.0.1
NODE_ENV=production
JWT_SECRET=یک-رشته-تصادفی-۶۴-کاراکتری-بسیار-قوی
ADMIN_KEY=یک-کلید-مدیریت-بسیار-قوی
ALLOW_DEMO_OTP=false
ALLOWED_ORIGINS=https://your-domain.com
```

3. **اجرای دائمی با PM2**:
```bash
pm2 start server.js --name setad-jang-1939
pm2 save
pm2 startup
```

4. **تنظیم Nginx با پشتیبانی کامل WebSocket و SSL (Certbot)**:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    client_max_body_size 5M;

    location /ws {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_read_timeout 86400;
    }

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```
سپس فعال‌سازی HTTPS رایگان:
```bash
sudo certbot --nginx -d your-domain.com
```
