# Dataset Labeling Guide – SafetyDriver

## 1. Mục đích

Tài liệu này hướng dẫn cách phân loại, gán nhãn và kiểm tra chất lượng dữ liệu hình ảnh/video phục vụ kiểm thử hệ thống SafetyDriver.

Mục tiêu là đảm bảo các mẫu dữ liệu được gán nhãn nhất quán, chính xác và có thể sử dụng trong quá trình đánh giá khả năng phát hiện dấu hiệu buồn ngủ của hệ thống.
## 2. Danh sách nhãn dữ liệu

Dataset V1 sử dụng 8 nhãn dữ liệu, được chia thành hai nhóm: mẫu chính (Main) và mẫu phụ (Noise).

| Nhãn | Ý nghĩa | Sample_Type | Mô tả |
|---|---|---|---|
| Normal | Bình thường | Main | Người tham gia tỉnh táo, mắt mở và không có dấu hiệu buồn ngủ rõ ràng. |
| Eye_Closure | Nhắm mắt kéo dài | Main | Mắt nhắm liên tục trong một khoảng thời gian, cần phân biệt với hành vi chớp mắt thông thường. |
| Yawn | Ngáp | Main | Có hành vi ngáp được quan sát rõ ràng. |
| Head_Droop | Gục đầu | Main | Đầu cúi xuống hoặc có dấu hiệu gục đầu bất thường. |
| Blink | Chớp mắt | Noise | Mắt đóng và mở trong thời gian ngắn, không được nhầm với nhắm mắt kéo dài. |
| Talking | Nói chuyện | Noise | Người tham gia đang nói chuyện trước camera. |
| No_Face | Không phát hiện khuôn mặt | Noise | Camera không phát hiện được khuôn mặt trong khung hình. |
| Low_Quality | Chất lượng hình ảnh thấp | Noise | Hình ảnh không đủ rõ để đánh giá hành vi do thiếu sáng, mờ, rung hoặc bị che khuất. |

**Lưu ý:** Bốn nhãn Main được sử dụng để xây dựng tập dữ liệu chính với mục tiêu 100 mẫu. Bốn nhãn Noise được thu thập riêng để kiểm tra khả năng xử lý tình huống nhiễu và ngoại lệ, không tính vào mục tiêu 100 mẫu chính.
## 3. Quy tắc gán nhãn

1. Mỗi mẫu dữ liệu là một đoạn video (clip/segment) thể hiện một hành vi hoặc trạng thái cụ thể, không mặc định sử dụng toàn bộ video dài làm một mẫu.
2. Mỗi mẫu chỉ được gán một nhãn chính phù hợp với hành vi hoặc trạng thái được quan sát.
3. Chỉ gán nhãn khi hành vi có thể quan sát tương đối rõ ràng.
4. Không tự suy đoán hành vi nếu hình ảnh/video không đủ thông tin.
5. Nếu một video có nhiều hành vi nối tiếp nhau, cần tách thành các mẫu riêng khi xác định được ranh giới của từng hành vi.
6. Nếu một mẫu chứa hành vi phụ nhưng vẫn xác định được hành vi chính, ghi rõ hành vi phụ trong cột Notes.
7. Không gán nhãn Eye_Closure cho một lần chớp mắt thông thường. Chỉ sử dụng nhãn Eye_Closure khi quan sát được hành vi nhắm mắt kéo dài.
8. Nếu không thể xác định chính xác hành vi hoặc ranh giới của mẫu, không tự chọn một nhãn gần đúng; chuyển mẫu sang trạng thái Pending để xem xét.
9. Việc gán nhãn phải dựa trên dữ liệu được phép sử dụng theo quy trình đồng ý tham gia của dự án.
## 4. Quy tắc xác định frame

