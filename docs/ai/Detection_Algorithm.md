# SafetyDriver · Thuật toán phát hiện theo khung hình liên tiếp

**TV1 — Trí tuệ nhân tạo và thị giác máy tính** · [Cách tính EAR, MAR và góc cúi](AI_Research.md) · [Mở lưu đồ SVG](Detection_Flowchart.svg)

Mỗi khung hình mới của tài xế được đánh giá theo **ba dấu hiệu độc lập**. Một dấu hiệu chỉ tạo cảnh báo khi bộ đếm của chính nó vừa chạm ngưỡng. Chẳng hạn, 30 khung hình nhắm mắt và 15 khung hình ngáp không tạo ra cảnh báo.

| Mã | Điều kiện trên một khung hình đo được | Bộ đếm | Ngưỡng liên tiếp |
|---|---|---|---:|
| `EYE` | EAR của cả hai mắt đều thấp hơn ngưỡng từng mắt | `count.EYE` | 45 |
| `YAWN` | MAR và độ mở nhỏ nhất hai bên miệng đều vượt ngưỡng tương ứng | `count.YAWN` | 45 |
| `NOD` | Góc cúi tương đối vượt ngưỡng đã hiệu chỉnh | `count.NOD` | 60 |

Theo [quy tắc của đồ án](../../README.md), ở 30 FPS, 45 và 60 khung hình tương ứng khoảng 1,5 và 2 giây. Nếu tốc độ giảm còn 15 FPS nhưng không mất hình, các chuỗi kéo dài khoảng 3 và 4 giây. **Chỉ số khung hình hợp lệ liên tiếp quyết định cảnh báo.** Đồng hồ dùng để theo dõi tình trạng luồng và đo độ trễ.

## 1. Lưu đồ

![Lưu đồ kiểm tra phiên, khung hình và khuôn mặt, sau đó cập nhật ba bộ đếm riêng](Detection_Flowchart.svg)

Ba nhánh cùng đọc một khung hình. Mỗi nhánh trả tối đa một sự kiện. Khi nhiều dấu hiệu cùng chạm ngưỡng, chuyển đủ các mã cho giao diện trong cùng lần cập nhật.

## 2. Dữ liệu giữa camera, AI và giao diện

- **TV2 → TV1.** Mỗi ảnh mang `session` duy nhất cho đợt thu, `id` nguyên tăng từng đơn vị theo thứ tự thu trong đợt và thời điểm thu đơn điệu. Gán ID trước khi xếp hàng hoặc loại ảnh. Giữ nguyên ID khi gửi lại. Ghép kết quả AI với ảnh gốc, xử lý tuần tự theo thứ tự thu. Mã giả nhận kết quả đã sắp thứ tự.
- **Tính liên tục.** Nếu nhảy ID hoặc có cờ `gapBefore` cho biết đã mất ảnh trước ảnh hiện tại, xóa ba chuỗi cũ rồi xét ảnh hiện tại. Đánh số lại từ các kết quả suy luận thành công sẽ che mất khoảng trống. Với [MediaPipe ở chế độ trực tiếp](https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker), cần đối chiếu ảnh đã gửi và kết quả nhận vì mô hình có thể bỏ ảnh lúc bận.
- **Không còn ảnh đến.** TV2 theo dõi tín hiệu camera, báo mất ảnh của hệ điều hành và tình trạng trả kết quả AI. Nếu luồng bị ngắt, suy luận lỗi hoặc quá hạn chờ theo cấu hình thiết bị, gửi `BREAK` ngay cả khi không có ảnh mới. Hủy đợt cũ và mở đợt có mã mới khi phục hồi. Không dùng riêng khoảng cách thời gian lớn để suy ra số ảnh bị mất khi FPS thay đổi. Nếu nguồn không cung cấp thông tin mất ảnh trước lúc cấp ID, cần ghi nhận giới hạn này khi đánh giá.
- **TV1 → TV3.** Mỗi kết quả có trạng thái, bản sao ba bộ đếm, danh sách mã vừa chạm ngưỡng và các dấu hiệu chưa đo được. Gắn kết quả với phiên và ID nguồn tại nơi gọi. Chỉ danh sách `alerts` kích hoạt cảnh báo mới. Màn hình có thể giữ trạng thái đỏ khi một bộ đếm còn ở ngưỡng. Không ghi video thô vào lịch sử.

