# SafetyDriver – Test Execution Report

## 1. Thông tin chung

| Hạng mục | Nội dung |
|---|---|
| Dự án | SafetyDriver |
| Vai trò | TV4 – Kiểm thử và đánh giá độc lập |
| Phiên bản báo cáo | V1 |
| Thời gian lập báo cáo | 29/12/2026 |
|---|---|
| Thời gian dự kiến thực hiện kiểm thử | 28/12/2026 – 31/12/2026 |
| Người thực hiện | TV4 |
| Phạm vi kiểm thử | Kiểm thử chức năng, ngưỡng cảnh báo, hiệu năng và quyền truy cập camera |
| Phiên bản ứng dụng | Chưa xác định |
## 2. Tổng quan kết quả kiểm thử

| Chỉ số | Kết quả |
|---|---|
| Tổng số Test Case | 28 |
| Pass | 0 |
| Fail | 0 |
| Blocked | 0 |
| Not Run | 28 |
| Tỷ lệ Pass | Chưa xác định |

### 2.1. Cách tính tỷ lệ Pass

Tỷ lệ Pass được tính theo công thức:

Pass Rate = Pass / (Pass + Fail) × 100%

Các trường hợp Blocked và Not Run không được tính là Pass hoặc Fail.
## 3. Danh sách lỗi phát hiện

| Defect ID | Test Case ID | Mô tả lỗi | Mức độ nghiêm trọng | Trạng thái | Bằng chứng |
|---|---|---|---|---|---|
| Chưa có | Chưa có | Chưa ghi nhận lỗi | Chưa xác định | Chưa thực hiện kiểm thử | Chưa có |

### 3.1. Quy tắc ghi nhận lỗi

- Mỗi lỗi được phát hiện cần có một Defect ID riêng.
- Ghi rõ Test Case ID liên quan.
- Mô tả các bước tái hiện lỗi.
- Ghi nhận kết quả thực tế và kết quả mong đợi.
- Đính kèm ảnh chụp màn hình hoặc video minh chứng nếu được phép.
- Cập nhật trạng thái xử lý lỗi khi có thay đổi.
## 4. Môi trường kiểm thử

| Hạng mục | Thông tin |
|---|---|
| Nền tảng | Android / iOS |
| Thiết bị kiểm thử | Chưa xác định |
| Phiên bản hệ điều hành | Chưa xác định |
| Phiên bản ứng dụng | Chưa xác định |
| Camera | Camera trước của thiết bị |
| Kết nối mạng | Online / Offline |
| Điều kiện ánh sáng | Chưa xác định |

### 4.1. Nguyên tắc ghi nhận

- Ghi chính xác model thiết bị được sử dụng.
- Ghi phiên bản hệ điều hành tại thời điểm kiểm thử.
- Ghi phiên bản ứng dụng tương ứng với từng lần chạy.
- Ghi nhận điều kiện ánh sáng và trạng thái kết nối mạng.
- Không tự điền thông tin nếu chưa thực hiện kiểm thử.
## 5. Các chỉ số đánh giá

Các chỉ số được sử dụng để đánh giá khả năng phát hiện dấu hiệu buồn ngủ và hiệu quả cảnh báo của SafetyDriver.

| Chỉ số | Ý nghĩa | Công thức / Cách đo |
|---|---|---|
| DR | Tỷ lệ phát hiện đúng | TP / (TP + FN) × 100% |
| FAR | Tỷ lệ cảnh báo giả trên các mẫu âm tính | FP / (FP + TN) × 100% |
| TTD | Thời gian từ khi hành vi bắt đầu đến khi hệ thống phát hiện | t_detection - t_onset |
| MTTD | Thời gian phát hiện trung bình | Tổng TTD / Số sự kiện phát hiện thành công |
| FPS | Số frame được xử lý trong một giây | Số frame xử lý / Thời gian xử lý |
| Alert Latency | Độ trễ từ khi hệ thống xác nhận sự kiện đến khi cảnh báo thực tế | t_alert - t_confirmation |

### 5.1. Mục tiêu đánh giá

- DR ≥ 90%.
- FAR ≤ 10%.
- Alert Latency ≤ 2 giây sau khi xác nhận sự kiện.
- Tốc độ xử lý mục tiêu: 30 FPS.
- Kiểm tra khả năng hoạt động ổn định trong 30 phút.

### 5.2. Nguyên tắc báo cáo

Các chỉ số chỉ được tính toán khi có dữ liệu kiểm thử thực tế và phương pháp đo phù hợp.

Không sử dụng các mục tiêu đề xuất thay cho kết quả đo. Nếu chưa đủ dữ liệu, ghi rõ trạng thái chưa đánh giá.
## 6. Minh chứng và tài liệu liên quan

Các minh chứng được sử dụng để hỗ trợ việc kiểm tra và xác nhận kết quả thực tế.

| STT | Loại minh chứng | Nội dung |
|---|---|---|
| 1 | Test Cases | Danh sách các trường hợp kiểm thử |
| 2 | Execution Log | Nhật ký thực hiện từng lần kiểm thử |
| 3 | Screenshot | Ảnh chụp màn hình minh chứng |
| 4 | Video | Video ghi nhận quá trình kiểm thử nếu được phép |
| 5 | Dataset | Dữ liệu kiểm thử đã được phép sử dụng |

### 6.1. Nguyên tắc quản lý minh chứng

- Mỗi minh chứng cần liên kết với Test Case ID hoặc Run ID tương ứng.
- Ghi rõ thời gian và thiết bị thực hiện kiểm thử.
- Không chỉnh sửa minh chứng theo cách làm sai lệch kết quả.
- Không đưa ảnh khuôn mặt, video hoặc thông tin cá nhân lên GitHub.
- Chỉ lưu trữ và chia sẻ minh chứng theo quy định quyền truy cập của nhóm.
## 7. Kết luận và trạng thái báo cáo

### 7.1. Tình trạng hiện tại

Báo cáo này được xây dựng nhằm tổng hợp quá trình thực hiện kiểm thử và đánh giá hệ thống SafetyDriver.

Tại thời điểm lập bản báo cáo V1, các Test Case và biểu mẫu ghi nhận kết quả đã được chuẩn bị. Việc kiểm thử thực tế, đánh giá hiệu năng và xác nhận các KPI vẫn cần được thực hiện khi có phiên bản ứng dụng phù hợp.

### 7.2. Các công việc tiếp theo

- Thực hiện các Test Case trên thiết bị thực tế.
- Ghi nhận kết quả vào Execution Log.
- Thu thập minh chứng cho từng trường hợp kiểm thử.
- Ghi nhận và theo dõi các lỗi phát hiện được.
- Tổng hợp kết quả Pass, Fail, Blocked và Not Run.
- Đánh giá các KPI dựa trên dữ liệu thực tế.

### 7.3. Trạng thái nghiệm thu

Chưa nghiệm thu – Chờ thực hiện kiểm thử thực tế và tổng hợp kết quả.