# DATASET PLAN – SAFETYDRIVER

## 1. Giới thiệu

### 1.1. Mục đích

Tài liệu Dataset Plan được xây dựng nhằm xác định kế hoạch thu thập, tổ chức, gán nhãn và quản lý dữ liệu phục vụ quá trình kiểm thử, đánh giá hệ thống SafetyDriver.

Dữ liệu được sử dụng để kiểm tra khả năng nhận diện các dấu hiệu buồn ngủ của ứng dụng, bao gồm nhắm mắt kéo dài, ngáp và gục đầu. Ngoài ra, dữ liệu còn hỗ trợ đánh giá khả năng phân biệt trạng thái tỉnh táo với các tình huống có thể gây cảnh báo nhầm.

### 1.2. Mục tiêu

- Xây dựng tập dữ liệu đại diện cho các tình huống cần kiểm thử.
- Đảm bảo dữ liệu có nhãn rõ ràng và nhất quán.
- Hỗ trợ đánh giá Detection Rate (DR), False Alarm Rate (FAR) và các chỉ số liên quan.
- Kiểm tra khả năng nhận diện trong những điều kiện khác nhau như ánh sáng, góc mặt và phụ kiện.
- Đảm bảo việc thu thập và sử dụng dữ liệu tuân thủ nguyên tắc đồng ý và bảo vệ quyền riêng tư của người tham gia.

## 2. Phạm vi dữ liệu

### 2.1. Các nhóm dữ liệu

Tập dữ liệu dự kiến gồm các nhóm sau:

| STT | Nhóm dữ liệu | Mô tả | Nhãn |
|---|---|---|---|
| 1 | Tỉnh táo | Người tham gia mở mắt và giữ trạng thái tỉnh táo bình thường | Normal |
| 2 | Nhắm mắt kéo dài | Người tham gia mô phỏng hành vi nhắm mắt kéo dài | Eye Closure |
| 3 | Ngáp | Người tham gia mô phỏng hành vi ngáp | Yawn |
| 4 | Gục đầu | Người tham gia mô phỏng hành vi gục đầu | Head Droop |
| 5 | Không phát hiện khuôn mặt | Người tham gia quay mặt khỏi camera hoặc khuôn mặt không xuất hiện trong khung hình | No Face |
| 6 | Chất lượng hình ảnh thấp | Hình ảnh thiếu sáng hoặc không đủ chất lượng để nhận diện | Low Quality |

Lưu ý: Nhóm Head Droop chỉ được thu thập và đánh giá nếu chức năng nhận diện gục đầu được triển khai trong phiên bản cuối của ứng dụng.

### 2.2. Quy mô dữ liệu dự kiến

Theo định hướng trong README, quy mô dữ liệu ban đầu dự kiến là 100 mẫu:

| Nhóm dữ liệu | Số lượng dự kiến | Tỷ lệ |
|---|---:|---:|
| Tỉnh táo | 50 | 50% |
| Nhắm mắt kéo dài | 25 | 25% |
| Ngáp | 15 | 15% |
| Gục đầu | 10 | 10% |
| Tổng | 100 | 100% |

Số lượng trên là kế hoạch ban đầu, không phải số lượng dữ liệu đã thu thập.

Các nhóm dữ liệu No Face và Low Quality có thể được thu thập bổ sung để kiểm thử khả năng xử lý tình huống ngoại lệ. Nhóm cần ghi nhận riêng số lượng và không tự ý cộng các mẫu này vào tổng 100 mẫu ban đầu.

## 3. Phương pháp thu thập dữ liệu

### 3.1. Đối tượng tham gia

Dữ liệu được thu thập từ những người tham gia tự nguyện, có khả năng thực hiện các hành vi mô phỏng theo hướng dẫn.

Người tham gia phải được giải thích rõ mục đích thu thập, loại dữ liệu được ghi nhận, cách sử dụng, thời gian lưu trữ và quyền rút lại sự đồng ý.

### 3.2. Quy trình thu thập

Quy trình thu thập dữ liệu dự kiến gồm:

1. Giải thích mục đích và xin sự đồng ý của người tham gia.
2. Chuẩn bị điện thoại, camera trước và môi trường thu thập.
3. Kiểm tra chất lượng hình ảnh và khả năng nhận diện khuôn mặt.
4. Ghi nhận trạng thái tỉnh táo.
5. Hướng dẫn người tham gia mô phỏng nhắm mắt kéo dài.
6. Hướng dẫn người tham gia mô phỏng ngáp.
7. Hướng dẫn người tham gia mô phỏng gục đầu nếu chức năng được triển khai.
8. Ghi nhận các trường hợp quay mặt hoặc chất lượng hình ảnh thấp.
9. Kiểm tra dữ liệu sau khi thu thập.
10. Gán nhãn, mã hóa và lưu trữ dữ liệu theo quy định.

### 3.3. Điều kiện thu thập

Dữ liệu cần được thu thập trong các điều kiện khác nhau nhằm đánh giá khả năng nhận diện của hệ thống:

- Ánh sáng đầy đủ.
- Ánh sáng yếu ở mức