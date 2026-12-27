# Kiến trúc hệ thống SafetyDriver

**Phiên bản:** 0.1 — dự thảo tuần 1  
**Mục tiêu:** Android và iOS, xử lý hình ảnh trên thiết bị, mục tiêu 30 FPS.

## Kiến trúc ITS bốn lớp

```mermaid
flowchart BT
  P["Perception<br/>Camera trước"] --> C["Communication<br/>Frame pipeline nội bộ"]
  C --> X["Processing<br/>Landmarks và bộ đếm frame"]
  X --> A["Application<br/>HMI, cảnh báo, lịch sử"]
```

| Lớp | Trách nhiệm | Thành phần/phương án | Đầu ra |
|---|---|---|---|
| Perception | Thu nhận frame từ camera trước sau khi được cấp quyền. | CameraX/Android, AVFoundation/iOS hoặc giải pháp đa nền tảng sau khảo sát. | Frame có thứ tự và thông tin thời điểm. |
| Communication | Chuyển frame nội bộ từ camera tới xử lý và trạng thái tới giao diện. | Pipeline nền tảng/native bridge; loại frame trùng, phát hiện gián đoạn. | Frame hợp lệ, sự kiện trạng thái. |
| Processing | Phát hiện mặt/landmarks, ước lượng EAR/MAR/Head Pose, cập nhật bộ đếm độc lập. | MediaPipe Face Landmarker hoặc ML Kit (cần chốt). | Normal, Potential Drowsiness, Drowsy, Face Not Detected, System Error. |
| Application | Điều khiển phiên giám sát, hiển thị trạng thái/cảnh báo, lịch sử tùy phạm vi. | React Native + TypeScript; SQLite nếu lưu lịch sử. | HMI, cảnh báo âm thanh/hình ảnh, metadata sự kiện. |

Communication trong MVP là kết nối nội bộ trên điện thoại. Wi-Fi, 4G/5G, V2X và điều khiển xe không thuộc phạm vi.

## Luồng dữ liệu và điều khiển

```mermaid
sequenceDiagram
  actor Driver as Tài xế
  participant App as Ứng dụng/HMI
  participant Cam as Camera
  participant AI as Xử lý trên thiết bị
  participant Store as SQLite (nếu bật lịch sử)
  Driver->>App: Cấp quyền và bắt đầu giám sát
  App->>Cam: Mở camera trước
  loop Mỗi frame mới
    Cam->>AI: Frame có thứ tự
    AI->>AI: Kiểm tra mặt, landmarks và bộ đếm riêng
    AI-->>App: Trạng thái hoặc cảnh báo khi chạm ngưỡng
    opt Có sự kiện và lịch sử được triển khai
      App->>Store: Lưu metadata tối thiểu
    end
  end
  Driver->>App: Dừng giám sát
  App->>Cam: Giải phóng camera
  App->>AI: Đặt lại các bộ đếm
```

## Quy tắc pipeline và lỗi

- Đếm frame mới duy nhất; frame trùng bị bỏ qua. Frame bị mất/gián đoạn trong chuỗi đặt cả ba bộ đếm về 0.
- Không có khuôn mặt: báo `Face Not Detected`, dừng cập nhật và đặt cả ba bộ đếm về 0.
- Không thể đánh giá một dấu hiệu: đặt bộ đếm dấu hiệu đó về 0; không suy diễn rằng tài xế bình thường.
- Camera/AI lỗi: báo `System Error`, ngừng cảnh báo phát hiện và giải phóng tài nguyên khi dừng/khôi phục.
- Giữ xử lý ảnh trên thiết bị. Lịch sử chỉ lưu metadata sự kiện, có chức năng xóa; không lưu frame/video.

## Ranh giới tin cậy và an toàn

Camera và xử lý hình ảnh nằm trên thiết bị; repository chỉ chứa mã/tài liệu, không chứa video khuôn mặt hoặc dữ liệu cá nhân. Không gửi sự kiện ra ngoài trong MVP. Chức năng liên lạc ngoài thiết bị nếu được bổ sung cần mục đích, đồng ý, bảo vệ kết nối và giới hạn dữ liệu được xác định trước.

## Quyết định còn mở

| Quyết định | Phụ trách | Hạn dự kiến | Trạng thái |
|---|---|---|---|
| MediaPipe Face Landmarker, dự phòng ML Kit | TV1 | 27/12/2026 | Đề xuất thử nghiệm, chờ duyệt |
| CameraX và AVFoundation qua adapter native, dự phòng VisionCamera | TV2 | 27/12/2026 | Đề xuất thử nghiệm, chờ duyệt |
| SQLite schema và phạm vi lịch sử | TV2, TV5 | Tuần 2 | Chưa chốt |
| Thiết bị và ngưỡng EAR/MAR/góc đầu | TV1, TV4 | Tuần 2–3 | Chưa chốt |

## Sơ đồ luồng dữ liệu (DFD mức 1)

```mermaid
flowchart LR
  U[Tài xế] -->|Yêu cầu bắt đầu hoặc dừng| A((1.0 Quản lý phiên))
  A -->|Yêu cầu quyền| OS[Hệ điều hành]
  OS -->|Kết quả cấp quyền| A
  A -->|Trạng thái phiên| B((2.0 Nhận và kiểm tra frame))
  C[Camera trước] -->|Ảnh và thời điểm lấy mẫu| B
  B -->|Frame mới hoặc thông tin gián đoạn| D((3.0 Nhận diện và đếm))
  D -->|Trạng thái và sự kiện chạm ngưỡng| E((4.0 Hiển thị và cảnh báo))
  A -->|Quyền và lỗi phiên| E
  E -->|Phản hồi và lý do cảnh báo| U
  D -->|Metadata sự kiện nếu bật lịch sử| S[(D1 SQLite)]
  U -->|Yêu cầu xem hoặc xóa| H((5.0 Quản lý lịch sử))
  H -->|Truy vấn hoặc lệnh xóa| S
  S -->|Bản ghi và kết quả thao tác| H
  H -->|Danh sách cập nhật| U
```

Ảnh chỉ được xử lý trong bộ nhớ trên thiết bị. D1 và tiến trình 5.0 phụ thuộc quyết định về FR-08. Khi phiên kết thúc, tiến trình 2.0 ngừng cấp frame và báo kết thúc cho 3.0 để đặt lại cả ba bộ đếm.
