# Báo cáo tuần 1 — SafetyDriver

**Kỳ báo cáo:** 21–27/12/2026  
**Người tổng hợp:** TV5 — Quản lý dự án/kiến trúc ITS  
**Trạng thái:** Đang thực hiện; báo cáo giữa kỳ, chưa phải nghiệm thu cuối tuần.

## Mục tiêu tuần

Thống nhất yêu cầu, kiến trúc và công nghệ cho Android/iOS; mỗi thành viên ghi nhận sản phẩm và vướng mắc trên GitHub Issue để chuẩn bị phát triển mô-đun tuần 2.

## Quyết định và tiêu chí chung

- Mục tiêu 30 FPS; đây là mục tiêu đo, hiệu năng thực tế phụ thuộc thiết bị.
- Ba bộ đếm độc lập: nhắm mắt 45 frame, ngáp 45 frame, gục đầu 60 frame.
- Phát cảnh báo một lần ở frame chạm ngưỡng; chuỗi đứt/mất mặt/mất frame thì reset theo quy tắc SRS.
- Xử lý video trên thiết bị; không đưa video khuôn mặt lên Git.
- Sản phẩm chỉ là nguyên mẫu hỗ trợ cảnh báo, không điều khiển phương tiện.

## Tiến độ công việc

| Thành viên | Sản phẩm theo kế hoạch | Trạng thái theo board | Link/kết quả hoặc blocker |
|---|---|---|---|
| TV1 | Nghiên cứu AI, mã giả/lưu đồ | Ready | Chưa có sản phẩm được đính kèm |
| TV2 | Camera pipeline, database design | Ready | Chưa có sản phẩm được đính kèm |
| TV3 | Figma sáu màn hình, user flow | Ready | Chưa có link Figma |
| TV4 | Test plan, 20 ca, dataset plan | Ready | Chưa có sản phẩm được đính kèm |
| TV5 | SRS, kiến trúc, WBS/board | In Progress | Tài liệu quản lý dự án đã khởi tạo trong repository |

## Checkpoint nghiệm thu 25/12

- [ ] Chốt công nghệ Android/iOS và kiến trúc bốn lớp.
- [ ] Chốt đặc tả yêu cầu và phạm vi MVP.
- [ ] Tài liệu thuật toán/kiểm thử nhất quán 30 FPS và ngưỡng 45/45/60 frame.
- [ ] Figma đủ sáu màn hình.
- [ ] Cả năm thành viên có issue kèm sản phẩm/link hoặc blocker.

## Rủi ro và việc tiếp theo

Các lựa chọn thư viện AI/camera, ngưỡng EAR/MAR/góc đầu, thiết bị kiểm thử và việc bàn giao của thành viên chưa được xác nhận bằng sản phẩm. TV1–TV4 cập nhật issue, link và blocker; TV5 kiểm tra cổng ngày 25/12, ghi quyết định công nghệ, cập nhật board và chốt báo cáo cuối tuần ngày 27/12.

