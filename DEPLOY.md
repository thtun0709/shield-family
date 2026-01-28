# Deploy Shield Family App FrontEnd lên Vercel

## 🚀 Cách 1: Deploy qua Vercel CLI (Nhanh nhất)

### Bước 1: Cài Vercel CLI
```bash
npm install -g vercel
```

### Bước 2: Login vào Vercel
```bash
vercel login
```

### Bước 3: Deploy
```bash
# Di chuyển vào folder FrontEnd
cd "E:\ki7\EXE101\Shield Family App\FrontEnd"

# Deploy production
vercel --prod
```

Vercel sẽ tự động:
- ✅ Detect Vite project
- ✅ Build project
- ✅ Deploy lên domain
- ✅ Tự động setup HTTPS

---

## 🌐 Cách 2: Deploy qua Vercel Dashboard (Khuyên dùng)

### Bước 1: Push code lên GitHub

```bash
# Tạo repo mới trên GitHub: shield-family-app

# Trong folder FrontEnd
cd "E:\ki7\EXE101\Shield Family App\FrontEnd"
git init
git add .
git commit -m "Initial commit: Shield Family App Frontend"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/shield-family-app.git
git push -u origin main
```

### Bước 2: Import project vào Vercel

1. Truy cập: https://vercel.com
2. Click **"Add New"** → **"Project"**
3. Import GitHub repository: `shield-family-app`
4. Vercel sẽ tự động detect Vite
5. Click **"Deploy"**

### Cấu hình Build Settings (Vercel tự động detect):
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`

---

## ⚙️ Environment Variables (Nếu cần)

Nếu app cần kết nối Backend API:

1. Vào **Project Settings** → **Environment Variables**
2. Thêm:
```
VITE_API_URL=https://your-backend-api.com/api
```

3. Redeploy

---

## 🔄 Auto Deploy

Mỗi lần push code lên GitHub branch `main`:
- ✅ Vercel tự động build
- ✅ Tự động deploy
- ✅ Preview deploy cho Pull Requests

---

## 📱 Custom Domain (Optional)

1. Vào **Project Settings** → **Domains**
2. Add custom domain: `shieldfamily.com`
3. Update DNS records theo hướng dẫn

---

## 🐛 Troubleshooting

### Lỗi build:
```bash
# Test build locally trước
npm run build
```

### Xem logs:
- Vào **Deployments** → Click vào deployment → Xem **Build Logs**

### Clear cache và rebuild:
- Click **Redeploy** → Check **"Use existing Build Cache"** (uncheck)

---

## 📊 Sau khi Deploy

App sẽ có URL dạng:
```
https://shield-family-app-xxx.vercel.app
```

Hoặc custom domain:
```
https://shieldfamily.com
```

---

## 🔗 Links hữu ích

- Vercel Dashboard: https://vercel.com/dashboard
- Vercel Docs: https://vercel.com/docs
- Vite + Vercel: https://vercel.com/guides/deploying-vite
