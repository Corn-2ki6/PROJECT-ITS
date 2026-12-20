# SafetyDriver · Lựa chọn mô hình và cách đo dấu hiệu buồn ngủ

**TV1 — Trí tuệ nhân tạo và thị giác máy tính** · [Yêu cầu đồ án](../../README.md) · [Thuật toán và lưu đồ](Detection_Algorithm.md)

**Đề xuất dùng MediaPipe Face Landmarker cho nguyên mẫu Android và iOS.** Một lần suy luận cho ra các điểm quanh cả hai mắt, môi và ma trận biến đổi khuôn mặt. Nhóm có thể dùng cùng công thức trên hai nền tảng và kiểm tra từng phép đo bằng cách vẽ lại các điểm trên ảnh thử. Cần đo trên máy thật để biết cấu hình này có duy trì được 30 FPS hay không.

## 1. So sánh phương án

| Tiêu chí | MediaPipe Face Landmarker | ML Kit Face Detection |
|---|---|---|
| Đầu ra | 478 điểm 3D, có thể bật 52 hệ số biểu cảm và ma trận biến đổi | Điểm đặc trưng, đường viền 133 điểm 2D khi lấy đủ, góc Euler và một số kết quả phân loại tùy cấu hình |
| Nhắm mắt | Tính EAR riêng từng mắt từ các điểm mí | Có xác suất mở từng mắt. Phân loại hoạt động với mặt gần chính diện, góc quay ngang khoảng ±18°. Muốn tính EAR phải chọn lại điểm trên đường viền |
| Ngáp | Đo nhiều khoảng cách giữa hai bờ môi trong | Có đường viền môi để tự tính MAR. Xác suất cười không cho biết đang ngáp |
| Cúi đầu | Tách phép quay từ ma trận rồi so với tư thế chuẩn | Đọc Euler X nếu cấu hình hỗ trợ. Góc dương khi ngẩng, nên dùng `X_chuẩn − X_hiện_tại` để cúi là dương |
| Tích hợp ngoại tuyến | Đóng gói mô hình `.task` với ứng dụng, xử lý tại thiết bị | Có SDK Android và iOS. Trên Android chọn bản có sẵn mô hình để lần chạy đầu không phụ thuộc tải xuống |
| Rủi ro cần đo | Chế độ trực tiếp có thể bỏ ảnh khi bận, làm đứt chuỗi đếm | Đường viền chỉ có cho mặt nổi bật nhất. Một số tổ hợp tùy chọn không trả góc Euler |

