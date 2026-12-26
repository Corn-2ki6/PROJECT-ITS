# TEST PLAN – SAFETYDRIVER

## 1. Giới thiệu

### 1.1. Mục đích tài liệu

Tài liệu Test Plan được xây dựng nhằm xác định phạm vi, phương pháp, môi trường và tiêu chí kiểm thử cho dự án SafetyDriver – ứng dụng hỗ trợ cảnh báo dấu hiệu buồn ngủ cho tài xế.

Hoạt động kiểm thử nhằm đánh giá khả năng nhận diện các dấu hiệu buồn ngủ, độ chính xác của cảnh báo, hiệu năng xử lý, tính ổn định và khả năng hoạt động trên các thiết bị Android và iOS.

Tài liệu là cơ sở để thành viên phụ trách kiểm thử độc lập (TV4 – QA & Evaluation) tổ chức kiểm thử, ghi nhận kết quả và đánh giá chất lượng hệ thống.

### 1.2. Mục tiêu kiểm thử

Các mục tiêu chính bao gồm:

- Kiểm tra khả năng nhận diện khuôn mặt và các dấu hiệu buồn ngủ.
- Kiểm tra logic đếm frame liên tục đối với từng dấu hiệu.
- Đảm bảo cảnh báo được kích hoạt đúng ngưỡng và không phát lặp trong cùng một chuỗi sự kiện.
- Đánh giá tỷ lệ phát hiện (Detection Rate – DR) và tỷ lệ báo động giả (False Alarm Rate – FAR).
- Đo thời gian phát hiện (Time to Detect – TTD), thời gian phát hiện trung bình (Mean Time to Detect – MTTD) và tốc độ xử lý frame (FPS).
- Kiểm tra tính ổn định, khả năng hoạt động khi không có Internet và khả năng bảo vệ dữ liệu cá nhân.
- Đánh giá khả năng tương thích trên thiết bị Android và iOS.

## 2. Tổng quan hệ thống

SafetyDriver là ứng dụng hỗ trợ giám sát dấu hiệu buồn ngủ của tài xế thông qua camera trước của điện thoại.

Hệ thống sử dụng Computer Vision và Edge AI để xử lý hình ảnh trực tiếp trên thiết bị, nhận diện các dấu hiệu như nhắm mắt kéo dài, ngáp và gục đầu. Khi phát hiện dấu hiệu đạt ngưỡng quy định, ứng dụng phát cảnh báo bằng âm thanh và hình ảnh.

SafetyDriver có chức năng hỗ trợ cảnh báo, không trực tiếp điều khiển phương tiện hoặc thay thế sự tập trung của người lái xe.

### 2.1. Các dấu hiệu cần kiểm thử

| Dấu hiệu | Phương pháp | Ngưỡng cảnh báo |
|---|---|---|
| Nhắm mắt kéo dài | EAR – Eye Aspect Ratio | 45 frame liên tục |
| Ngáp | MAR – Mouth Aspect Ratio | 45 frame liên tục |
| Gục đầu | Head Pose | 60 frame liên tục |

Lưu ý: Việc kiểm thử gục đầu phụ thuộc vào việc chức năng Head Pose được triển khai trong phiên bản cuối của hệ thống.

### 2.2. Quy tắc đếm frame

Hệ thống hướng đến tốc độ xử lý 30 FPS. Mỗi dấu hiệu có một bộ đếm frame riêng biệt.

Các nguyên tắc kiểm thử:

- Mỗi frame hợp lệ có dấu hiệu tương ứng sẽ làm tăng bộ đếm của dấu hiệu đó.
- Khi dấu hiệu biến mất hoặc không thể đánh giá, bộ đếm tương ứng phải được đặt lại về 0.
- Khi mất khuôn mặt, mất frame trong chuỗi hoặc dừng giám sát, cả ba bộ đếm phải được đặt lại về 0.
- Không được đếm lại một frame trùng lặp.
- Cảnh báo chỉ được phát một lần tại frame đạt ngưỡng.
- Các frame tiếp theo trong cùng chuỗi không được làm phát lại cảnh báo.

Ở tốc độ 30 FPS, 45 frame tương đương khoảng 1,5 giây và 60 frame tương đương khoảng 2 giây. Đây là thời gian quy đổi phục vụ đánh giá hiệu năng, không thay thế điều kiện kích hoạt cảnh báo theo số frame.

## 3. Phạm vi kiểm thử

### 3.1. Kiểm thử trong phạm vi

Các chức năng được kiểm thử bao gồm:

- Bắt đầu và dừng giám sát.
- Khởi tạo và sử dụng camera trước.
- Phát hiện khuôn mặt.
- Nhận diện nhắm mắt kéo dài.
- Nhận diện ngáp.
- Nhận diện gục đầu nếu chức năng được triển khai.
- Cảnh báo bằng âm thanh và hình ảnh.
- Thông báo khi không phát hiện được khuôn mặt.
- Thông báo khi camera hoặc hệ thống xử lý xảy ra lỗi.
- Kiểm tra bộ đếm frame và cơ chế reset.
- Kiểm tra khả năng hoạt động khi mất Internet.
- Kiểm tra lưu trữ lịch sử sự kiện nếu chức năng được triển khai.
- Kiểm tra quyền riêng tư và dữ liệu được lưu trữ.
- Kiểm tra hiệu năng và tính ổn định của ứng dụng.

### 3.2. Ngoài phạm vi kiểm thử

Các nội dung sau không thuộc phạm vi MVP:

- Tự động phanh phương tiện.
- Điều khiển hệ thống vận hành của ô tô.
- Can thiệp trực tiếp vào quá trình lái xe.
- Xác minh danh tính người sử dụng thông qua camera.

## 4. Nền tảng và môi trường kiểm thử

### 4.1. Nền tảng

Ứng dụng được định hướng hỗ trợ hai nền tảng:

- Android.
- iOS.

Các ca kiểm thử TC01–TC20 cần được thực hiện trên cả hai nền tảng. Kết quả phải được ghi nhận riêng theo từng thiết bị.

### 4.2. Danh sách thiết bị kiểm thử

| STT | Nền tảng | Tên thiết bị | Phiên bản OS | Độ phân giải camera | Trạng thái |
|---|---|---|---|---|---|
| 1 | Android | Chưa xác định | Chưa xác định | Chưa xác định | Chưa kiểm thử |
| 2 | iOS | Chưa xác định | Chưa xác định | Chưa xác định | Chưa kiểm thử |

Thông tin thiết bị thực tế sẽ được cập nhật khi nhóm có thiết bị và phiên bản ứng dụng để kiểm thử.

### 4.3. Điều kiện kiểm thử

- Ứng dụng được cài đặt và có thể khởi chạy trên thiết bị.
- Camera trước hoạt động bình thường.
- Quyền truy cập camera được cấp khi thực hiện các ca cần giám sát.
- Người tham gia thực hiện các hành vi mô phỏng trong môi trường an toàn.
- Các tình huống mô phỏng buồn ngủ chỉ được thực hiện khi phương tiện đứng yên.
- Ghi nhận tên thiết bị, phiên bản hệ điều hành và phiên bản ứng dụng trong mỗi lần kiểm thử.

## 5. Phương pháp kiểm thử

### 5.1. Kiểm thử chức năng

Kiểm tra các chức năng chính của ứng dụng bằng cách thực hiện những tình huống sử dụng khác nhau và đối chiếu kết quả thực tế với kết quả mong đợi.

Các tình huống bao gồm trạng thái tỉnh táo, chớp mắt tự nhiên, nhắm mắt kéo dài, ngáp, gục đầu, nói chuyện, đeo kính, thiếu sáng, quay mặt và mất khuôn mặt.

### 5.2. Kiểm thử logic đếm frame

Kiểm tra từng bộ đếm độc lập theo ngưỡng quy định:

- Nhắm mắt: 45 frame liên tục.
- Ngáp: 45 frame liên tục.
- Gục đầu: 60 frame liên tục.

Tập trung kiểm tra các trường hợp ngay trước ngưỡng, tại ngưỡng, sau ngưỡng, gián đoạn chuỗi và frame trùng lặp.

Các ca kiểm thử bổ sung F01–F08 được sử dụng để xác nhận trực tiếp logic bộ đếm theo yêu cầu của kế hoạch tuần 1.

### 5.3. Kiểm thử hiệu năng

Đánh giá tốc độ thu nhận hình ảnh, tốc độ xử lý AI, thời gian phát hiện và độ trễ cảnh báo.

Các chỉ số được ghi nhận:

- Camera Capture FPS: tốc độ camera cung cấp frame.
- AI Processing FPS: tốc độ hệ thống AI xử lý frame.
- TTD: thời gian từ lúc dấu hiệu bắt đầu đến lúc hệ thống phát hiện.
- Alert Latency: thời gian từ lúc hệ thống xác nhận sự kiện đến lúc cảnh báo thực tế.

Cần phân biệt FPS thu nhận và FPS xử lý. Không mặc định tốc độ camera 30 FPS đồng nghĩa AI luôn xử lý được 30 FPS.

### 5.4. Kiểm thử tính ổn định

Cho ứng dụng hoạt động liên tục trong ít nhất 30 phút để kiểm tra:

- Ứng dụng có bị crash hay không.
- Camera có bị ngắt bất thường hay không.
- Chức năng nhận diện và cảnh báo có tiếp tục hoạt động hay không.
- Có xảy ra tình trạng tài nguyên tăng bất thường hay không.

### 5.5. Kiểm thử quyền riêng tư

Kiểm tra việc sử dụng và quản lý dữ liệu hình ảnh theo định hướng của dự án:

- Ứng dụng yêu cầu quyền camera phù hợp.
- Người dùng được giải thích mục đích sử dụng camera.
- Người dùng có thể dừng giám sát.
- Hình ảnh được xử lý trực tiếp trên thiết bị.
- Không lưu hoặc truyền video thô trái với chính sách dự án.
- Chỉ lưu metadata sự kiện cần thiết nếu chức năng lịch sử được triển khai.
- Không đưa video khuôn mặt cá nhân lên repository công khai.

## 6. Phương pháp đo lường và đánh giá KPI

### 6.1. Confusion Matrix

Confusion Matrix được sử dụng để phân loại kết quả phát hiện của hệ thống.

| | Có dấu hiệu thực tế | Không có dấu hiệu thực tế |
|---|---|---|
| Có cảnh báo | True Positive (TP) | False Positive (FP) |
| Không cảnh báo | False Negative (FN) | True Negative (TN) |

Trong đó:

- TP: Có dấu hiệu buồn ngủ và hệ thống phát cảnh báo.
- FP: Không có dấu hiệu buồn ngủ nhưng hệ thống phát cảnh báo.
- FN: Có dấu hiệu buồn ngủ nhưng hệ thống không phát cảnh báo.
- TN: Không có dấu hiệu buồn ngủ và hệ thống không phát cảnh báo.

### 6.2. Detection Rate (DR)

DR là tỷ lệ các trường hợp có dấu hiệu thực tế được hệ thống phát hiện thành công.

Công thức:

DR = TP / (TP + FN) × 100%

DR càng cao thể hiện khả năng phát hiện của hệ thống càng tốt.

### 6.3. False Alarm Rate (FAR)

FAR là tỷ lệ các trường hợp không có dấu hiệu thực tế nhưng hệ thống lại phát cảnh báo.

Công thức:

FAR = FP / (FP + TN) × 100%

FAR càng thấp thể hiện hệ thống càng hạn chế cảnh báo nhầm.

Khi tính DR và FAR, nhóm phải thống nhất đơn vị đánh giá (ví dụ: một sự kiện hoặc một đoạn kiểm thử) và sử dụng nhất quán trong toàn bộ quá trình. Không trộn số frame với số sự kiện trong cùng một phép tính.

Có thể bổ sung số lượng cảnh báo giả trên mỗi giờ kiểm thử để đánh giá hiện tượng cảnh báo lặp hoặc cảnh báo không mong muốn trong quá trình sử dụng liên tục.

### 6.4. Time to Detect (TTD)

TTD là khoảng thời gian từ lúc dấu hiệu bắt đầu xuất hiện đến thời điểm hệ thống phát hiện thành công dấu hiệu đó.

Công thức:

TTD = t_detection - t_onset

Trong đó:

- t_onset: Thời điểm dấu hiệu bắt đầu xuất hiện theo nhãn kiểm thử.
- t_detection: Thời điểm hệ thống xác nhận phát hiện dấu hiệu.

TTD được ghi nhận riêng cho từng loại dấu hiệu: nhắm mắt, ngáp và gục đầu.

### 6.5. Mean Time to Detect (MTTD)

MTTD là thời gian phát hiện trung bình của hệ thống đối với các sự kiện được phát hiện thành công.

Công thức:

MTTD = ΣTTD / n

Trong đó:

- ΣTTD: Tổng thời gian phát hiện của các sự kiện được phát hiện thành công.
- n: Số sự kiện được phát hiện thành công.

Các sự kiện bị bỏ sót cần được ghi nhận riêng trong báo cáo DR, không được âm thầm loại bỏ để làm đẹp kết quả MTTD.

### 6.6. Frames Per Second (FPS)

FPS thể hiện số frame được xử lý trong một giây.

Công thức:

FPS = Số frame xử lý / Thời gian xử lý (giây)

Nhóm cần ghi nhận riêng:

- Camera Capture FPS.
- AI Processing FPS.
- Số frame bị mất hoặc không được xử lý.

Mục tiêu của dự án là hướng đến 30 FPS. Khi kiểm thử phải ghi nhận FPS thực tế, không mặc định hệ thống đạt 30 FPS nếu chưa đo.

### 6.7. Alert Latency

