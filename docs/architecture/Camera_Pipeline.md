# SafetyDriver · Thiết kế camera và luồng xử lý trên thiết bị

**Phụ trách:** TV2 — Camera, Edge AI & Data Engineer  
**Giai đoạn:** Tuần 1 (21–27/12/2026) · **Phiên bản:** 0.1 — thiết kế đề xuất  
**Tài liệu liên quan:** [README](../../README.md) · [Kiến trúc hệ thống](System_Architecture.md) · [Thuật toán TV1](../ai/Detection_Algorithm.md) · [Thiết kế SQLite](Database_Design.md)

## 1. Mục tiêu và phạm vi

Camera trước thu hình vùng tài xế, chuyển từng frame đến mô-đun AI trên chính điện thoại, nhận kết quả đánh giá và chuyển trạng thái/cảnh báo tới ứng dụng React Native. Lịch sử chỉ lưu metadata sự kiện vào SQLite. Toàn bộ vòng giám sát hoạt động offline; không ghi video, tải ảnh lên máy chủ hoặc nhận diện danh tính.

Yêu cầu chung của nhóm:

| Yêu cầu | Thiết kế TV2 |
|---|---|
| Android và iOS | API camera native, giao tiếp chung với TypeScript |
| Camera trước | Chọn camera theo hướng front; kiểm tra khả năng và quyền trước khi khởi động |
| Mục tiêu 30 FPS | 30 FPS thu hình và 30 FPS xử lý; đo riêng cả hai, không khẳng định đã đạt |
| Ba bộ đếm độc lập | TV1 xử lý EYE 45, YAWN 45, NOD 60 (nếu triển khai Head Pose); không cộng chéo |
| Liên tục giữa các frame | ID nguồn, phát hiện khoảng trống, loại trùng và kết quả cũ; reset đúng quy tắc TV1 |
| Trải nghiệm | Xem preview, nhận trạng thái/chỉ thị chất lượng; cảnh báo không phụ thuộc ghi DB |
| Quyền riêng tư | Frame chỉ trong bộ nhớ, không đưa ảnh thô qua JS bridge hoặc ghi xuống đĩa |

Tài liệu này xác định giải pháp và hợp đồng giao tiếp để thực hiện prototype tuần 2; chưa phải kết quả benchmark, chưa chứng minh khả năng phát hiện buồn ngủ thật.

## 2. Khảo sát công nghệ camera

CameraX và AVFoundation cung cấp API native tương ứng trên Android/iOS. React Native VisionCamera là lớp thư viện camera đa nền tảng tích hợp React Native; không phải hệ điều hành camera thứ ba.

| Tiêu chí | CameraX (Android) | AVFoundation (iOS) | React Native VisionCamera |
|---|---|---|---|
| Ngôn ngữ | Kotlin/Java | Swift/Objective-C | TypeScript/JS + worklet và native plugin |
| Nền tảng | Android | iOS | Android và iOS |
| Camera trước / preview | CameraSelector.DEFAULT_FRONT_CAMERA, Preview | AVCaptureDevice front, AVCaptureSession + preview layer | Chọn thiết bị front, camera preview chung |
| Nhận frame | ImageAnalysis, ImageProxy, analyzer trên executor | AVCaptureVideoDataOutput, CMSampleBuffer, delegate queue | Frame Output; API V1–V4 gọi Frame Processor |
| 30 FPS | Chọn dải FPS, tổ hợp use case/resolution được máy hỗ trợ; phụ thuộc tải | Kiểm tra active format và FPS range; cấu hình duration phù hợp | Chọn cấu hình thiết bị/đầu ra hỗ trợ 30 FPS; native/worklet phải theo kịp |
| Frame mất | Backpressure; KEEP_ONLY_LATEST có thể bỏ frame trước analyzer. Muốn biết khoảng trống nguồn cần kiểm chứng metadata/callback native | Có delegate didDrop; phân biệt ảnh đến muộn, thiếu buffer, gián đoạn | API Frame Output hiện hành có onFrameDropped và tùy chọn drop khi bận; cần xác minh phiên bản, thứ tự và khả năng quan sát mất frame |
| Edge AI | Gọi native MediaPipe/ML Kit với buffer hoặc ảnh đã chuẩn hóa | Gọi native MediaPipe/ML Kit từ pixel buffer | Gọi AI qua native plugin; không chạy suy luận nặng trên React JS/UI thread |
| Bộ nhớ | Phải đóng ImageProxy sau khi xử lý xong | Giữ/giải phóng sample buffer đúng vòng đời; không tích lũy buffer | Giải phóng frame theo API phiên bản (ví dụ dispose ở Frame Output mới) |
| Expo | Viết native module / config tương thích, development build | Viết native module / config tương thích, development build | Tích hợp RN nhanh hơn nếu SDK/RN/worklets tương thích; cần development build |
| Ưu điểm | Kiểm soát lifecycle và chiến lược phân tích trên Android | Kiểm soát chi tiết đầu ra/callback drop và camera iOS | Giảm mã nền tảng cho preview, quyền và lifecycle |
| Hạn chế | Mã riêng cho Android; không mặc định biết mọi drop tại sensor | Mã riêng cho iOS, cần môi trường ký/build | Phụ thuộc phiên bản và plugin native; API thay đổi, không tự bảo đảm đủ 30 FPS |

