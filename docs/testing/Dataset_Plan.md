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
- Ánh sáng yếu ở mức vẫn quan sát được người tham gia. Nếu không thể xác định dấu hiệu, ghi Low Quality và lý do.
- Thay đổi từng yếu tố như góc mặt, kính hoặc khoảng cách. Ghi điều kiện thực tế cho từng mẫu.
- Chỉ mô phỏng khi xe đứng yên, ở vị trí an toàn hoặc trong phòng thử. Không thực hiện khi đang lái xe. Dừng ngay khi người tham gia yêu cầu hoặc thấy khó chịu.

## 4. Gán nhãn và kiểm tra chất lượng

Một mẫu là một đoạn thử có điểm bắt đầu và kết thúc rõ ràng. Ghi nhãn theo quan sát độc lập trước khi xem kết quả AI. Nếu nhiều dấu hiệu xuất hiện cùng lúc, ghi một dòng cho mỗi dấu hiệu cùng mã mẫu và chỉ tính đoạn đó một lần khi tổng hợp số mẫu.

| Trường | Cách ghi |
|---|---|
| sample_id, participant_code | Mã mẫu duy nhất và mã người tham gia ẩn danh trong bảng nhãn |
| split | calibration hoặc evaluation. Tất cả mẫu của một người phải ở cùng một tập |
| device, os, fps | Mã thiết bị, phiên bản hệ điều hành, FPS thu thực tế |
| condition, label | Điều kiện thử và nhãn theo mục 2.1 |
| start_frame, end_frame | ID frame nguồn đầu và cuối, tính cả hai. Tách chuỗi khi mất frame hoặc mất mặt |
| onset_ms, end_ms | Mốc bắt đầu và kết thúc theo cùng đồng hồ đơn điệu với ứng dụng |
| quality, reason | Hợp lệ, cần xem lại hoặc không đánh giá được, kèm lý do |

TV4 kiểm tra mã trùng, mốc thời gian, khoảng trống và nhãn thiếu. Nhờ người thứ hai rà soát các đoạn không rõ, ghi lại bất đồng và quyết định cuối. Khóa tập đánh giá trước khi đo KPI. Không dùng tập này để chỉnh ngưỡng.

## 5. Đối chiếu với kết quả ứng dụng

- Với frame nguồn hợp lệ, chỉ tính mỗi ID một lần. Kỳ vọng một cảnh báo khi nhắm mắt hoặc ngáp đạt 45 frame liên tiếp, gục đầu đạt 60 frame nếu triển khai. Không phát lại trong cùng chuỗi.
- Đánh giá riêng từng dấu hiệu và thiết bị. Ghi kết quả theo mẫu trong [sổ kiểm thử](Test_Cases.xlsx), dùng một đoạn thử cho mỗi tình huống đơn và đối chiếu theo [kế hoạch kiểm thử](Test_Plan.md). Kiểm tra riêng các chuỗi bị ngắt và cảnh báo lặp.
- Báo cáo số mẫu thực tế theo nhóm, các trường hợp không thể giám sát và lý do. Không coi mẫu không quan sát được là âm tính. Ghi riêng các lần bỏ sót và chỉ tính TTD cho lần phát hiện thành công.

## 6. Đồng ý, lưu trữ và xóa dữ liệu

Trước khi thu, TV4 ghi nhận phạm vi đồng ý, người được xem, ngày hết hạn lưu và cách yêu cầu rút lại. Nếu thiếu xác nhận, không thu mẫu. Ưu tiên quan sát trực tiếp và lưu nhãn. Chỉ ghi hình kiểm thử khi có đồng ý riêng cho việc ghi hình.

Lưu thông tin đồng ý và bảng đối chiếu danh tính tách khỏi dữ liệu thử. Chỉ người được phép mới truy cập kho lưu trữ có kiểm soát. Không đưa video, ảnh mặt, thông tin liên hệ hay phiếu đồng ý lên GitHub. Khi hết hạn hoặc có yêu cầu rút lại, TV4 xóa mẫu và các bản sao thuộc phạm vi quản lý, cập nhật danh sách mẫu và ghi ngày xử lý.

## 7. Điều kiện bắt đầu thu

TV4 xác nhận thiết bị Android và iOS, người rà soát nhãn, nơi lưu và thời hạn xóa với TV5 trước buổi thử. Ghi các mục chưa xác nhận vào Issue. Kế hoạch tuần 1 chưa xác nhận đã thu đủ 100 mẫu hay đã đo KPI.
