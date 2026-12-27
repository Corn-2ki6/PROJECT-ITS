# Báo cáo tuần 1 — SafetyDriver

**Kỳ báo cáo:** 21–27/12/2026  
**Người tổng hợp:** TV5 — Quản lý dự án/kiến trúc ITS  
**Trạng thái:** Tổng hợp cuối tuần ngày 27/12/2026. M1 đang chờ nghiệm thu.

## Mục tiêu tuần

Thống nhất yêu cầu, kiến trúc và công nghệ cho Android/iOS; mỗi thành viên ghi nhận sản phẩm và vướng mắc trên GitHub Issue để chuẩn bị phát triển mô-đun tuần 2.

## Quyết định và tiêu chí chung

- Mục tiêu 30 FPS; đây là mục tiêu đo, hiệu năng thực tế phụ thuộc thiết bị.
- Ba bộ đếm độc lập: nhắm mắt 45 frame, ngáp 45 frame, gục đầu 60 frame.
- Phát cảnh báo một lần ở frame chạm ngưỡng; chuỗi đứt/mất mặt/mất frame thì reset theo quy tắc SRS.
- Xử lý video trên thiết bị; không đưa video khuôn mặt lên Git.
- Sản phẩm chỉ là nguyên mẫu hỗ trợ cảnh báo, không điều khiển phương tiện.

## Tiến độ đến ngày 27/12

[Board](PROJECT_BOARD.csv) có 7 việc ở Review. Các đường dẫn dưới đây phản ánh vị trí hiện tại trên bản làm việc. Trạng thái Review ghi nhận đã có sản phẩm để kiểm tra.

| Việc | Sản phẩm đã đối chiếu | Việc còn lại |
|---|---|---|
| TV1 · SD-01 | [So sánh mô hình](../ai/AI_Research.md), [mã giả](../ai/Detection_Algorithm.md), [lưu đồ](../ai/Detection_Flowchart.svg) | [#5](https://github.com/Corn-2ki6/PROJECT-ITS/issues/5) chờ duyệt phương án thử nghiệm. |
| TV2 · SD-02 | [Pipeline](../architecture/Camera_Pipeline.md), [SQLite](../architecture/Database_Design.md), [sơ đồ](../architecture/Camera_Data_Flow.svg) | [Issue #4](https://github.com/Corn-2ki6/PROJECT-ITS/issues/4) đã khớp với cả ba đường dẫn trên nhánh bàn giao. |
| TV3 · SD-03 | [User Flow](../ui/User_Flow.md) mô tả sáu màn hình. TV3 báo đã chạy thử Expo Development Build trong [issue #3](https://github.com/Corn-2ki6/PROJECT-ITS/issues/3). | Chờ cấp quyền Figma để đối chiếu Home, Camera Permission, Monitoring, Alert, History và Settings trên Figma với User Flow. |
| TV4 · SD-04 | [Test Plan](../testing/Test_Plan.md), [TC01–TC20 và F01–F08](../testing/Test_Cases.xlsx), [kế hoạch dữ liệu](../testing/Dataset_Plan.md) | [#6](https://github.com/Corn-2ki6/PROJECT-ITS/issues/6) chờ TV4 duyệt độc lập. Việc đo KPI thực tế thuộc các tuần sau. |
| TV5 · SD-05, SD-06 | [SRS và UC01–UC05](../requirements/SRS.md), [kiến trúc bốn lớp và DFD](../architecture/System_Architecture.md) | Xác nhận phạm vi MVP và lựa chọn công nghệ. |
| TV5 · SD-07 | [WBS](WBS.md), board, báo cáo này và [hồ sơ bàn giao](Handover.md) | Ghi quyết định tại [#7](https://github.com/Corn-2ki6/PROJECT-ITS/issues/7) sau khi nhóm duyệt. |

## Đối chiếu checkpoint 25/12 tại thời điểm cuối tuần

- [x] SRS, thuật toán và kế hoạch kiểm thử cùng dùng ngưỡng mắt/ngáp/gục đầu 45/45/60 frame. 30 FPS là mục tiêu.
- [x] Có đặc tả chức năng, phi chức năng, Use Case, kiến trúc và luồng dữ liệu để rà soát.
- [ ] Nhóm xác nhận đề xuất MVP, gồm quyết định giữ hay hoãn lịch sử và xóa dữ liệu (FR-08).
- [ ] Nhóm xác nhận phương án thử nghiệm MediaPipe Face Landmarker, CameraX trên Android, AVFoundation trên iOS và React Native với Expo Development Build. Nếu chọn phương án khác, cập nhật SRS và kiến trúc.
- [ ] Kiểm tra sáu màn hình Figma sau khi được cấp quyền.
- [x] Đủ năm issue bàn giao từ #3 đến #7. Đã đối chiếu đường dẫn TV2.

## Điều kiện chốt M1

TV5 ghi ngày, người xác nhận, kết luận và liên kết minh chứng cho từng quyết định còn mở trong issue tổng hợp. Chuyển từng việc sang Done theo [quy ước WBS](WBS.md), sau đó đánh dấu M1 trong README khi đủ tiêu chí. Nếu còn vướng, ghi người xử lý và hạn tiếp theo.

Tuần 2 cần kiểm tra khả năng build trên hai nền tảng và đo tốc độ xử lý trên thiết bị. Nếu mất frame liên tục, bộ đếm có thể không đạt ngưỡng. TV2 và TV4 cần ghi cả số frame mất khi đo FPS.