**Đề xuất tuần 1:** Chọn CameraX + AVFoundation làm baseline cho lớp Perception, phù hợp lộ trình README tuần 2. Dùng một Camera Adapter chung cho ứng dụng React Native/TypeScript (TV3). Không cần cài cả ba thư viện để chạy song song. VisionCamera là phương án thay thế cho lớp camera nếu thử nghiệm xác nhận đủ khả năng theo dõi frame bị bỏ trước xử lý, đúng vòng đời và tương thích với Expo Development Build/AI native của nhóm. Chỉ khóa phiên bản SDK và thư viện sau khi TV1–TV3 build chung thành công trên cả hai nền tảng.

Lý do: vấn đề trọng tâm không chỉ là hiển thị camera, mà là giữ chuỗi frame có nguồn gốc rõ. Với ứng dụng cảnh báo theo 45/60 frame liên tục, mất frame mà ứng dụng không biết có thể làm hệ thống cộng nhầm hai chuỗi; ưu tiên khả năng quan sát dữ liệu và kiểm soát native hơn giảm số dòng code.

### 2.1. Cấu hình khởi đầu

| Thông số | Phương án đề xuất để đo thử |
|---|---|
| Camera | Front, một camera; không thu âm |
| Tốc độ | Yêu cầu 30 FPS, kiểm tra FPS thực tế theo cấu hình được hỗ trợ |
| Độ phân giải phân tích | Bắt đầu 640 × 480 hoặc kích thước hỗ trợ gần nhất; thử 1280 × 720 nếu landmarks thiếu chi tiết và máy đủ khả năng |
| Định dạng | YUV_420_888 trên CameraX; bi-planar YUV hoặc định dạng model yêu cầu trên iOS; chuyển màu đúng stride/range khi cần |
| Hướng ảnh | Chuẩn hóa rotation về tọa độ AI; preview có thể mirror riêng; không lật hai lần |
| Luồng | Một worker xử lý tuần tự, hàng đợi hữu hạn, không chặn UI |
| AI | Bundle model cục bộ; adapter nhận output của mô hình do TV1 lựa chọn; ưu tiên chế độ tuần tự nếu đạt throughput |

Ngân sách lý thuyết mỗi frame ở 30 FPS là 1000/30 ≈ 33,33 ms. Thời gian tiền xử lý, suy luận, hậu xử lý và quản lý buffer cần được đo; pipeline tuần tự phải hoàn thành trung bình đủ nhanh, tránh backlog và P95 tăng mạnh. Không dùng phép tính 33,33 ms làm kết quả đo hiệu năng.

## 3. Kiến trúc và luồng dữ liệu

![Luồng camera, Edge AI, trạng thái và lưu trữ trên thiết bị](Camera_Data_Flow.svg)

| Lớp ITS | Thành phần TV2 | Dữ liệu đầu ra |
|---|---|---|
| Perception | Camera Adapter, preview, quyền camera | Frame nguồn và metadata |
| Communication | Frame Gate, bounded queue, kiểm tra ID/gap, chuyển sự kiện nội bộ | Frame hợp lệ; START/FRAME/BREAK/STOP |
| Processing | Native AI (TV1), đo dấu hiệu, cập nhật bộ đếm độc lập | Trạng thái, count, alerts, unknown |
| Application | React Native HMI (TV3), event dispatcher, SQLite repository | Cảnh báo âm thanh/hình ảnh, lịch sử |

