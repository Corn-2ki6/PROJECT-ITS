# SafetyDriver — Ứng dụng cảnh báo ngủ gật cho tài xế

> Đồ án môn Hệ thống giao thông thông minh (Intelligent Transportation Systems — ITS)

![Platform](https://img.shields.io/badge/Platform-Android-green) ![iOS](https://img.shields.io/badge/Platform-iOS-black) ![Duration](https://img.shields.io/badge/Duration-6%20weeks-blue) ![Team](https://img.shields.io/badge/Team-5%20members-orange)

## Mục lục

- [1. Tổng quan](#1-tổng-quan)
- [2. Kiến trúc ITS](#2-kiến-trúc-its)
- [3. Phân công nhân sự](#3-phân-công-nhân-sự)
- [4. Lộ trình 6 tuần](#4-lộ-trình-6-tuần)
- [5. Tiến độ tổng thể](#5-tiến-độ-tổng-thể)
- [6. Đánh giá hệ thống](#6-đánh-giá-hệ-thống)
- [7. Kiểm thử](#7-kiểm-thử)
- [8. Quản lý rủi ro](#8-quản-lý-rủi-ro)
- [9. Bảo vệ dữ liệu](#9-bảo-vệ-dữ-liệu)
- [10. Công nghệ](#10-công-nghệ)
- [11. Báo cáo và bàn giao](#11-báo-cáo-và-bàn-giao)
- [12. Quản lý dự án và tài liệu yêu cầu](#12-quản-lý-dự-án-và-tài-liệu-yêu-cầu)

## 1. Tổng quan

| Thông tin | Nội dung |
|---|---|
| Tên đề tài | Ứng dụng cảnh báo ngủ gật cho tài xế |
| Tên tiếng Anh | Driver Drowsiness Detection and Warning System |
| Sản phẩm | SafetyDriver |
| Thời gian | 6 tuần |
| Nhân sự | 5 thành viên |
| Nền tảng | Android và iOS |
| Nhóm dịch vụ ITS | AVCS / ADAS |

### 1.1. Bối cảnh và mục tiêu

SafetyDriver là ứng dụng dự kiến chạy trên Android và iOS. Ứng dụng sử dụng camera trước của điện thoại để giám sát các dấu hiệu buồn ngủ, mệt mỏi và suy giảm mức độ tỉnh táo của tài xế. Hệ thống ứng dụng Computer Vision và Edge AI để phân tích hình ảnh trực tiếp trên thiết bị, phát cảnh báo kịp thời và lưu lịch sử sự kiện.

### 1.2. Định vị trong ITS

- **AVCS (Advanced Vehicle Control and Safety Systems):** nhóm dịch vụ an toàn và điều khiển phương tiện tiên tiến.
- **ADAS (Advanced Driver Assistance Systems):** hệ thống hỗ trợ lái xe nâng cao.
- **DMS (Driver Monitoring System):** giám sát mức độ tỉnh táo, cảnh báo dấu hiệu suy giảm khả năng lái xe hoặc kiệt sức.
- **Mục tiêu ITS:** nâng cao an toàn giao thông thông qua cảm nhận, truyền thông, xử lý thông minh và cảnh báo chủ động.
- **Giới hạn:** chỉ hỗ trợ cảnh báo, không trực tiếp điều khiển phương tiện.

### 1.3. Phạm vi MVP — MoSCoW

| Ưu tiên | Chức năng |
|---|---|
| Must have | Bắt đầu/dừng giám sát, camera, nhận diện khuôn mặt, nhắm mắt kéo dài, ngáp, cảnh báo âm thanh/hình ảnh, Edge AI, thông báo lỗi giám sát, kiểm thử |
| Should have | Phát hiện gục đầu, lưu lịch sử, điều chỉnh độ nhạy |
| Could have | Thống kê, cảnh báo rung, gửi cảnh báo đến người thân khi được đồng ý |
| Won't have | Tự động phanh, điều khiển phương tiện, tích hợp trực tiếp hệ thống điều khiển ô tô |

## 2. Kiến trúc ITS

```mermaid
flowchart BT
    A["1. Perception — Camera trước"] --> B["2. Communication — Camera API / Data Pipeline"]
    B --> C["3. Processing — Computer Vision / Edge AI"]
    C --> D["4. Application — HMI / Cảnh báo / Lịch sử"]
```

| Lớp | Chức năng | Công nghệ đề xuất | Đầu ra |
|---|---|---|---|
| Perception | Thu nhận hình ảnh | Camera trước qua CameraX (Android) hoặc AVFoundation (iOS) | Video frames |
| Communication | Truyền frame và sự kiện nội bộ | Camera API, Native Bridge, Event Listener | Luồng dữ liệu |
| Processing | Tiền xử lý, nhận diện và phân loại trạng thái | MediaPipe Face Landmarker, dự phòng ML Kit, EAR, MAR, Head Pose, Edge AI | Trạng thái tài xế |
| Application | Hiển thị, cảnh báo, lưu lịch sử | React Native, TypeScript, SQLite | Cảnh báo và nhật ký |

Lớp truyền thông trong MVP chủ yếu là kết nối nội bộ trên điện thoại. Wi-Fi, 4G/5G và V2X là hướng mở rộng, không bắt buộc để giám sát hoạt động.

### 2.1. Phương pháp xử lý

| Phương pháp | Vai trò |
|---|---|
| Face Detection / Facial Landmarks | Phát hiện khuôn mặt và điểm đặc trưng |
| EAR | Đánh giá độ mở mắt |
| MAR | Đánh giá độ mở miệng, dấu hiệu ngáp |
| Head Pose | Ước lượng góc đầu, dấu hiệu gục đầu |
| Bộ đếm frame liên tục | Theo dõi riêng từng dấu hiệu qua các khung hình liên tiếp |

Ưu tiên mô hình landmarks đã huấn luyện sẵn để phân loại từng frame theo EAR, MAR và góc đầu.

### Quy tắc cảnh báo theo frame

Camera và bộ nhận diện trên Android và iOS cùng đặt mục tiêu **30 frame mỗi giây (30 FPS)**. Ứng dụng phát cảnh báo ngay khi một dấu hiệu đạt ngưỡng frame liên tục. Thời gian trôi qua không kích hoạt cảnh báo.

| Dấu hiệu | Điều kiện trên từng frame | Ngưỡng cảnh báo |
|---|---|---|
| Nhắm mắt | EAR cho thấy mắt nhắm | **45 frame liên tục** |
| Ngáp | MAR và đặc điểm miệng cho thấy đang ngáp | **45 frame liên tục** |
| Gục đầu | Góc cúi đầu vượt ngưỡng đã hiệu chỉnh | **60 frame liên tục** |

Nhắm mắt và ngáp có cùng ngưỡng 45 frame nhưng được đếm độc lập.

1. Mỗi dấu hiệu có một bộ đếm bắt đầu từ 0. Mỗi frame mới hợp lệ có dấu hiệu đó tăng bộ đếm tương ứng thêm 1. Các bộ đếm không cộng dồn với nhau.
2. Khi dấu hiệu biến mất hoặc không thể đánh giá, đặt lại bộ đếm tương ứng về 0. Nếu mất khuôn mặt, mất frame trong chuỗi hoặc dừng giám sát, đặt lại cả ba bộ đếm. Không đếm lại frame trùng.
3. Phát cảnh báo một lần tại frame vừa đạt ngưỡng. Các frame tiếp theo trong cùng chuỗi không tạo thêm cảnh báo cho dấu hiệu đó.

**Ví dụ** — Nhắm mắt 44 frame rồi mở mắt 1 frame sẽ đưa bộ đếm về 0. Nếu nhắm mắt lại, ứng dụng chỉ cảnh báo ở frame nhắm mắt thứ 45 của chuỗi mới. Ở 30 FPS, 45 frame tương ứng khoảng 1,5 giây. Nếu FPS thực tế giảm, thời gian chờ sẽ dài hơn.

### Phản hồi trên giao diện

| Trạng thái | Phản hồi |
|---|---|
| Normal | Hiển thị xanh |
| Potential Drowsiness | Hiển thị vàng |
| Drowsy | Cảnh báo âm thanh và hình ảnh đỏ |
| Face Not Detected | Thông báo không thể giám sát khuôn mặt |
| System Error | Thông báo lỗi camera/xử lý |

## 3. Phân công nhân sự

| Thành viên | Vai trò | Trách nhiệm | Bàn giao |
|---|---|---|---|
| TV1 | AI & Computer Vision | Landmarks, EAR, MAR, Head Pose, thuật toán | AI module |
| TV2 | Edge AI & Data Engineer | Camera, truyền frame, tối ưu, lưu trữ | Camera/Edge pipeline |
| TV3 | Mobile App & HMI | UI/UX, cảnh báo, màn hình giám sát và lịch sử | Ứng dụng Android và iOS |
| TV4 | QA & Evaluation | Dataset, test case, DR/FAR/TTD, bảo mật | Test report |
| TV5 | Project Manager & ITS Architect | Kiến trúc, yêu cầu, GitHub, tích hợp, báo cáo | SRS, kiến trúc, báo cáo |

TV1–TV3 phối hợp tích hợp kỹ thuật; TV4 kiểm thử độc lập; TV5 chịu trách nhiệm điều phối và nghiệm thu. Mỗi thành viên viết tài liệu cho module mình phụ trách.

## 4. Lộ trình 6 tuần

### Tuần 1 — Nghiên cứu và phân tích yêu cầu

| TV | Công việc | Deliverable |
|---|---|---|
| TV1 | Nghiên cứu EAR, MAR, bộ đếm frame, Head Pose; so sánh mô hình | AI research report |
| TV2 | Khảo sát CameraX và AVFoundation, Edge AI, truyền dữ liệu | Data pipeline design |
| TV3 | Phân tích HMI, thiết kế wireframe | Wireframe |
| TV4 | Định nghĩa KPI, thiết kế phương pháp kiểm thử | Test plan |
| TV5 | Định vị ADAS/AVCS, WBS, phạm vi MVP, kiến trúc 4 lớp | Charter, WBS, architecture |

**Nghiệm thu:** thống nhất proposal, yêu cầu chức năng/phi chức năng, Use Case, kiến trúc và công nghệ.

### Tuần 2 — Phát triển module nền tảng

| TV | Công việc | Deliverable |
|---|---|---|
| TV1 | Face Detection, landmarks, thử EAR/MAR trên ảnh/video | AI Prototype V1 |
| TV2 | Tích hợp CameraX (Android) và AVFoundation (iOS), xử lý quyền camera và chuẩn hóa frame | Camera Pipeline V1 |
| TV3 | Figma, khởi tạo app, Home và Monitoring Screen | App V1 |
| TV4 | Thu thập dữ liệu có đồng ý, gán nhãn, test case | Dataset V1 |
| TV5 | GitHub, branch, issue, SRS, sơ đồ luồng dữ liệu | Repository, SRS, DFD |

**Nghiệm thu:** camera nhận được frame, AI nhận diện khuôn mặt trên dữ liệu thử nghiệm.

### Tuần 3 — Thuật toán và Edge AI

| TV | Công việc | Deliverable |
|---|---|---|
| TV1 | EAR/MAR, thử Head Pose, đếm frame liên tục cho từng dấu hiệu | Detection Module V1 |
| TV2 | Tích hợp AI trên Android và iOS, tối ưu frame và bộ nhớ | Edge Pipeline V1 |
| TV3 | Hiển thị trạng thái và lỗi giám sát | Monitoring Screen V2 |
| TV4 | Kiểm thử từng dấu hiệu, DR/FAR sơ bộ | AI Evaluation V1 |
| TV5 | Điều phối tích hợp, cập nhật Sequence Diagram | Integration Report V1 |

**Nghiệm thu:** trên cả Android và iOS, hình ảnh từ camera được AI xử lý trên thiết bị và trạng thái tài xế hiển thị trên giao diện.

### Tuần 4 — Tích hợp cảnh báo và MVP

| TV | Công việc | Deliverable |
|---|---|---|
| TV1 | Kiểm tra mốc 45 frame cho nhắm mắt và ngáp, 60 frame cho gục đầu | AI Module V2 |
| TV2 | Truyền sự kiện, lưu trữ cục bộ, tối ưu FPS | Alert Pipeline, Storage |
| TV3 | Âm thanh, hình ảnh, lịch sử, bắt đầu/dừng | App MVP |
| TV4 | End-to-End test, mất khuôn mặt, âm thanh, lịch sử | Integration Test Report |
| TV5 | Merge, rà soát phạm vi và nghiệm thu | MVP Checklist |

**Nghiệm thu:** hoàn thành chu trình camera → xử lý → phát hiện → cảnh báo; lưu lịch sử nếu triển khai.

### Tuần 5 — Kiểm thử và tối ưu

| TV | Công việc | Deliverable |
|---|---|---|
| TV1 | Tối ưu thiếu sáng, kính, góc mặt, báo động giả | AI Final |
| TV2 | Đo FPS, độ trễ, RAM, CPU, nhiệt độ, offline | Optimization Report |
| TV3 | Cải thiện HMI, sửa lỗi giao diện và vòng đời | App Beta |
| TV4 | Kiểm thử độc lập, đo DR/FAR/TTD/MTTD, quyền riêng tư | Performance Report |
| TV5 | Phân tích kết quả, đối chiếu mục tiêu ITS, quản lý lỗi | ITS Evaluation |

**Nghiệm thu:** có số liệu thực tế và danh sách tiêu chí đạt/chưa đạt.

### Tuần 6 — Bàn giao và bảo vệ

| TV | Công việc | Deliverable |
|---|---|---|
| TV1 | Tài liệu thuật toán, ngưỡng và hạn chế | AI Documentation |
| TV2 | Kiến trúc kỹ thuật, đóng gói, hướng dẫn cài đặt | APK Android, bản thử nghiệm iOS và hướng dẫn cài đặt cho từng nền tảng |
| TV3 | Hoàn thiện UI, chuẩn bị demo | Final App, Demo Script |
| TV4 | Regression test, tổng hợp kết quả | Final Test Report |
| TV5 | Tổng hợp báo cáo, slide, GitHub Release, diễn tập | Final Report, Presentation |

**Nghiệm thu:** bàn giao sản phẩm, mã nguồn, báo cáo, slide, video demo và hướng dẫn sử dụng.

## 5. Tiến độ tổng thể

**Ký hiệu:** ● thực hiện; ○ hỗ trợ/hoàn thiện; ✓ nghiệm thu dự kiến.

| Hạng mục | T1 | T2 | T3 | T4 | T5 | T6 |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| Lý thuyết ITS, yêu cầu | ● | ✓ | | | | |
| Kiến trúc 4 lớp | ● | ○ | ○ | ✓ | | |
| Dataset | ● | ● | ○ | | | |
| Camera pipeline | | ● | ● | ✓ | | |
| Computer Vision | | ● | ● | ○ | ✓ | |
| Thuật toán buồn ngủ | | ○ | ● | ● | ✓ | |
| Edge AI | | ○ | ● | ● | ✓ | |
| UI/UX | ● | ● | ✓ | | | |
| Mobile App | | ● | ● | ● | ○ | ✓ |
| Cảnh báo, lịch sử | | | ○ | ● | ✓ | |
| Tích hợp | | | ● | ● | ○ | ✓ |
| Kiểm thử chức năng | | ○ | ● | ● | ● | ✓ |
| KPI và quyền riêng tư | | ○ | ○ | ○ | ● | ✓ |
| Báo cáo | ● | ○ | ○ | ○ | ● | ✓ |
| Slide, demo | | | | | ○ | ● |

### Milestones

- [ ] M1 — Tuần 1: Phân tích và thiết kế.
- [ ] M2 — Tuần 2: Camera và AI prototype độc lập.
- [ ] M3 — Tuần 3: Nhận diện trên thiết bị.
- [ ] M4 — Tuần 4: MVP hoàn chỉnh.
- [ ] M5 — Tuần 5: Kiểm thử và đánh giá.
- [ ] M6 — Tuần 6: Bàn giao và bảo vệ.

## 6. Đánh giá hệ thống

### 6.1. Confusion Matrix

| | Có dấu hiệu | Không có dấu hiệu |
|---|---|---|
| Có cảnh báo | TP | FP |
| Không cảnh báo | FN | TN |

### 6.2. Công thức

- **DR:** `TP / (TP + FN) × 100%`.
- **FAR:** `FP / (FP + TN) × 100%` (tỷ lệ mẫu âm tính bị cảnh báo nhầm; có thể bổ sung số báo động giả/giờ).
- **TTD:** `t_detection - t_onset`.
- **MTTD:** `sum(TTD) / n`, với n là số sự kiện phát hiện thành công.
- **Alert Latency:** thời gian từ lúc xác nhận sự kiện đến lúc phát cảnh báo thực tế, khác với TTD.

### 6.3. KPI nghiệm thu đề xuất

| Chỉ số | Mục tiêu |
|---|---|
| DR | ≥ 90% |
| FAR | ≤ 10% |
| TTD / MTTD | Báo cáo theo từng loại dấu hiệu |
| Alert Latency | ≤ 2 giây sau khi xác nhận |
| Processing FPS | 30 FPS cho cả thu hình và nhận diện. Ghi nhận FPS thực tế và số frame bị mất |
| Stability | ≥ 30 phút không crash |
| Offline | Giám sát và cảnh báo không cần Internet |
| Privacy | Không lưu/truyền video thô khi giám sát |
| Compatibility | Kiểm thử và công bố ít nhất 1 cấu hình Android và 1 cấu hình iOS |

TTD, MTTD và độ trễ chỉ dùng để đánh giá hiệu năng sau khi chạy thử. Các KPI là mục tiêu, không phải kết quả đã đo. Báo cáo cả sự kiện bỏ sót và trường hợp không thể giám sát; không loại bỏ chúng một cách tùy tiện.

## 7. Kiểm thử

Chạy TC01–TC20 trên cả Android và iOS. Ghi riêng kết quả và các KPI cho từng thiết bị, kèm tên máy và phiên bản hệ điều hành.

| ID | Kịch bản | Kết quả mong đợi |
|---|---|---|
| TC01 | Tỉnh táo | Không cảnh báo |
| TC02 | Chớp mắt tự nhiên | Không cảnh báo |
| TC03 | Nhắm mắt liên tục 46 frame | Không cảnh báo ở frame 1–44, cảnh báo ở frame 45, không phát lại ở frame 46 |
| TC04 | Ngáp liên tục 46 frame | Không cảnh báo ở frame 1–44, cảnh báo ở frame 45, không phát lại ở frame 46 |
| TC05 | Gục đầu liên tục 61 frame (nếu triển khai) | Không cảnh báo ở frame 1–59, cảnh báo ở frame 60, không phát lại ở frame 61 |
| TC06 | Nói chuyện | Hạn chế cảnh báo giả |
| TC07 | Kính trong suốt | Duy trì nhận diện |
| TC08 | Kính râm | Thông báo giới hạn nếu không quan sát được mắt |
| TC09 | Thiếu sáng | Nhận diện hoặc thông báo chất lượng kém |
| TC10 | Quay mặt | Thông báo mất khuôn mặt |
| TC11 | Mất Internet | Tiếp tục giám sát |
| TC12 | Từ chối quyền camera | Thông báo phù hợp |
| TC13 | Chạy liên tục 30 phút | Không crash |
| TC14 | Nhiều sự kiện | Cảnh báo/lịch sử chính xác |
| TC15 | Dừng giám sát | Giải phóng camera |
| TC16 | Kiểm tra lưu trữ | Không lưu video thô trái chính sách |
| TC17 | Nhắm 44 frame, mở 1 frame, nhắm tiếp 44 frame | Không cảnh báo, bộ đếm mắt bằng 44 |
| TC18 | Mất frame hoặc mất khuôn mặt sau 44 frame nhắm mắt | Đếm lại từ đầu khi có hình ảnh hợp lệ |
| TC19 | Gửi lại frame nhắm mắt thứ 44 | Bộ đếm vẫn là 44, chưa cảnh báo |
| TC20 | Ngắt chuỗi ngáp hoặc gục đầu ngay trước ngưỡng rồi lặp lại dấu hiệu | Đếm lại từ 1, không cộng với chuỗi trước |

### Dataset đề xuất

| Nhóm | Số mẫu |
|---|---:|
| Tỉnh táo | 50 |
| Nhắm mắt kéo dài | 25 |
| Ngáp mô phỏng | 15 |
| Gục đầu mô phỏng | 10 |
| **Tổng** | **100** |

Điều chỉnh cơ cấu nếu Head Pose nằm ngoài phiên bản cuối. Tách dữ liệu hiệu chỉnh và đánh giá, ưu tiên tách theo người tham gia. Chỉ mô phỏng trong môi trường an toàn, không thử nghiệm hành vi buồn ngủ khi đang lái xe. Dữ liệu mô phỏng không chứng minh khả năng phát hiện buồn ngủ thực tế trên đường.

## 8. Quản lý rủi ro

| Rủi ro | Mức ảnh hưởng | Phương án | TV |
|---|---|---|---|
| Thiếu sáng | Cao | Tiền xử lý, kiểm tra chất lượng, thông báo giới hạn | 1, 2 |
| Đeo kính | Cao | Kiểm thử nhiều loại kính, kết hợp dấu hiệu, thông báo che khuất | 1 |
| Góc mặt | Trung bình | Ước lượng góc, hướng dẫn đặt camera | 1, 3 |
| Chớp mắt gây báo động giả | Cao | Chỉ cảnh báo khi nhắm mắt đủ 45 frame liên tục | 1 |
| Nhầm ngáp với nói chuyện | Trung bình | Kiểm tra MAR và đếm frame ngáp liên tục | 1 |
| Độ trễ cao | Cao | Edge AI, giảm độ phân giải, theo dõi frame bị mất | 2 |
| Camera đen/không có frame | Cao | Kiểm tra quyền camera, vòng đời ứng dụng và luồng hình ảnh trên máy Android và iPhone thật | 2, 3 |
| Head Pose thiếu dữ liệu | Trung bình | Kiểm tra landmark; ưu tiên EAR/MAR | 1, 2 |
| Không có âm thanh | Cao | Kiểm tra audio focus, vòng đời phát âm thanh | 3 |
| Nóng máy, hao pin | Trung bình | Tối ưu tần suất suy luận, giải phóng tài nguyên | 2 |
| Thiếu dữ liệu | Cao | Dataset có giấy phép, thu thập có đồng ý | 4 |
| Rò rỉ dữ liệu | Rất cao | On-device, không lưu video, giới hạn truy cập | 2, 5 |
| Git conflict | Trung bình | Branch, PR, code review | 5 |
| Chậm tích hợp | Cao | Tích hợp từ tuần 3, ưu tiên Must have | 5 |

## 9. Bảo vệ dữ liệu

- Privacy by Design và Data Minimization.
- Xin quyền camera, giải thích mục đích xử lý và cho phép dừng giám sát.
- Xử lý hình ảnh trên thiết bị; không lưu hoặc tự động tải video thô lên cloud.
- Chỉ lưu metadata sự kiện cần thiết; cho phép xóa lịch sử.
- Quy định thời hạn lưu và quyền truy cập dữ liệu kiểm thử; không đưa video khuôn mặt cá nhân lên repository công khai.
- Mã hóa kết nối nếu mở rộng truyền dữ liệu ra ngoài.
- Không sử dụng camera để xác minh danh tính.

## 10. Công nghệ

| Thành phần | Đề xuất |
|---|---|
| UI/UX | Figma |
| Mobile | React Native, Expo Development Build, TypeScript |
| Native camera | Kotlin và CameraX (Android), Swift và AVFoundation (iOS) |
| Computer Vision | MediaPipe Face Landmarker, dự phòng ML Kit |
| AI thử nghiệm | Python, OpenCV; TensorFlow Lite nếu cần |
| Storage | SQLite |
| IDE | VS Code, Android Studio (Android), Xcode (iOS) |
| Version control | Git, GitHub |
| Project management | GitHub Projects hoặc Trello |
| Performance | Android Studio Profiler (Android), Instruments (iOS) |
| Data analysis | Pandas, Matplotlib |
| Modeling | Draw.io, PlantUML, Freeplane |

## 11. Báo cáo và bàn giao

### 11.1. Outline báo cáo

| Chương | Nội dung | Phụ trách |
|---|---|---|
| 1 | Tổng quan, mục tiêu, phạm vi | TV5 |
| 2 | ITS, ADAS/AVCS, DMS, AI | TV1, TV5 |
| 3 | SRS, Use Case | TV5 |
| 4 | Kiến trúc 4 lớp, DFD, Sequence, Class Diagram | TV2, TV5 |
| 5 | Thuật toán nhận diện | TV1 |
| 6 | Triển khai camera, Edge AI, app, cảnh báo | TV2, TV3 |
| 7 | Kiểm thử và KPI | TV4 |
| 8 | Kết luận, hạn chế, hướng phát triển | Cả nhóm |

### 11.2. Checklist bàn giao

- [ ] APK Android và bản thử nghiệm iOS kèm hướng dẫn cài đặt cho từng nền tảng.
- [ ] Mã nguồn trên GitHub.
- [ ] Kiến trúc ITS, SRS, sơ đồ hệ thống.
- [ ] Dataset được phép chia sẻ hoặc mô tả dataset và nhãn.
- [ ] Test case, báo cáo DR/FAR/TTD/MTTD.
- [ ] Báo cáo Word/PDF, slide, video demo.
- [ ] Hướng dẫn cài đặt, sử dụng và báo cáo đóng góp.

### 11.3. Thang điểm tham khảo

| Tiêu chí | Trọng số |
|---|---:|
| Lý thuyết ITS | 15% |
| Yêu cầu và kiến trúc | 15% |
| AI/Computer Vision | 20% |
| Sản phẩm và tích hợp | 20% |
| Kiểm thử và KPI | 15% |
| Quyền riêng tư | 5% |
| Báo cáo và demo | 5% |
| Quản lý và đóng góp | 5% |

## 12. Quản lý dự án và tài liệu yêu cầu

Các tài liệu điều phối, đặc tả và kiến trúc cho tuần 1 nằm trong `docs/`:

- [WBS, lộ trình, quy ước Git và quản lý rủi ro](docs/project-management/WBS.md)
- [Bảng công việc dạng CSV để nhập vào GitHub Projects](docs/project-management/PROJECT_BOARD.csv)
- [Báo cáo tuần 1 và checkpoint 25/12/2026](docs/project-management/Weekly_Report.md)
- [Đặc tả yêu cầu phần mềm (SRS)](docs/requirements/SRS.md)
- [Kiến trúc ITS bốn lớp và luồng dữ liệu](docs/architecture/System_Architecture.md)

Ngày 27/12/2026, cả bảy đầu việc tuần 1 đã có hồ sơ để rà soát. SD-03 chờ quyền Figma. Xem [điều kiện chốt M1](docs/project-management/Weekly_Report.md) và [hồ sơ bàn giao theo từng issue](docs/project-management/Handover.md). Trạng thái CSV được cập nhật thủ công.

---

**Lưu ý:** README này là kế hoạch thực hiện, không xác nhận các chức năng đã hoàn thành. Công nghệ, KPI và thang điểm là đề xuất dựa trên yêu cầu đồ án và tài liệu SafetyDriver; chưa đối chiếu đầy đủ giáo trình ITS gốc. SafetyDriver là nguyên mẫu hỗ trợ cảnh báo, chưa được chứng nhận an toàn phương tiện và không thay thế trách nhiệm lái xe an toàn.
