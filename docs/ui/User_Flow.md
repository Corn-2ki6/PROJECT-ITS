# Thiết kế luồng điều hướng & Giao diện (UI/UX) – SafetyDriver

## 1. Hệ thống thiết kế (Design System)
- **Màu sắc (Dark Mode cho Android & iOS):**
  - Nền chính (Background): `#0F172A`
  - Nền thẻ (Surface): `#1E293B`
  - An toàn / Đang giám sát: `#22C55E`
  - Cảnh báo nhẹ (mất mặt / lỗi camera): `#F59E0B`
  - Nguy hiểm (ngủ gật): `#EF4444`
  - Chữ chính: `#F8FAFC` | Chữ phụ: `#94A3B8`
- **Phông chữ:** `Inter` (Tiêu đề cảnh báo 28–32px Bold, Tiêu đề màn 22–24px Bold, Nội dung 14–16px Regular, Chú thích 12–13px).
- **Biểu tượng:** `@expo/vector-icons` (`MaterialCommunityIcons`).

## 2. Danh sách 6 màn hình trên Figma
1. **Trang chủ (Home):** Nút bắt đầu giám sát, thống kê nhanh trong ngày, Bottom Tab.
2. **Cấp quyền camera (Camera Permission):** Giải thích quyền camera trước và xử lý khi người dùng từ chối.
3. **Giám sát (Monitoring):** Khung camera trước, trạng thái nhận diện, chỉ số FPS mục tiêu (`30 FPS`), nút dừng.
4. **Cảnh báo (Alert):** Phủ viền đỏ, hiển thị lý do cụ thể (nhắm mắt / ngáp / gục đầu), nút tắt cảnh báo.
5. **Lịch sử (History):** Danh sách sự kiện cảnh báo đã lưu, bộ lọc theo thời gian.
6. **Cài đặt (Settings):** Bật/tắt âm thanh, rung, âm lượng và xem ngưỡng cảnh báo hiện hành.

- **Liên kết Figma:** (https://www.figma.com/design/H3J36SDk7dPUh9fEmNxNp4/SafetyDriver---UI?node-id=0-1&t=MZHEhSPulBa6O6ix-1)

## 3. Luồng điều hướng (User Flow)
- **Mở ứng dụng → Trang chủ**
  - Chuyển đổi qua lại giữa **Trang chủ**, **Lịch sử**, **Cài đặt** bằng Bottom Navigation Tab.
  - Nhấn **Bắt đầu giám sát**:
    - Chưa có quyền camera → **Cấp quyền camera** → Cho phép → **Giám sát**.
    - Đã từ chối quyền → Hiện hướng dẫn mở Cài đặt thiết bị.
    - Đã có quyền camera → Vào thẳng **Giám sát**.
- **Tại màn Giám sát:**
  - Nhấn **Dừng giám sát** → Quay về **Trang chủ**.
  - Nhận cảnh báo từ AI → Hiển thị màn/lớp phủ **Cảnh báo** kèm âm thanh & rung → Nhấn **Đã nhận cảnh báo** để quay lại **Giám sát**.

## 4. Quy ước trạng thái giao diện (Phối hợp TV2 & TV4)
Hệ thống nhận diện thống nhất mục tiêu **30 FPS**; ngưỡng **45 frame** cho nhắm mắt và ngáp, **60 frame** cho gục đầu.

| Trạng thái từ TV2/AI | Phản hồi trên UI (màu sắc & nội dung) | Âm thanh / Rung |
| :--- | :--- | :--- |
| `NORMAL` | Badge xanh lá `#22C55E`: "Đang giám sát – Tỉnh táo" | Không |
| `POTENTIAL` | Chỉ báo vàng “Đang theo dõi dấu hiệu” | Không |
| `LIMITED` | Nêu rõ vùng không đánh giá được | Không |
| `NO_FACE` | Banner vàng cam `#F59E0B`: "Không thấy khuôn mặt" | Không |
| `CAMERA_ERROR` | Banner vàng cam `#F59E0B`: "Lỗi camera – vui lòng kiểm tra lại" | Không |
| `ALERT_EYE` | Màn Cảnh báo đỏ `#EF4444`: "Cảnh báo: Nhắm mắt đủ 45 frame" | Có |
| `ALERT_YAWN` | Màn Cảnh báo đỏ `#EF4444`: "Cảnh báo: Ngáp đủ 45 frame" | Có |
| `ALERT_HEAD` | Màn Cảnh báo đỏ `#EF4444`: "Cảnh báo: Gục đầu đủ 60 frame" | Có |

## 5. Ánh xạ kết quả nhận diện sang giao diện

- Khi bắt đầu, hiển thị “Đang khởi động camera” cho `Waiting`. Khi nhận `Stopped`, đóng màn giám sát và trở về Trang chủ.
- Ánh xạ `Normal`, `Potential Drowsiness`, `Limited`, `Face Not Detected` lần lượt sang NORMAL, POTENTIAL, LIMITED, NO_FACE. Với `System Error`, hiển thị lỗi camera nếu biết nguyên nhân, nếu không thì báo “Giám sát bị gián đoạn” và cho phép thử lại hoặc dừng.
- Chỉ phát cảnh báo mới khi danh sách `alerts` có mã mới. EYE, YAWN và NOD tương ứng với ALERT_EYE, ALERT_YAWN và ALERT_HEAD. Phát ngay tại frame thứ 45, 45 và 60 tương ứng. Nếu nhiều mã cùng đến, hiển thị đủ lý do và phát một âm thanh chung. Rung theo cài đặt nếu được hỗ trợ.
- Khi `Drowsy` vẫn còn nhưng danh sách cảnh báo mới rỗng, giữ chỉ báo đỏ và không phát lại âm thanh. Xác nhận trên giao diện chỉ tắt cảnh báo hiện tại, không đặt lại bộ đếm AI.