Nguồn đối chiếu gồm [hướng dẫn Face Landmarker](https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker), [đường viền, phân loại và góc Euler của ML Kit](https://developers.google.com/ml-kit/vision/face-detection/face-detection-concepts) và tài liệu tích hợp ML Kit trên [Android](https://developers.google.com/ml-kit/vision/face-detection/android) và [iOS](https://developers.google.com/ml-kit/vision/face-detection/ios).

**Phân biệt hai API của ML Kit.** [Face Mesh Detection](https://developers.google.com/ml-kit/vision/face-mesh-detection) là API riêng, cung cấp 468 điểm 3D. Google ghi trạng thái beta và liệt kê Android cho API này. Vì SafetyDriver cần cả iOS, bảng trên dùng Face Detection làm phương án đối chiếu chung. Nếu thử ML Kit, cần hiệu chỉnh lại theo đầu ra của API đó. Không dùng trực tiếp chỉ số điểm MediaPipe hoặc so xác suất mở mắt với ngưỡng EAR.

**Cấu hình thử đầu tiên.** TV2 chuyển ảnh vùng ghế lái đã xoay đúng chiều vào mô hình, đặt `numFaces = 1`, bật ma trận biến đổi và tắt hệ số biểu cảm chưa dùng. Giới hạn một mặt không bảo đảm chọn đúng tài xế. Nếu vùng ghế lái không còn mặt phù hợp hoặc nghi chuyển sang người khác, ngắt chuỗi và báo mất mặt. Không cần xác minh danh tính.

## 2. Quy ước phép đo

Dùng ảnh phân tích chưa lật gương. Gọi `W, H` là kích thước ảnh tương ứng với tọa độ trả về sau khi xử lý xoay và cắt. Với điểm chuẩn hóa `i`, tính khoảng cách Euclid theo pixel để tránh sai tỷ lệ trên ảnh không vuông.

```text
P[i]   = (x[i] × W, y[i] × H)
d(i,j) = √(((x[i] − x[j]) × W)² + ((y[i] − y[j]) × H)²)
```

Các chỉ số dưới đây bắt đầu từ 0, chọn theo [đường nối mắt và môi của MediaPipe](https://github.com/google-ai-edge/mediapipe/blob/master/mediapipe/python/solutions/face_mesh_connections.py). Trước khi tích hợp, vẽ các cặp điểm lên ảnh kiểm thử để kiểm tra chiều ảnh và phiên bản mô hình.

Nếu điểm cần dùng bị thiếu, không hữu hạn, vùng tương ứng bị che hoặc mẫu số quá nhỏ để đo ổn định, trả `UNKNOWN` cho dấu hiệu đó. Xác định ngưỡng chiều rộng tối thiểu theo độ phân giải thử nghiệm. Mô hình vẫn có thể dự đoán điểm sau kính tối nên chỉ kiểm tra đủ số điểm là chưa đủ.

## 3. Mắt · EAR

EAR (Eye Aspect Ratio) đo chiều cao khe mắt so với chiều rộng mắt. Theo [Soukupová, *Eye Blink Detection Using Facial Landmarks*, mục 4](https://cmp.felk.cvut.cz/ftp/articles/cech/Soukupova-TR-2016-05.pdf#page=21), lấy trung bình hai khoảng cách mí rồi chia cho khoảng cách hai khóe. Quy ước phải và trái theo người được quan sát.

```text
EAR_phải = (d(160,144) + d(158,153)) / (2 × d(33,133))
EAR_trái = (d(385,380) + d(387,373)) / (2 × d(362,263))

EYE = (EAR_phải < T_phải) VÀ (EAR_trái < T_trái)
```

Cả hai mắt phải đo được. Yêu cầu cả hai cùng dưới ngưỡng giúp loại trường hợp nháy một mắt. Nếu một mắt bị che, trả `UNKNOWN`. Ví dụ, hai khoảng mí 4 và 6 px, hai khóe cách 40 px cho EAR bằng 0,125. Với ngưỡng minh họa 0,20, mắt này thỏa điều kiện. Vẫn cần xét mắt còn lại.

## 4. Miệng · MAR

MAR (Mouth Aspect Ratio) biểu diễn độ mở miệng tương đối. Dựa trên [phương pháp đo độ mở bằng các điểm môi](https://pmc.ncbi.nlm.nih.gov/articles/PMC9269348/), TV1 đề xuất biến thể ba cặp điểm ở **viền trong**. Đo thêm độ mở nhỏ nhất ở hai bên để hạn chế trường hợp chỉ hé một bên miệng.

```text
w    = d(78,308)
a    = d(82,87) / w
b    = d(13,14) / w
c    = d(312,317) / w
MAR  = (a + b + c) / 3
YAWN = (MAR > T_MAR) VÀ (min(a,c) > T_bên)
```

Ví dụ, ba khoảng mở 24, 30, 24 px trên chiều rộng 60 px cho MAR ≈ 0,433 và độ mở bên nhỏ nhất 0,40. Nếu thử `T_MAR = 0,40` và `T_bên = 0,25`, khung hình này được tính là có dấu hiệu ngáp. Nói, hát hoặc cười kéo dài cũng có thể thỏa cả hai điều kiện. Cần đưa các tình huống này vào tập âm tính.

## 5. Đầu · Góc cúi tương đối

Góc cúi (pitch) cần được đo so với tư thế nhìn thẳng của tài xế vì vị trí đặt điện thoại có thể cao hoặc thấp. [Đặc tả hình học MediaPipe](https://github.com/google-ai-edge/mediapipe/blob/master/mediapipe/modules/face_geometry/protos/face_geometry.proto) mô tả ma trận 4 × 4 gồm tịnh tiến, quay và tỷ lệ đồng nhất. Cách tách góc dưới đây là đề xuất triển khai của TV1.

1. Đọc ma trận theo đúng cách lưu hàng/cột của SDK. Quy về phép nhân với vector cột. Lấy khối 3 × 3 phía trên bên trái và chia cho tỷ lệ chung, ước lượng bằng trung bình độ dài ba cột. Kiểm tra các cột gần trực chuẩn và định thức gần +1 trước khi dùng làm ma trận quay `R`.
2. Khi xe đứng yên, thu một đoạn nhìn thẳng ổn định. Chọn ma trận thực có tổng khoảng cách Frobenius đến các ma trận còn lại nhỏ nhất làm `R0`. Lấy phép quay tương đối trong hệ trục đầu ban đầu.
3. Dùng quy ước `D = Rz(roll) × Ry(yaw) × Rx(pitch)`, chỉ số hàng và cột bắt đầu từ 0. Kiểm tra dấu trên cả hai nền tảng bằng thao tác cúi và ngẩng có chủ đích.

```text
D        = transpose(R0) × R
pitch    = atan2(D[2,1], D[2,2]) × 180 / π
góc_cúi  = s × pitch             (s là +1 hoặc −1, chọn để cúi là dương)
NOD      = góc_cúi > T_cúi
```

Ví dụ, nếu cúi tạo pitch −23° và `s = −1`, góc cúi là +23°, vượt ngưỡng thử 20°. Khi ngẩng lên, góc phải âm. Tránh lấy trị tuyệt đối. Nếu chưa hiệu chỉnh, thiếu ma trận, góc quay ngang ngoài miền đã thử hoặc hai đối số của `atan2` đồng thời gần 0, trả `UNKNOWN` cho đầu. Hiệu chỉnh lại khi đổi vị trí điện thoại. Nhìn xuống bảng điều khiển cũng có thể làm tăng góc cúi.

## 6. Từ ngưỡng thử đến đánh giá

**Các ngưỡng hình học trong ví dụ chỉ để kiểm tra phép tính.** [README](../../README.md) quy định ngưỡng liên tiếp là **45 khung hình cho mắt, 45 cho ngáp và 60 cho đầu**. Không thay đổi ba số này khi hiệu chỉnh hình học.

1. **Hiệu chỉnh khi xe đứng yên.** Thu mẫu có đồng ý với mắt mở, nhắm, nói, ngáp mô phỏng, nhìn thẳng, cúi và ngẩng. Thử cả kính, ánh sáng yếu và các góc đặt máy. Với từng mắt, có thể bắt đầu từ trung điểm hai trung vị EAR khi mở và nhắm. Nếu hai nhóm chồng lấn nhiều, kiểm tra góc máy và chất lượng ảnh.
2. **Chọn ngưỡng trên tập hiệu chỉnh.** Quét các cặp ngưỡng MAR và độ mở bên, cùng ngưỡng góc cúi. Chạy lại cả chuỗi qua bộ đếm, đối chiếu sự kiện đúng, bỏ sót và báo nhầm. Chốt cấu hình trước khi đánh giá trên nhóm người khác.
3. **So sánh trên cùng đầu vào.** Chạy hai phương án với cùng đoạn thử, kích thước ảnh và máy. Ghi FPS thu, FPS suy luận, số khung hình mất, chuỗi liên tục dài nhất, tỷ lệ không đo được, DR, FAR và thời gian phát hiện từng dấu hiệu. Thử tối thiểu một Android và một iPhone, cả khi ngắt mạng. Không lưu video thô trong phiên giám sát.
4. **Kiểm tra khả năng đạt ngưỡng.** Nếu cứ 40 khung hình lại bỏ một hình, ngay cả khi mắt nhắm suốt, bộ đếm vẫn không thể đạt 45. Khi đó cần tối ưu luồng ảnh và báo giới hạn giám sát. Không nội suy hoặc cộng bù khung hình.

Đây là thiết kế cho nguyên mẫu hỗ trợ cảnh báo. Ba dấu hiệu quan sát được có thể xuất hiện khi người lái vẫn tỉnh táo. Kết quả mô phỏng chưa chứng minh hiệu quả khi vận hành trên đường.