Preview hiển thị trực tiếp từ pipeline camera. Frame thô được chuyển đến AI tại native layer; UI chỉ nhận kết quả nhỏ (count, state, alerts, unknown và thông tin chất lượng). Tách event cảnh báo khỏi cập nhật giao diện thường: có thể giới hạn tần suất render trạng thái nhưng không được trì hoãn, làm mất hoặc gộp nhầm cảnh báo mới. Lưu SQLite bất đồng bộ sau khi chuyển alert tới TV3; lỗi lưu không chặn cảnh báo.

### 3.1. Hợp đồng TV2 → TV1

Mỗi lượt camera khả dụng cấp session UUID mới, bắt đầu id từ 1. Frame ID tăng theo thứ tự nguồn quan sát được, cấp trước hàng đợi và trước mọi quyết định bỏ frame của ứng dụng; ID gốc không thay khi gửi lại. Nếu camera bỏ frame ở tầng trước adapter, dùng metadata/callback để đánh dấu gap; nếu nền tảng không cung cấp thông tin đáng tin thì báo giới hạn, không tuyên bố đã kiểm chứng chuỗi liên tục tuyệt đối.

```ts
type SourceFrame = {
  session: string;
  id: number;               // integer, tăng đơn vị trong session
  captureMonoMs: number;    // thời gian đơn điệu chuẩn hóa về ms
  width: number;
  height: number;
  rotation: 0 | 90 | 180 | 270;
  pixelFormat: string;
  gapBefore: boolean;       // có mất frame trước frame này
  // buffer native có vòng đời quản lý riêng, KHÔNG serialization/base64 qua JS
};

type SignCode = "EYE" | "YAWN" | "NOD";
type Signs = Record<SignCode, boolean | null>;

type DetectionInput =
  | { type: "START" | "STOP" | "BREAK"; session: string }
  | { type: "FRAME"; session: string; id: number; captureMonoMs: number;
      gapBefore: boolean; faceOK: boolean; signs: Signs };
```

- `session` và `id` đúng tên trường trong mã giả TV1. Capture timestamp dùng đồng hồ đơn điệu; không dùng thời gian UTC hoặc giờ hệ thống để quyết định tính liên tục.
- Khi TV1 dùng MediaPipe chế độ LIVE_STREAM bất đồng bộ, phải ánh xạ timestamp/token gửi đi với session + id ảnh gốc; không đánh số lại kết quả nhận. Nếu model bỏ ảnh lúc bận, xác nhận khoảng trống trước khi chuyển kết quả hợp lệ tiếp theo.
- Đề xuất đơn giản giai đoạn đầu: mỗi thời điểm tối đa một tác vụ AI đang chạy, giải phóng buffer an toàn; chỉ chuyển tiếp kết quả theo thứ tự nguồn. Nếu có xử lý song song ở phiên bản sau, cần bộ sắp xếp kết quả có deadline; kết quả đến sau khi gap đã công bố phải bỏ.
- `faceOK=false` nghĩa là không theo dõi được đúng mặt tài xế. Nếu vẫn có mặt nhưng không đo được một dấu hiệu, TV1 trả `null` riêng dấu hiệu đó; TV1 quyết định status và reset, TV2 không tự phân loại.

### 3.2. Giao tiếp TV1 → TV3/TV2

```ts
type DetectionReport = {
  session: string;
  id: number; // ID frame nguồn; sự kiện vòng đời dùng lifecycle message riêng
  captureMonoMs: number;
  confirmedMonoMs: number;
  state: "Normal" | "Potential Drowsiness" | "Drowsy" |
    "Face Not Detected" | "System Error" | "Waiting" | "Stopped" | "Limited";
  count: Record<SignCode, number>;
  alerts: SignCode[]; // chỉ mã vừa chạm ngưỡng
  unknown: SignCode[];
};
```

Trạng thái vòng đời Waiting/Stopped/System Error cũng được chuyển từ kết quả xử lý START/STOP/BREAK. Các trạng thái Waiting, Stopped, Limited là bổ sung do TV1 đề xuất, cần xác nhận với TV3. Trong mọi trường hợp chỉ `alerts` kích hoạt cảnh báo mới; state Drowsy có thể giữ đỏ mà không tạo sự kiện mới. Nếu EYE và YAWN đồng thời đạt ngưỡng, gửi cả hai mã trong cùng report; UI có thể phát một âm thanh chung nhưng lịch sử ghi hai sự kiện (mỗi mã một dòng). Không lưu một dòng lần lượt cho từng frame đỏ.

