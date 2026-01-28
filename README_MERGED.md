# Parental Shield - Unified App

Ứng dụng bảo vệ trẻ em trên môi trường số, gộp chung 2 chế độ: **Trẻ em** và **Phụ huynh** trong cùng 1 app.

## 🎯 Tính năng chính

### Chế độ Trẻ em (Kid Mode)
- ✅ Theo dõi thời gian sử dụng màn hình
- ✅ Xem danh sách ứng dụng được phép
- ✅ Đếm ngược thời gian sử dụng
- ✅ Ghép nối thiết bị với phụ huynh
- ✅ Giao diện thân thiện, đầy màu sắc

### Chế độ Phụ huynh (Parent Mode)
- ✅ Dashboard tổng quan với biểu đồ
- ✅ Giám sát hoạt động chi tiết
- ✅ Quản lý thiết bị của con
- ✅ Duyệt yêu cầu truy cập từ con
- ✅ Cấu hình bảo vệ và giới hạn

## 🔐 Chuyển đổi chế độ

### Từ Kid → Parent Mode
1. Nhấn nút "Chế độ PH" trên bottom navigation (Kid mode)
2. Hoặc nhấn "Chế độ: Trẻ em" trên navbar (Parent mode)
3. Nhập mã PIN (mặc định: **1234**)
4. Chuyển sang Parent mode thành công

### Từ Parent → Kid Mode
1. Nhấn "Chế độ: Phụ huynh" trên navbar
2. Xác nhận chuyển về Kid mode
3. Không cần PIN khi chuyển về Kid mode

## 🚀 Cài đặt và chạy

```bash
# Cài đặt dependencies
npm install
# hoặc
bun install

# Chạy development server
npm run dev
# hoặc
bun dev

# Build cho production
npm run build
# hoặc
bun run build
```

## 📱 Đăng nhập

### Chế độ Trẻ em
- Chọn tab "Trẻ em"
- Nhập số điện thoại
- Đăng nhập vào giao diện Kid mode

### Chế độ Phụ huynh
- Chọn tab "Phụ huynh"
- Nhập email và mật khẩu
- Đăng nhập vào giao diện Parent mode

## 🗂️ Cấu trúc thư mục

```
src/
├── components/
│   ├── layout/
│   │   ├── ParentLayout.tsx       # Layout cho Parent mode
│   │   ├── ParentNavbar.tsx       # Navbar với role switcher
│   │   └── ParentSidebar.tsx      # Sidebar navigation
│   ├── BottomNav.tsx              # Bottom nav cho Kid mode
│   ├── Home.tsx                   # Kid home page
│   ├── Login.tsx                  # Login với role selection
│   ├── RoleSwitchDialog.tsx       # Dialog chuyển role
│   └── ui/                        # Shadcn UI components
├── contexts/
│   ├── AuthContext.tsx            # Authentication state
│   └── RoleContext.tsx            # Role management (parent/kid)
├── pages/
│   ├── parent/
│   │   ├── ParentDashboard.tsx    # Parent dashboard
│   │   ├── ParentActivity.tsx     # Activity monitoring
│   │   ├── ParentDevices.tsx      # Device management
│   │   ├── ParentAccessRequests.tsx # Access requests
│   │   └── ParentSettings.tsx     # Settings & config
│   └── NotFound.tsx
└── App.tsx                        # Main app with routing
```

## 🛣️ Routes

### Kid Routes
- `/home` - Trang chủ trẻ em
- `/profile` - Thông tin cá nhân
- `/pairing` - Ghép nối thiết bị
- `/blocked` - Trang bị chặn

### Parent Routes
- `/parent/dashboard` - Tổng quan
- `/parent/activity` - Hoạt động
- `/parent/devices` - Thiết bị
- `/parent/access-requests` - Duyệt quyền
- `/parent/settings` - Cấu hình

## 🎨 Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Routing**: React Router v6
- **UI Library**: Shadcn/ui + Radix UI
- **Styling**: TailwindCSS
- **Charts**: Recharts
- **State Management**: React Context API
- **Forms**: React Hook Form + Zod

## 🔒 Security

- PIN-protected role switching
- Session persistence với localStorage
- Protected routes với authentication check
- Auto-lock về kid mode sau timeout (planned)

## 📝 Lưu ý

- Mã PIN mặc định: `1234` (nên thay đổi trong production)
- Chuyển từ Parent → Kid không cần PIN
- Chuyển từ Kid → Parent bắt buộc phải nhập PIN
- Session được lưu trong localStorage

## 🚢 Deployment

App này được thiết kế để dễ dàng chuyển đổi thành:
- **Mobile App**: React Native / Flutter
- **Desktop App**: Tauri / Electron
- **Web App**: Deploy lên Vercel / Netlify

## 👨‍💻 Development

### Thêm tính năng mới

1. **Kid feature**: Thêm vào `src/components/` và route vào `/` paths
2. **Parent feature**: Thêm vào `src/pages/parent/` và route vào `/parent/` paths
3. **Shared logic**: Thêm vào `src/contexts/` hoặc `src/hooks/`

### Customize UI

- Colors: Sửa trong `tailwind.config.ts`
- Components: Sửa trong `src/components/ui/`
- Layouts: Sửa trong `src/components/layout/`

---

**Made with ❤️ for safer digital parenting**