Alert Latency là khoảng thời gian từ lúc hệ thống xác nhận một sự kiện cần cảnh báo đến khi cảnh báo thực tế được phát ra.

Chỉ số này khác TTD:

- TTD đo từ lúc dấu hiệu bắt đầu xuất hiện.
- Alert Latency đo từ lúc hệ thống đã xác nhận sự kiện đến lúc người dùng nhận được cảnh báo.

## 7. Tiêu chí đánh giá

Các KPI dưới đây là mục tiêu nghiệm thu đề xuất trong README, không phải kết quả đã được đo.

| Chỉ số | Mục tiêu |
|---|---|
| Detection Rate (DR) | ≥ 90% |
| False Alarm Rate (FAR) | ≤ 10% |
| TTD / MTTD | Báo cáo theo từng loại dấu hiệu |
| Alert Latency | ≤ 2 giây sau khi xác nhận |
| Processing FPS | Hướng đến 30 FPS |
| Stability | Hoạt động liên tục ít nhất 30 phút không crash |
| Offline | Tiếp tục giám sát và cảnh báo khi không có Internet |
| Privacy | Không lưu hoặc truyền video thô khi giám sát |
| Compatibility | Kiểm thử ít nhất một cấu hình Android và một cấu hình iOS |

Ngoài các chỉ số trên, nhóm cần ghi nhận các trường hợp không thể giám sát, mất khuôn mặt, lỗi camera và sự kiện bị bỏ sót.

## 8. Quản lý và ghi nhận kết quả kiểm thử

### 8.1. Trạng thái kiểm thử

Mỗi test case được ghi nhận theo một trong các trạng thái:

- Pass: Kết quả thực tế đáp ứng đầy đủ kết quả mong đợi.
- Fail: Kết quả thực tế không đáp ứng kết quả mong đợi.
- Blocked: Không thể thực hiện do thiếu điều kiện hoặc chức năng chưa sẵn sàng.
- Not Run: Chưa thực hiện kiểm thử.

### 8.2. Thông tin cần ghi nhận

Mỗi lần kiểm thử cần lưu:

- Mã test case.
- Nền tảng và tên thiết bị.
- Phiên bản hệ điều hành.
- Phiên bản ứng dụng.
- Điều kiện kiểm thử.
- Các bước thực hiện.
- Kết quả mong đợi.
- Kết quả thực tế.
- Trạng thái Pass/Fail/Blocked/Not Run.
- Bằng chứng kiểm thử (ảnh chụp màn hình hoặc video phù hợp với chính sách dữ liệu).
- Ghi chú lỗi hoặc vấn đề phát sinh.

### 8.3. Phạm vi chạy test case

Bộ test case TC01–TC20 trong README là bộ kiểm thử chức năng chính.

Các trường hợp F01–F08 trong kế hoạch tuần 1 là các ca kiểm tra bổ sung bắt buộc đối với logic bộ đếm frame.

Hai nhóm ca kiểm thử phải được giữ đầy đủ, không tự ý loại bỏ các trường hợp F01–F08 vì đã có TC tương tự.

Tất cả TC01–TC20 cần được chạy trên cả Android và iOS. Các ca F01–F08 cũng cần được thực hiện để xác nhận logic bộ đếm trên phiên bản ứng dụng có chức năng tương ứng.

## 9. Giới hạn kiểm thử

- Kết quả kiểm thử phụ thuộc vào chất lượng camera, ánh sáng, góc mặt và điều kiện môi trường.
- Kính râm hoặc vật cản có thể làm giảm khả năng nhận diện mắt.
- Dữ liệu mô phỏng không thể đại diện hoàn toàn cho tình trạng buồn ngủ thực tế khi lái xe.
- Kết quả kiểm thử trên một số thiết bị không thể khẳng định ứng dụng tương thích với tất cả thiết bị Android và iOS.
- Các chỉ số KPI chỉ có giá trị sau khi được đo trên dữ liệu và thiết bị thực tế.
- Head Pose chỉ được đánh giá nếu chức năng này có trong phiên bản cuối.

## 10. Kết luận

Test Plan là cơ sở để TV4 triển khai hoạt động kiểm thử và đánh giá độc lập đối với SafetyDriver.

Thông qua các phương pháp kiểm thử chức năng, kiểm thử bộ đếm frame, kiểm thử hiệu năng, kiểm thử tính ổn định và quyền riêng tư, nhóm có thể đánh giá mức độ đáp ứng yêu cầu của hệ thống.

Kết quả kiểm thử sẽ được ghi nhận trong Test_Cases.xlsx và tổng hợp trong báo cáo đánh giá hệ thống ở các giai đoạn tiếp theo của dự án.