## 4. Kiểm soát liên tục và vòng đời

### 4.1. Nguồn sự kiện và backpressure

**Android:** bind Preview + ImageAnalysis theo lifecycle, analyzer trên executor riêng. Sử dụng chiến lược không tạo backlog vô hạn. KEEP_ONLY_LATEST được cân nhắc vì giảm độ trễ, nhưng sẽ bỏ frame khi analyzer bận, không tự coi các callback ImageProxy liên tiếp là mọi frame nguồn. Đề xuất thử Camera2Interop/capture callback kết hợp frame number, SENSOR_TIMESTAMP với ImageProxy timestamp (chỉ xem là đáng tin sau khi xác minh tương quan cùng nguồn trên thiết bị). Nếu chưa quan sát được drop trước analyzer, đánh dấu hạn chế/không đủ điều kiện nghiệm thu; không suy đoán số frame rơi chỉ từ khoảng cách timestamp trong chế độ FPS biến thiên. Đóng ImageProxy đúng lúc kể cả khi lỗi; không đóng trực tiếp Media.Image bên trong.

**iOS:** dùng một serial delegate queue cho AVCaptureVideoDataOutput; đặt late-frame discard để tránh backlog, ghi didDrop và lý do. Dùng timestamp từ sample buffer và mã phiên thống nhất. Nếu drop/discontinuity không xác định được chính xác, dùng BREAK để tránh nối chuỗi sai. Không giữ nhiều sample buffer quá lâu.

**VisionCamera (nếu đổi phương án):** xác minh API đúng version. Frame Output hiện hành có callback drop; phối hợp callback với frame đang xử lý trên cùng thứ tự logic, không tự tăng ID ở phía kết quả AI. Nếu callback không đủ thông tin để gắn gap chính xác, BREAK theo nguyên tắc fail-safe. Không dùng API cũ và mới lẫn nhau.

### 4.2. Bảng xử lý

| Tình huống | Hành động TV2 | Kết quả mong đợi theo TV1 |
|---|---|---|
| Frame mới đúng thứ tự | Giữ session/id; chuyển FRAME một lần | Bộ đếm dấu hiệu true tăng 1 |
| Trùng id hoặc kết quả cũ đến muộn | Bỏ trước xử lý mặt/dấu hiệu; ghi metric duplicate/late | Không tăng, không reset, không cảnh báo mới |
| Sau id 44 nhận id 46 hoặc có gapBefore=true | Đánh dấu gap; reset được kích hoạt ở TV1 trước khi xét id 46 | Cả ba về 0 rồi frame 46 hợp lệ có dấu hiệu bắt đầu từ 1 |
| Đã biết có frame rơi trước callback | Gắn gapBefore đúng vị trí; nếu không xác định được thì BREAK | Không cộng xuyên khoảng trống |
| Mất mặt | Chuyển FRAME faceOK=false đúng ID | Reset cả ba; Face Not Detected |
| Không đo được một vùng | Chuyển dấu hiệu tương ứng null | Reset riêng; báo giới hạn |
| Camera ngắt, model lỗi toàn bộ, timeout không có ảnh/kết quả | BREAK ngay, vô hiệu session, hủy frame chờ và giải phóng tài nguyên | Reset, System Error; không nhận kết quả cũ |
| Dừng, app xuống nền, mất quyền | STOP (hoặc BREAK nếu lỗi), unbind/stop, hủy tất cả in-flight | Reset, ngừng giám sát |
| Phục hồi / đổi format, hướng camera gây gián đoạn | Kiểm tra quyền, mở session mới, gửi START rồi mới FRAME | Đếm lại từ đầu |

Timeout watchdog dùng để xác định ứng dụng không còn giám sát đáng tin, không dùng làm kích hoạt cảnh báo ngủ gật. Cấu hình watchdog/gap policy đo và chốt tuần 2 (ví dụ timeout khởi điểm thử nghiệm 1 giây, không phải thời gian xác định buồn ngủ). Khi tốc độ giảm nhưng không mất frame, vẫn đếm đủ frame: 45 frame ở 15 FPS mất khoảng 3 giây; không bù frame bằng đồng hồ, nội suy hoặc duplicate.