## 3. Mã giả

Mã giả dùng cú pháp JavaScript để có thể chạy thử độc lập. Đầu vào `FRAME` có `faceOK` cho biết có theo dõi được đúng mặt trong vùng tài xế và `signs` chứa ba kết quả từ [bước đo](AI_Research.md). Mỗi giá trị là `true` (có), `false` (không) hoặc `null` (không đánh giá được). Phép đo bằng đúng ngưỡng hình học không thỏa điều kiện bất đẳng thức nghiêm ngặt.

```js
const limit = { EYE: 45, YAWN: 45, NOD: 60 }
const keys = Object.keys(limit)
let session = null
let lastId = null
let count = { EYE: 0, YAWN: 0, NOD: 0 }

function resetAll() {
  for (const k of keys) count[k] = 0
}

function report(state, alerts = [], unknown = []) {
  return { state, count: { ...count }, alerts, unknown }
}

function update(k, sign, alerts) {
  if (sign !== true) {
    count[k] = 0
    return
  }
  if (count[k] < limit[k]) {
    count[k] += 1
    if (count[k] === limit[k]) alerts.push(k)
  }
}

function handle(e) {
  // START do bộ điều khiển cấp một lần cho mỗi đợt thu mới.
  if (e.type === "START") {
    session = e.session
    lastId = null
    resetAll()
    return report("Waiting")
  }
  if (session === null || e.session !== session) return null

  if (e.type === "STOP" || e.type === "BREAK") {
    resetAll()
    session = null
    lastId = null
    return report(e.type === "STOP" ? "Stopped" : "System Error")
  }

  // Từ đây chỉ nhận FRAME. Không xử lý lại ảnh cũ, kể cả ảnh mất mặt.
  if (e.type !== "FRAME" || (lastId !== null && e.id <= lastId)) return null
  if (e.gapBefore || (lastId !== null && e.id !== lastId + 1)) resetAll()
  lastId = e.id

  if (!e.faceOK) {
    resetAll()
    return report("Face Not Detected")
  }

  const alerts = []
  const unknown = []
  for (const k of keys) {
    const sign = e.signs?.[k]
    if (sign !== true && sign !== false) unknown.push(k)
    update(k, sign, alerts)
  }

  if (keys.some(k => count[k] === limit[k])) return report("Drowsy", alerts, unknown)
  if (keys.some(k => count[k] > 0)) return report("Potential Drowsiness", [], unknown)
  return report(unknown.length ? "Limited" : "Normal", [], unknown)
}
```

**Vì sao không báo lặp?** Bộ đếm dừng tăng ở ngưỡng. Lệnh thêm mã vào `alerts` chỉ chạy bên trong bước tăng. Do đó, chuyển từ 44 lên 45 tạo cảnh báo mắt, còn giữ nguyên 45 ở ảnh tiếp theo không tạo thêm cảnh báo. Bộ đếm chỉ có thể chạm ngưỡng lần nữa sau khi trở về 0.

`null` do `handle` trả về nghĩa là bỏ qua sự kiện và giữ nguyên giao diện. `Waiting`, `Stopped` và `Limited` là trạng thái đề xuất bổ sung cho TV3. Khi `unknown` khác rỗng, hiển thị vùng không quan sát được kể cả khi dấu hiệu khác đang cảnh báo. Không coi khuôn mặt bị che hoàn toàn là trạng thái bình thường.

## 4. Xử lý gián đoạn

