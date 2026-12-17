# 🚀 Hướng Dẫn Tự Đưa Web Lên Mạng & Kết Nối Database (Miễn Phí 100%)

Toàn bộ mã nguồn trong thư mục `C:\Users\HP\Documents\HocTiengAnhIT` đã được viết sẵn để kết nối với **Supabase Cloud Database** (lưu tài khoản, đồng bộ đa thiết bị, bảng xếp hạng XP) và đưa lên **Netlify** lấy đường link `https://...` công khai.

Bạn chỉ cần làm đúng **3 bước (khoảng 5 phút)** dưới đây:

---

## BƯỚC 1: Tạo Database Miễn Phí Trên Supabase (2 phút)

1. Mở trình duyệt vào trang: **https://supabase.com** -> Bấm **Start your project** (đăng nhập nhanh bằng tài khoản GitHub hoặc Email).
2. Bấm **New Project**:
   - **Name:** `sakura-flash`
   - **Database Password:** Tự đặt một mật khẩu bất kỳ.
   - **Region:** Chọn `Singapore` hoặc `Tokyo` (cho tốc độ ở Việt Nam nhanh nhất) -> Bấm **Create new project** và chờ khoảng 40 giây để hệ thống khởi tạo.
3. **Chạy lệnh tạo bảng Database:**
   - Ở thanh menu bên trái của Supabase, bấm vào biểu tượng **SQL Editor** -> Bấm **+ New query**.
   - Mở file `supabase_setup.sql` trong thư mục `Documents\HocTiengAnhIT` của bạn (bằng Notepad hoặc VS Code), **Copy toàn bộ nội dung** dán vào ô SQL Editor trên Supabase rồi bấm nút **Run** (góc dưới bên phải).
   - Hiện chữ `Success. No rows returned` là Database & hệ thống phân quyền bảo mật RLS đã tạo xong!
4. *(Khuyên bật để người mới đăng ký vào học ngay không cần chờ check mail):*
   - Ở menu trái Supabase, vào **Authentication** -> **Providers** -> Bấm vào **Email**.
   - Tắt công tắc **Confirm email** đi rồi bấm **Save**.

---

## BƯỚC 2: Dán Khóa Kết Nối Vào File `supabase-config.js` (1 phút)

1. Vẫn trên trang Supabase của bạn, bấm vào **Project Settings** (biểu tượng bánh răng ở cuối cột menu trái).
2. Chọn mục **Data API** (hoặc **API Keys**):
   - Copy dòng **Project URL** (có dạng `https://xxxxxxxxxxxx.supabase.co`).
   - Copy dòng khóa công khai **`anon` / `publishable` key** *(Lưu ý: CHỈ copy khóa `anon` / `publishable`, tuyệt đối KHÔNG dùng khóa `service_role` / `secret`)*.
3. Mở file **`supabase-config.js`** trong thư mục `C:\Users\HP\Documents\HocTiengAnhIT` bằng Notepad hoặc VS Code, thay vào 2 dòng như sau rồi bấm **Save (Ctrl + S)**:

```javascript
window.SUPABASE_CONFIG = {
  url: "https://xxxxxxxxxxxx.supabase.co",
  anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
};
```

> **Kiểm tra thử ngay trên máy:** Mở file `index.html` lên trình duyệt -> Bấm nút **Đăng nhập / Đăng ký** ở góc trên bên phải. Nếu thấy dòng chữ **`☁️ Đã kết nối Supabase Cloud Database!`** là bạn đã nối Database thành công 100%!

---

## BƯỚC 3: Đưa Lên Netlify Để Lấy Đường Link Công Khai Cho Mọi Người (2 phút)

Bạn có 2 cách (chọn 1 trong 2):

### Cách A — Nhanh nhất (Kéo & Thả thư mục, không cần biết Git):
1. Truy cập **https://app.netlify.com** và đăng ký/đăng nhập tài khoản miễn phí.
2. Mở trang kéo thả trực tiếp tại: **https://app.netlify.com/drop** *(hoặc ở màn hình Sites bấm **Add new site -> Deploy manually**)*.
3. Mở File Explorer trên máy tính, **kéo nguyên cả thư mục `HocTiengAnhIT`** (trong `Documents`) thả vào vòng tròn trên trang web Netlify!
4. Chỉ sau **5 giây**, Netlify sẽ cấp ngay cho bạn một đường link công khai có sẵn `https://`!
5. **Đổi tên đường link cho đẹp:** Trên trang quản lý site vừa tạo của Netlify, vào **Site configuration** -> **Change site name** -> Gõ tên bạn thích (ví dụ `sakura-flash-english`) -> Đường link chính thức của bạn sẽ là:
   **`https://sakura-flash-english.netlify.app`** 🌸

*(Mỗi khi bạn sửa thêm nội dung mới trên máy, chỉ cần vào tab **Deploys** trên Netlify rồi kéo thả lại thư mục `HocTiengAnhIT` lên để cập nhật bản mới).*

### Cách B — Chuyên nghiệp chuẩn Kỹ sư Phần mềm (Qua GitHub):
1. Đưa thư mục `HocTiengAnhIT` lên một Repository trên GitHub của bạn (mình đã tạo sẵn `.gitignore` chặn thư mục `.netlify` và `netlify.toml` cấu hình chuẩn cho bạn).
2. Trên Netlify bấm **Add new site -> Import an existing project -> GitHub** và chọn Repo đó. Từ nay mỗi lần bạn `git push`, trang web sẽ tự động cập nhật!