### 4.3. Mã giả điều phối (không phải code production)

```text
START monitoring:
  check permission, front camera and supported capture format
  open camera and worker; create unique session; reset stream state
  emit START(session)

SOURCE frame (before app queue):
  correlate source token / native drop metadata
  assign or retain original id, captureMonoMs and gapBefore
  if session stale or duplicate: release; ignore
  if worker busy and no bounded slot available:
      record lost id; mark gap for next eligible later frame; release
  else enqueue (bounded)

WORKER:
  consume next frame in source order
  verify session and buffer validity; normalize orientation/color
  infer and bind output to source frame
  if model skips: record lost id; mark gap
  if timeout / fatal error / unknown gap position: BREAK(session)
  else if current session and id newer than last emitted:
      send FRAME(session, id, captureMonoMs, gapBefore, faceOK, signs)
      get TV1 report; emit state and all new alerts
      asynchronously enqueue metadata of each new alert for SQLite
  release input buffer in finally

STOP or BREAK:
  invalidate session first; send STOP/BREAK to TV1 with old session
  stop camera, cancel worker/queue; release buffers
  ignore late callbacks; recovery requires new START
```

Cờ gap được ràng buộc theo thứ tự nguồn, không gắn bừa vào frame cũ còn đang chạy khi một frame mới hơn bị bỏ. TV1 chịu trách nhiệm reset ba bộ đếm theo cờ gap hoặc bước nhảy ID; TV2 không đưa dữ liệu thiếu vào TV1 như dấu hiệu bình thường.

## 5. Cấp quyền và bản thử nghiệm hai nền tảng

- Android: khai báo CAMERA, xin quyền runtime; kiểm tra camera trước tồn tại, binding Preview/ImageAnalysis. Thử trên Android thật (không chỉ emulator). Không xin quyền microphone hay ghi media nếu không cần.
- iOS: có NSCameraUsageDescription giải thích mục đích; xin quyền video, kiểm tra trạng thái và camera front. Dừng camera khi app background hoặc gián đoạn. 
- Expo Go không đủ cho native camera/AI tự tích hợp; dùng Expo Development Build với native dependencies và cấu hình permission. TV3 tạo app nền, TV2 phối hợp cấu hình native; pin phiên bản SDK, RN và model theo build thành công.
- iOS: build local cần macOS + Xcode, device signing và iPhone thật; cài local qua Xcode có thể dùng tài khoản Apple miễn phí với giới hạn, còn bản EAS cài trên iPhone qua phân phối nội bộ cần credentials ký hợp lệ và thiết bị đăng ký, thông thường nhóm cần Apple Developer Program/ quyền cấp chứng chỉ. EAS cloud hỗ trợ build từ máy Windows/Linux nhưng không loại bỏ điều kiện ký và thiết bị thật. Simulator phù hợp kiểm tra UI, không thay phép đo camera front. Nếu nhóm chưa có iPhone hoặc signing, ghi blocker thay vì tuyên bố iOS đã chạy.

Kế hoạch sau khi TV3 khởi tạo Expo project (lệnh cần chạy tại thư mục app, không phải kho chỉ có docs):

```bash
npx expo install expo-dev-client expo-sqlite
# thêm native module camera/AI và config plugin phù hợp phiên bản đã chọn
npx expo run:android
# macOS/Xcode:
npx expo run:ios --device
# nếu dùng EAS, sau khi cấu hình profile development và signing:
eas build --platform ios --profile development
```

## 6. Kế hoạch đo và nghiệm thu

Đo trên ít nhất một cấu hình Android và một iPhone. Mỗi lần thử ghi tên máy, OS, app/build/model version, resolution, format, FPS yêu cầu, môi trường ánh sáng và thời lượng. Các chỉ số là mẫu thiết kế; chưa có số đo.