- **Start_Frame:** Frame đầu tiên mà hành vi cần gán nhãn xuất hiện rõ ràng.
- **End_Frame:** Frame cuối cùng mà hành vi cần gán nhãn vẫn còn xuất hiện.
- **FPS:** Số frame trên giây của video hoặc luồng dữ liệu được ghi nhận.
- Khoảng frame được xác định theo thứ tự thời gian trong video.
- Không tự ước lượng frame nếu không có thông tin hoặc công cụ xác định chính xác.
- Nếu không xác định được frame đầu hoặc frame cuối, ghi rõ lý do trong cột Notes.
- Với hành vi nhắm mắt kéo dài, Start_Frame là frame đầu tiên mắt bắt đầu nhắm và End_Frame là frame cuối cùng mắt vẫn còn nhắm. Không tính frame mắt đã mở trở lại vào khoảng thời gian nhắm mắt.
- Không mặc định tất cả video đều có FPS bằng 30. Cần ghi nhận FPS thực tế của từng video.
- Khi đánh giá thời lượng hành vi từ số frame, cần căn cứ vào FPS thực tế. Ví dụ, 45 frames tương đương khoảng 1,5 giây khi FPS bằng 30.
## 5. Kiểm tra chất lượng dữ liệu

Trước khi sử dụng một mẫu dữ liệu, cần kiểm tra các tiêu chí sau:

1. Khuôn mặt có xuất hiện đầy đủ và đủ rõ để quan sát hành vi hay không.
2. Ánh sáng có đủ để nhận diện khuôn mặt và các đặc điểm cần thiết hay không.
3. Camera có bị rung, che khuất hoặc mất hình trong quá trình ghi nhận hay không.
4. Hành vi cần gán nhãn có thể xác định rõ ràng hay không.
5. Thông tin FPS, thiết bị và khoảng frame có được ghi nhận đầy đủ hay không.
6. Mẫu dữ liệu có đáp ứng điều kiện đồng ý tham gia và quyền sử dụng đã thống nhất hay không.

### 5.1. Trạng thái duyệt chất lượng

- **Pending:** Mẫu đang chờ kiểm tra chất lượng.
- **Approved:** Mẫu đã được kiểm tra và đáp ứng yêu cầu chất lượng.
- **Rejected:** Mẫu không đáp ứng yêu cầu chất lượng hoặc không đủ thông tin để sử dụng.

### 5.2. Trạng thái quyền chia sẻ

- **Pending:** Chưa xác minh được quyền chia sẻ mẫu dữ liệu.
- **Approved:** Đã xác minh người tham gia cho phép chia sẻ mẫu dữ liệu theo phạm vi sử dụng của dự án.
- **Rejected:** Mẫu dữ liệu không được phép chia sẻ.

### 5.3. Quy tắc sử dụng dữ liệu

Việc duyệt chất lượng và xác minh quyền chia sẻ là hai quy trình độc lập. Một mẫu chỉ được bàn giao cho TV1 khi đồng thời đáp ứng hai điều kiện:

- `Quality_Review_Status = Approved`.
- `Share_Permission_Status = Approved`.

Các mẫu bị mất mặt hoặc có chất lượng thấp cần được ghi nhận và phân loại riêng để phục vụ kiểm thử tình huống ngoại lệ. Không tự động đưa các mẫu này vào tập dữ liệu chính.

Việc một mẫu đạt yêu cầu chất lượng không đồng nghĩa với việc mẫu đó được phép chia sẻ. Ngược lại, việc được phép chia sẻ cũng không đồng nghĩa với việc mẫu đạt yêu cầu chất lượng.
## 6. Quy tắc đặt mã định danh

Mỗi mẫu dữ liệu và người tham gia cần có mã định danh riêng để thuận tiện cho việc quản lý, kiểm tra và truy xuất dữ liệu.

### 6.1. Sample_ID

- Mỗi mẫu dữ liệu có một Sample_ID duy nhất.
- Định dạng đề xuất: `SD_S001`, `SD_S002`, `SD_S003`, ...
- Không sử dụng cùng một Sample_ID cho nhiều mẫu khác nhau.
- Mỗi đoạn video được ghi nhận và quản lý như một mẫu riêng biệt cần có mã định danh tương ứng.

### 6.2. Participant_ID