| Tình huống | Hành động ngay | Khi có dữ liệu tiếp theo |
|---|---|---|
| Mắt mở, miệng khép hoặc đầu trở về tư thế chuẩn | Xóa riêng bộ đếm của dấu hiệu đã mất | Dấu hiệu trở lại bắt đầu từ 1 |
| Không đo được riêng một vùng, ví dụ mắt bị kính che | Xóa riêng bộ đếm đó và báo giới hạn | Hai bộ đếm còn lại vẫn hoạt động |
| Mất mặt hoặc không xác định được mặt tài xế | Xóa cả ba và báo `Face Not Detected`. Giữ ID vừa xử lý | Khi tìm lại mặt, mỗi dấu hiệu có mặt bắt đầu từ 1 |
| Ảnh trùng, ảnh cũ đến muộn, kết quả của phiên cũ | Bỏ qua trước khi xét mặt và dấu hiệu | Không tăng, không xóa, không phát lại |
| Thiếu ảnh giữa hai kết quả | Xóa cả ba trước khi xét ảnh mới, ghi nhận khoảng trống | Ảnh mới hợp lệ chính là ảnh đầu chuỗi mới |
| Camera treo, luồng bị ngắt, lỗi toàn bộ suy luận | `BREAK` xóa cả ba, vô hiệu hóa phiên và báo lỗi | Phục hồi bằng `START` với mã mới |
| Người dùng dừng | `STOP` xóa cả ba, vô hiệu hóa phiên, TV2 giải phóng camera | Chờ lần bắt đầu mới |

## 5. Ví dụ kiểm thử cho TV4

Thứ tự bộ đếm là **(mắt, ngáp, đầu)**. Mỗi dòng là một ca độc lập. Các dấu hiệu không nêu được xem là không có.

| Ca | Chuỗi đầu vào | Kết quả mong đợi |
|---|---|---|
| TC03, TC04 | Nhắm mắt và ngáp đồng thời 46 ảnh | Ảnh 44 có (44,44,0). Ảnh 45 báo cả `EYE` và `YAWN`. Ảnh 46 giữ (45,45,0), không báo lại |
| TC05 | Cúi đầu 61 ảnh | Chỉ báo `NOD` ở ảnh 60 |
| TC17 | Nhắm 44, mở 1, nhắm 44 | (44,0,0), chưa báo. Nhắm thêm 1 ảnh sẽ báo |
| TC18 | Cả ba cùng có 44 ảnh, ảnh 45 mất mặt, ảnh 46 đủ cả ba | Ảnh 45 có (0,0,0), ảnh 46 có (1,1,1) |
| TC18 | Cả ba cùng có từ ID 1 đến 44, nhận thẳng ID 46 | (1,1,1), không báo. ID 45 đến muộn bị bỏ qua |
| TC19 | Nhắm 44 ảnh rồi gửi lại ID 44 | Giữ (44,0,0), chỉ báo khi nhận ID 45 có nhắm |
| TC20 | Ngáp 44 ảnh hoặc cúi 59 ảnh, hết dấu hiệu 1 ảnh rồi xuất hiện lại | Bộ đếm tương ứng bằng 1 |
| Độc lập | Cả ba có 44 ảnh, ảnh 45 không đo được mắt, vẫn ngáp và cúi | (0,45,45), chỉ báo `YAWN` và ghi nhận mắt chưa đo được |
| Tái cảnh báo | Nhắm 46, mở 1, nhắm 45 | Báo đúng ở ảnh 45 và 92 |
| Vòng đời | Nhắm 44, `BREAK` hoặc `STOP`, nhận ảnh cũ, mở phiên mới và nhắm 1 ảnh | Bỏ ảnh cũ, phiên mới có (1,0,0) |

Các ca trên kiểm tra quy tắc đếm với đầu vào đã phân loại. Cần thử riêng độ chính xác của phép đo và khả năng duy trì chuỗi ảnh trên thiết bị thật.
