# SafetyDriver · Bàn giao tuần 1 ngày 27/12/2026

Nhóm có thể bắt đầu thử nghiệm kỹ thuật trong tuần 2. M1 chờ quyền xem Figma và xác nhận của nhóm. [Báo cáo tuần](Weekly_Report.md) ghi các điều kiện còn mở.

## Phạm vi đề nghị duyệt

Ưu tiên FR-01 đến FR-07 trong [SRS](../requirements/SRS.md). Tài xế cấp quyền, bắt đầu phiên, nhận cảnh báo trên thiết bị và dừng phiên. Khi không đánh giá được khuôn mặt, ứng dụng phải thông báo tình trạng này. FR-08 giữ mức Should. Chỉ bật lịch sử sau khi kiểm tra lưu và xóa metadata SQLite. Không lưu video.

## Kết quả theo nhiệm vụ

| Mã và hồ sơ | Kết quả rà soát | Điều kiện tiếp theo |
|---|---|---|
| [SD-01 · TV1 · #5](https://github.com/Corn-2ki6/PROJECT-ITS/issues/5) | [Nghiên cứu](../ai/AI_Research.md) đề xuất Face Landmarker vì cùng đầu ra cho mắt, môi và tư thế đầu. [Mã giả](../ai/Detection_Algorithm.md) đạt các phép thử bộ đếm bên dưới. | Duyệt lựa chọn. Đo tốc độ trên thiết bị trước khi khóa cấu hình. Nếu cần chuyển sang ML Kit, hiệu chỉnh lại đặc trưng. |
| [SD-02 · TV2 · #4](https://github.com/Corn-2ki6/PROJECT-ITS/issues/4) | Đã chuyển [pipeline](../architecture/Camera_Pipeline.md), [DFD camera](../architecture/Camera_Data_Flow.svg) và [schema SQLite](../architecture/Database_Design.md) về cùng thư mục. CameraX và AVFoundation cho phép quản lý vòng đời camera riêng từng nền tảng. | Thử adapter native với Expo Development Build. Kiểm tra thứ tự frame, thông báo gián đoạn và giải phóng camera. |
| [SD-03 · TV3 · #3](https://github.com/Corn-2ki6/PROJECT-ITS/issues/3) | [User Flow](../ui/User_Flow.md) mô tả sáu màn hình. TV3 báo đã chạy thử Expo. | Chờ quyền truy cập Figma. Khi có quyền, kiểm tra các luồng bên dưới. |
| [SD-04 · TV4 · #6](https://github.com/Corn-2ki6/PROJECT-ITS/issues/6) | Có 20 ca chính và 8 ca bổ sung. Đã sửa lệch cột H–J của 28 dòng, giữ trạng thái Not Run cho kiểm thử ứng dụng. [Kế hoạch dữ liệu](../testing/Dataset_Plan.md) có quy định đồng ý và xóa dữ liệu. | TV4 rà soát độc lập, xác nhận máy Android và iOS trước khi thu mẫu. Chỉ mô phỏng khi xe đứng yên. |
| [SD-05 · TV5 · #7](https://github.com/Corn-2ki6/PROJECT-ITS/issues/7) | Năm Use Case truy vết tới FR-01–08, gồm cả luồng từ chối quyền, mất mặt và dừng. | Duyệt phạm vi nêu trên. |
| [SD-06 · TV5 · #7](https://github.com/Corn-2ki6/PROJECT-ITS/issues/7) | [Kiến trúc](../architecture/System_Architecture.md) có bốn lớp, sơ đồ tuần tự và DFD mức 1. Ảnh ở trong bộ nhớ, chỉ metadata đi vào kho lịch sử tùy chọn. | Xác nhận phương án tích hợp cùng TV1–TV3. |
| [SD-07 · TV5 · #7](https://github.com/Corn-2ki6/PROJECT-ITS/issues/7) | Đủ năm issue, [WBS](WBS.md), [board](PROJECT_BOARD.csv) và báo cáo. | Ghi kết luận, người duyệt và ngày duyệt tại #7 trước khi đóng M1. |

## Kiểm tra thuật toán có thể chạy lại

Từ thư mục gốc chạy `node docs/testing/frame.test.mjs`. [Bộ kiểm tra](../testing/frame.test.mjs) đọc trực tiếp khối JavaScript trong tài liệu TV1 và đưa vào chuỗi dấu hiệu giả lập. Kết quả ngày 27/12 là 6/6 bài đạt.

| Ca đối chiếu | Quan sát |
|---|---|
| F01–F06, TC03–05 | Ba bài riêng cho mắt, ngáp và đầu. Cảnh báo xuất hiện đúng khung 45, 45 và 60, không lặp ở khung kế tiếp. |
| F07 | Mở mắt sau 30 frame rồi nhắm 20 frame cho kết quả 20. Bộ đếm đầu tiếp tục đến 51. |
| F08 | Mất mặt đưa cả ba bộ đếm về 0. Frame hợp lệ tiếp theo bắt đầu lại từ 1. |
| TC18–19 | Bỏ qua bản sao frame 44. Frame 45 phát đồng thời EYE và YAWN. Nhảy đến frame 47 bắt đầu chuỗi mới. |

Các bài trên chỉ kiểm tra logic sau nhận diện. Khi chạy [kế hoạch kiểm thử](../testing/Test_Plan.md), tính DR và FAR trên cùng đơn vị đánh giá, báo riêng số ca bỏ sót. TTD tính từ lúc bắt đầu dấu hiệu tới lúc phát hiện, MTTD lấy trung bình các lần phát hiện thành công. Ghi riêng FPS camera và FPS xử lý. Chưa có số đo thiết bị.

## Đối chiếu giao diện khi có quyền

- [ ] Home → Camera Permission → Monitoring. Từ chối quyền phải giữ camera đóng. Dừng phiên phải quay về Home.
- [ ] Monitoring → Alert → Monitoring. Xác nhận cảnh báo không đặt lại bộ đếm và không phát lặp trong cùng chuỗi.
- [ ] History và Settings. Kiểm tra danh sách trống, thao tác xóa nếu bật FR-08, âm thanh, rung và hiển thị ngưỡng.