- Mỗi người tham gia được gán một mã ẩn danh.
- Định dạng đề xuất: `P001`, `P002`, `P003`, ...
- Không ghi tên thật, số điện thoại hoặc thông tin nhận dạng cá nhân vào bảng tracking.
- Việc liên kết mã ẩn danh với danh tính thật (nếu có) phải được quản lý riêng, giới hạn quyền truy cập.

### 6.3. Nguyên tắc quản lý

- Sample_ID và Participant_ID phải nhất quán giữa bảng tracking và dữ liệu tương ứng.
- Một người tham gia có thể có nhiều mẫu dữ liệu, nhưng mỗi mẫu phải có Sample_ID riêng.
- Không tự ý thay đổi mã sau khi mẫu đã được ghi nhận nếu chưa cập nhật các tài liệu liên quan.

## 7. Bảo mật và quản lý dữ liệu

1. Chỉ thu thập dữ liệu từ người tham gia đã được thông báo và đồng ý theo quy trình được nhóm và nhà trường chấp thuận.
2. Người tham gia có quyền từ chối hoặc dừng tham gia theo quy trình đã thống nhất.
3. Chỉ bắt đầu thu thập video thực tế sau khi nhóm xác định và được chấp thuận vị trí lưu trữ có giới hạn quyền truy cập.
4. Bản gốc và bản chia sẻ phải được quản lý theo quyền truy cập phù hợp với nhiệm vụ của từng thành viên.
5. Chỉ chia sẻ dữ liệu cho thành viên được phân quyền và có nhu cầu sử dụng cho dự án.
6. Không đưa ảnh khuôn mặt, video hoặc thông tin cá nhân lên GitHub.
7. Không gửi dữ liệu hình ảnh/video qua các kênh chia sẻ công khai hoặc không được nhóm chấp thuận.
8. Thời hạn lưu trữ và quy trình xóa dữ liệu phải được nhóm và nhà trường có thẩm quyền thống nhất trước khi áp dụng.
9. Khi người tham gia rút lại sự đồng ý, nhóm cần xử lý yêu cầu và dữ liệu liên quan theo quy trình đã thống nhất.

## 8. Quy trình duyệt và bàn giao dữ liệu

### 8.1. Quy trình thực hiện

1. Ghi nhận mẫu dữ liệu và cấp Sample_ID.
2. Gán Participant_ID ẩn danh cho người tham gia.
3. Xác định nhãn hành vi và phân loại Sample_Type (Main hoặc Noise).
4. Ghi nhận Start_Frame, End_Frame, FPS và thông tin thiết bị.
5. Kiểm tra chất lượng hình ảnh/video và cập nhật Quality_Review_Status trong bảng Dataset_V1_Tracking.xlsx.
6. Xác minh quyền chia sẻ và cập nhật Share_Permission_Status.
7. Tách riêng các mẫu không đạt yêu cầu chất lượng hoặc không đủ điều kiện chia sẻ để xem xét.
8. Chỉ bàn giao mẫu có Quality_Review_Status và Share_Permission_Status đồng thời bằng Approved.

### 8.2. Nội dung bàn giao

- Bảng thống kê số lượng mẫu theo từng nhãn và từng nhóm Main/Noise.
- Bảng Dataset_V1_Tracking.xlsx.
- Hướng dẫn gán nhãn Dataset_Labeling_Guide.md.
- Danh sách các mẫu bị từ chối hoặc cần xem xét.
- Báo cáo số lượng mẫu thực tế so với mục tiêu 100 mẫu chính.
- Ghi chú về các vấn đề chất lượng dữ liệu, quyền chia sẻ và số lượng mẫu còn thiếu.

### 8.3. Nguyên tắc bàn giao

Không đưa ảnh khuôn mặt, video hoặc thông tin cá nhân lên GitHub. Chỉ chia sẻ dữ liệu thực tế qua kho lưu trữ hạn chế quyền truy cập đã được nhóm và nhà trường chấp thuận.

TV4 chỉ bàn giao cho TV1 những mẫu đã được duyệt về chất lượng và xác minh quyền chia sẻ. Sau khi TV1 hoàn thành việc sử dụng dữ liệu, quyền truy cập cần được thu hồi theo kế hoạch đã thống nhất.