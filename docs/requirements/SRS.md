# Đặc tả yêu cầu phần mềm (SRS)

**Sản phẩm:** SafetyDriver  
**Phiên bản:** 0.1 — bản dự thảo tuần 1  
**Thời gian dự án:** 6 tuần; kế hoạch tuần 1: 21–27/12/2026

## 1. Mục đích và phạm vi

SafetyDriver là ứng dụng hỗ trợ giám sát dấu hiệu buồn ngủ bằng camera trước, xử lý hình ảnh trên thiết bị và cảnh báo tài xế. Đây là nguyên mẫu hỗ trợ lái xe, không điều khiển phương tiện và không thay thế trách nhiệm lái xe an toàn.

### Trong phạm vi MVP

- Android và iOS; xin quyền camera trước khi bắt đầu giám sát.
- Bắt đầu/dừng giám sát, kiểm tra khuôn mặt và báo trạng thái camera/nhận diện.
- Ước lượng nhắm mắt (EAR), ngáp (MAR) và gục đầu (Head Pose).
- Đếm liên tục độc lập theo frame: 45 frame cho nhắm mắt, 45 cho ngáp, 60 cho gục đầu; mục tiêu camera là 30 FPS.
- Phát một cảnh báo âm thanh/hình ảnh khi từng bộ đếm lần đầu đạt ngưỡng.
- Xử lý hình ảnh cục bộ. Lưu metadata sự kiện nếu chức năng lịch sử được triển khai.

### Ngoài phạm vi MVP

Tự động phanh/điều khiển xe, tích hợp trực tiếp ECU, nhận dạng danh tính và tải video thô lên cloud. Gửi thông báo cho người thân là tùy chọn, cần đồng ý rõ ràng và không phải điều kiện nghiệm thu MVP.

## 2. Người dùng và giả định

- Tài xế sử dụng điện thoại đặt cố định, camera nhìn được khuôn mặt.
- Các thành viên phát triển và kiểm thử trên thiết bị Android/iOS có sẵn.
- MediaPipe Face Landmarker, ML Kit và các công nghệ camera đang là phương án khảo sát; nhóm chốt lựa chọn sau đánh giá tuần 1.
- Ngưỡng đặc trưng EAR/MAR/góc đầu phải hiệu chỉnh bằng dữ liệu phù hợp; ngưỡng frame trong tài liệu này là tiêu chí tuần 1 đã thống nhất.

## 3. Yêu cầu chức năng

| ID | Yêu cầu | Ưu tiên | Tiêu chí nghiệm thu |
|---|---|---|---|
| FR-01 | Ứng dụng giải thích mục đích và xin quyền camera trước khi dùng camera. | Must | Từ chối quyền không làm ứng dụng treo; chỉ bắt đầu khi quyền được cấp. |
| FR-02 | Người dùng có thể bắt đầu và dừng giám sát. | Must | Khi dừng, camera được giải phóng và các bộ đếm về 0. |
| FR-03 | Hệ thống xử lý frame hợp lệ và xác định khuôn mặt/trạng thái có thể đánh giá. | Must | Mất khuôn mặt hiển thị trạng thái không thể giám sát. |
| FR-04 | Theo dõi riêng chuỗi nhắm mắt, ngáp và gục đầu. | Must | Ngưỡng tương ứng là 45, 45 và 60 frame liên tiếp. |
| FR-05 | Đặt lại bộ đếm liên quan khi dấu hiệu mất; đặt lại cả ba khi mất mặt, gián đoạn luồng hoặc dừng. | Must | Chuỗi bị ngắt không phát cảnh báo; frame trùng không được đếm lại. |
| FR-06 | Phát một cảnh báo khi bộ đếm chạm ngưỡng, không lặp trong cùng chuỗi. | Must | Phát tại frame thứ 45/45/60; frame kế tiếp trong chuỗi không tạo cảnh báo mới. |
| FR-07 | Hiển thị trạng thái bình thường, nguy cơ, buồn ngủ, mất mặt và lỗi hệ thống. | Must | Mỗi trạng thái có thông báo dễ phân biệt; lỗi không bị báo như trạng thái bình thường. |
| FR-08 | Lưu và cho phép xem/xóa metadata lịch sử sự kiện (nếu đưa vào MVP). | Should | Không lưu video; bản ghi có thời điểm, loại sự kiện và thông tin tối thiểu cần thiết. |

## 4. Yêu cầu phi chức năng

| ID | Yêu cầu | Cách xác nhận |
|---|---|---|
| NFR-01 | Mục tiêu xử lý 30 FPS trên thiết bị mục tiêu. | Đo FPS theo thiết bị; báo cáo kết quả thực tế và điều kiện đo. |
| NFR-02 | Hình ảnh được xử lý trên thiết bị; không lưu hoặc tự tải video thô. | Rà soát luồng dữ liệu và quyền lưu trữ/mạng. |
| NFR-03 | Giám sát có thể dừng; camera và tài nguyên được giải phóng khi dừng/lỗi. | Kiểm tra vòng đời ứng dụng và trạng thái quyền. |
| NFR-04 | Giao diện và hành vi cốt lõi nhất quán trên Android/iOS. | Kiểm tra trên danh sách thiết bị được TV4 chốt. |
| NFR-05 | Khi camera, AI hoặc luồng frame lỗi, ứng dụng báo lỗi rõ ràng và không phát hiện giả. | Kiểm thử lỗi camera, mất mặt, mất frame và khôi phục. |
| NFR-06 | Kết quả phải được đánh giá bằng DR, FAR, TTD/MTTD và FPS; không tuyên bố an toàn/chứng nhận khi chưa có bằng chứng. | Test report ghi cách đo, mẫu dữ liệu, thiết bị và giới hạn. |

## 5. Quy tắc thuật toán đã chốt

1. Mỗi dấu hiệu có một bộ đếm frame riêng; chỉ frame mới, hợp lệ mới được tính.
2. Frame có dấu hiệu tăng bộ đếm tương ứng; dấu hiệu biến mất/không đánh giá được đặt bộ đếm đó về 0.
3. Mất khuôn mặt, mất frame trong chuỗi hoặc dừng giám sát đặt cả ba bộ đếm về 0.
4. Cảnh báo một lần tại frame chạm ngưỡng. Thời gian trôi qua không kích hoạt cảnh báo.
5. 30 FPS là mục tiêu đo, không phải giả định bảo đảm trên mọi thiết bị. 45/60 frame tương ứng khoảng 1,5/2 giây ở đúng 30 FPS.

## 6. Chưa chốt và phụ thuộc

- Ngưỡng EAR, MAR và góc cúi đầu; cần khảo sát/hiệu chỉnh và TV4 đánh giá.
- Lựa chọn thư viện landmarks, camera và cách tích hợp native đa nền tảng.
- Danh sách thiết bị, nguồn dữ liệu có giấy phép/đồng ý và tiêu chí KPI định lượng.
- Lịch sử sự kiện là Should-have; TV5 và nhóm xác nhận khả năng trong tuần 2.

## 7. Truy vết

| Hạng mục | Tài liệu liên quan |
|---|---|
| Kiến trúc, pipeline | [System Architecture](../architecture/System_Architecture.md) |
| Công việc và người phụ trách | [WBS](../project-management/WBS.md), [Project Board](../project-management/PROJECT_BOARD.csv) |
| Kế hoạch/ca kiểm thử | TV4 bàn giao `docs/testing/Test_Plan.md`, `Test_Cases.xlsx`, `Dataset_Plan.md` theo kế hoạch tuần 1. |