| Chỉ số | Cách đo |
|---|---|
| Capture FPS | Số frame nguồn nhận/quan sát được (định nghĩa vị trí đo rõ) chia thời lượng đo bằng đồng hồ đơn điệu |
| Processing FPS | Số kết quả suy luận mới, hợp lệ (tính cả kết quả không có mặt nếu AI xử lý thành công) chia thời lượng; không tính duplicate |
| Dropped frames | Số frame mất đã quan sát được trước/sau hàng đợi hoặc AI; ghi riêng unknown upstream drops |
| Duplicates/late | Số callback/frame/kết quả bị bỏ do đã xử lý hoặc đến muộn |
| Processing latency | Từ capture timestamp đến xác nhận; báo median/P95 theo thiết bị |
| Alert latency | Từ xác nhận TV1 đến thực phát cảnh báo TV3, mục tiêu ≤ 2 s theo README |
| Độ ổn định | Chạy offline tối thiểu 30 phút, log crash/gián đoạn, RAM, CPU/nhiệt nếu đo được |
| Tính liên tục | Kiểm chứng ca F01–F08 và TC17–TC20; không sử dụng 30 FPS danh nghĩa để suy ra đã đạt liên tục |

Tối ưu theo thứ tự: chọn resolution phù hợp → tránh sao chép/convert dư thừa → model chạy native, benchmark delegate phù hợp → giới hạn queue và UI updates → đo lại. Không giảm tần suất suy luận một cách âm thầm: bỏ mẫu sẽ ngắt chuỗi; nếu không duy trì 30 FPS cần báo cáo đúng khả năng và xin TV1/TV5 xác nhận giải pháp.

### Checklist triển khai tuần 2

- [ ] Xác nhận camera front, quyền, preview và frame trên máy Android thật.
- [ ] Xác nhận signing/build và camera front trên iPhone thật.
- [ ] Đo capture/processing FPS theo từng thiết bị; chứng minh cách phát hiện drop trước adapter hoặc nêu rõ giới hạn.
- [ ] Kiểm tra orientation/mirror với kết quả TV1.
- [ ] Giữ session/id đúng trên frame mất, trùng, callback đến muộn; STOP/BREAK reset.
- [ ] TV3 nhận trạng thái và cảnh báo không trùng; SQLite không cản đường cảnh báo.
- [ ] Không lưu frame/video thô, hoạt động khi tắt Internet.

## 7. Nguồn tham khảo kỹ thuật

1. Android Developers. [Image analysis (CameraX)](https://developer.android.com/media/camera/camerax/analyze) — analyzer, backpressure, vòng đời ImageProxy.
2. Android Developers. [ImageAnalysis API](https://developer.android.com/reference/androidx/camera/core/ImageAnalysis) và [CameraInfo](https://developer.android.com/reference/androidx/camera/core/CameraInfo) — chiến lược bỏ frame, phạm vi FPS được hỗ trợ.
3. Android Developers. [ImageInfo](https://developer.android.com/reference/androidx/camera/core/ImageInfo) — rotation và timestamp.
4. Apple Developer. [AVCaptureVideoDataOutput](https://developer.apple.com/documentation/avfoundation/avcapturevideodataoutput) và [TN2445 — Handling Frame Drops](https://developer.apple.com/library/archive/technotes/tn2445/_index.html) — callback và lý do drop.
5. Apple Developer. [videoSupportedFrameRateRanges](https://developer.apple.com/documentation/avfoundation/avcapturedevice/format/videosupportedframerateranges) — cấu hình FPS theo format.
6. VisionCamera. [Frame Output](https://visioncamera.margelo.com/docs/frame-output), [UseFrameOutputProps](https://visioncamera.margelo.com/api/react-native-vision-camera/interfaces/UseFrameOutputProps), [Async Frame Processing](https://visioncamera.margelo.com/docs/async-frame-processing) — khác biệt phiên bản, quản lý frame và drop.
7. Google AI Edge. [MediaPipe Face Landmarker](https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker) — live stream có thể bỏ frame lúc bận.
8. Expo. [Introduction to development builds](https://docs.expo.dev/develop/development-builds/introduction/), [iOS development build for devices](https://docs.expo.dev/tutorial/eas/ios-development-build-for-devices/), [Apple Developer Program roles and permissions](https://docs.expo.dev/app-signing/apple-developer-program-roles-and-permissions/) — build native và signing.

Tài liệu nhóm được đối chiếu trên nhánh main ngày 26/12/2026: README, WBS, System_Architecture và Detection_Algorithm. Các cấu hình thử là đề xuất TV2, chưa được nhóm khóa phiên bản hay đo trên thiết bị.
