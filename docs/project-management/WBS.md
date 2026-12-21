# WBS và kế hoạch quản lý dự án

**Dự án:** SafetyDriver — nguyên mẫu cảnh báo ngủ gật cho tài xế  
**Thời lượng:** 6 tuần  
**Tuần kế hoạch hiện tại:** 1, 21–27/12/2026  
**Quản lý/kiến trúc ITS:** TV5

## Mục tiêu và cách nghiệm thu

Mục tiêu là xây dựng nguyên mẫu Android/iOS xử lý tại thiết bị, nhận biết nhắm mắt/ngáp/gục đầu và phát cảnh báo theo chuỗi frame. Mỗi đầu việc chỉ được chuyển sang Done khi sản phẩm/link được gắn vào GitHub Issue, tiêu chí nghiệm thu đạt và phần còn vướng được ghi rõ. TV4 nghiệm thu độc lập các mục kiểm thử; TV5 tổng hợp và ghi nhận quyết định.

## Phân rã công việc tuần 1

| WBS | Công việc | Phụ trách | Sản phẩm bàn giao | Tiêu chí nghiệm thu | Hạn |
|---|---|---|---|---|---|
| 1.1 | So sánh MediaPipe Face Landmarker/ML Kit; đề xuất EAR, MAR, Head Pose | TV1 | `docs/ai/AI_Research.md`, `Detection_Algorithm.md`, lưu đồ | Có so sánh, mã giả, xử lý mất mặt/gián đoạn, ngưỡng frame thống nhất | 27/12 |
| 1.2 | Khảo sát camera, 30 FPS, frame loss/duplicate, pipeline và SQLite | TV2 | `docs/architecture/Camera_Pipeline.md`, `Database_Design.md`, sơ đồ | Luồng camera → AI → app và quy tắc frame/lưu dữ liệu rõ | 27/12 |
| 1.3 | Expo Development Build, UI kit, user flow và sáu màn hình Figma | TV3 | Link Figma; `docs/ui/User_Flow.md` | Có Home, Monitoring, Alert, History, Settings, Camera Permission | 27/12 |
| 1.4 | Soạn 20 ca kiểm thử, KPI, thiết bị và kế hoạch dữ liệu có đồng ý | TV4 | `docs/testing/Test_Plan.md`, `Test_Cases.xlsx`, `Dataset_Plan.md` | Có DR/FAR/TTD/MTTD/FPS, test ngưỡng/mất mặt; chỉ mô phỏng khi xe đứng yên | 27/12 |
| 1.5 | Phạm vi, SRS, kiến trúc ITS, use case/DFD, board và báo cáo tuần | TV5 | SRS, sơ đồ, board, báo cáo tuần | Yêu cầu và nghiệm thu ngày 25/12 được đối chiếu; mỗi thành viên có issue | 25/12 (checkpoint), 27/12 (tuần) |

## Lộ trình và cổng nghiệm thu

| Mốc | Tuần/ngày | Kết quả cần có | Điều kiện qua mốc |
|---|---|---|---|
| M1 Phân tích và thiết kế | Tuần 1; checkpoint 25/12 | SRS, kiến trúc 4 lớp, công nghệ, thiết kế UI, kế hoạch kiểm thử | Chốt phạm vi và ngưỡng 45/45/60 frame; năm thành viên cập nhật issue với sản phẩm/link hoặc blocker |
| M2 Module nền tảng | Tuần 2 | Camera và AI prototype độc lập; nền app | Camera có frame và quyền; AI thử trên dữ liệu thử nghiệm |
| M3 Xử lý trên thiết bị | Tuần 3 | Camera → AI → trạng thái trên Android/iOS | Luồng tích hợp chạy và trạng thái được hiển thị |
| M4 MVP | Tuần 4 | Cảnh báo, điều khiển giám sát và lịch sử nếu khả thi | Chu trình cốt lõi chạy; checklist ghi rõ giới hạn |
| M5 Đánh giá | Tuần 5 | Báo cáo hiệu năng/KPI, lỗi và quyền riêng tư | Có dữ liệu đo, thiết bị và phương pháp; vấn đề còn mở được ghi |
| M6 Bàn giao | Tuần 6 | Mã nguồn, báo cáo, demo và hướng dẫn | Checklist bàn giao hoàn tất hoặc nêu rõ mục chưa đạt |

## Quy ước Git và theo dõi

- Nhánh: `main` ổn định; nhánh công việc `feat/<issue>-<mo-ta>`, `docs/<issue>-<mo-ta>`, `fix/<issue>-<mo-ta>`.
- Commit: `<type>(<scope>): <mô tả ngắn>`; type gồm `feat`, `fix`, `docs`, `test`, `chore`.
- Một issue gắn một người phụ trách, checklist sản phẩm/tiêu chí/hạn; cập nhật trạng thái và blocker trước checkpoint.
- PR liên kết issue, ghi cách kiểm tra và ảnh/link khi cần; review trước khi nhập `main`.
- Cột board: `Backlog` → `Ready` → `In Progress` → `Review` → `Done`; thêm label `week-1`…`week-6`, `role:tv1`…`role:tv5`, `blocked`.
- Không đưa video khuôn mặt, thông tin định danh, secret hoặc dữ liệu cá nhân lên Git.

## Nhịp báo cáo

- Thành viên ghi tiến độ, link sản phẩm, việc tiếp theo và blocker ngay trong issue.
- TV5 rà soát board, phụ thuộc liên nhóm và trạng thái mốc; tổng hợp báo cáo tuần.
- Khi thay đổi phạm vi/ngưỡng, ghi quyết định, lý do, người chấp thuận và tài liệu bị ảnh hưởng; cập nhật issue/WBS/SRS.
- Trạng thái hiện tại trong repository: tài liệu nền và quản lý tuần 1 đang được tạo; chưa có bằng chứng để coi module app/AI/camera đã hoàn thành.

## Rủi ro và ứng phó

| Rủi ro | Mức | Ứng phó/điều kiện theo dõi | Chủ trì |
|---|---|---|---|
| 30 FPS không đạt trên thiết bị | Cao | Đo theo thiết bị, tối ưu hoặc điều chỉnh pipeline; ghi rõ giới hạn | TV2, TV4 |
| Mất mặt/frame gây chuỗi sai | Cao | Reset bộ đếm và có test âm tính cho frame gián đoạn | TV1, TV2, TV4 |
| Chưa chốt thư viện/camera | Cao | So sánh tiêu chí đa nền tảng, hiệu năng, giấy phép; chốt trước tích hợp | TV1, TV2 |
| Khác biệt iOS/Android, thiếu thiết bị iOS | Cao | Xác nhận máy/build capability sớm; ghi rõ phần chưa xác minh | TV2, TV3 |
| Thiếu dữ liệu có đồng ý/nhãn | Cao | TV4 lập kế hoạch đồng ý, giấy phép và nhãn; không dùng dữ liệu không rõ quyền | TV4 |
| Rò rỉ video/metadata nhạy cảm | Rất cao | Xử lý on-device, tối thiểu hóa metadata, cấm dữ liệu mặt trong repo | Cả nhóm |
| Tích hợp trễ/xung đột Git | Trung bình | Merge nhỏ thường xuyên, PR review, tích hợp từ tuần 3 | TV5 |

