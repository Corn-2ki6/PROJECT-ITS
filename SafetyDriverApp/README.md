# SafetyDriverApp (App V1)

Ứng dụng di động React Native + TypeScript + Expo cho dự án SafetyDriver (TV3).

## Cài đặt & chạy thử bằng Expo Go
1. Vào thư mục app và cài thư viện: `cd SafetyDriverApp && npm install`
2. Đăng nhập Expo CLI trùng tài khoản trên Expo Go: `npx expo login`
3. Chạy server bằng tunnel: `npx expo start --tunnel`
   *(Nếu terminal đang ở `development build`, bấm phím `s` để chuyển sang `Expo Go` rồi quét QR).*

## Lưu ý về build & quyền camera
- Quyền camera đã khai báo qua plugin `expo-camera` trong `app.json`.
- Build độc lập ngoài Expo Go có thể dùng Expo EAS Build, hoặc `npx expo run:android` / Xcode trên macOS (iOS).
- Trạng thái AI và FPS trên màn `Monitoring` hiện là dữ liệu mô phỏng (chờ ghép module camera/AI từ TV2).