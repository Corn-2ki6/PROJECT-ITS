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

| STT | Nhóm dữ liệu | Mô tả | Nhãn | Phân loại |
|---|---|---|---|---|
| 1 | Tỉnh táo | Người tham gia mở mắt và giữ trạng thái tỉnh táo bình thường | Normal | Mẫu chính |
| 2 | Nhắm mắt kéo dài | Người tham gia mô phỏng hành vi nhắm mắt kéo dài | Eye_Closure | Mẫu chính |
| 3 | Ngáp | Người tham gia mô phỏng hành vi ngáp | Yawn | Mẫu chính |
| 4 | Gục đầu | Người tham gia mô phỏng hành vi gục đầu | Head_Droop | Mẫu chính |
| 5 | Không phát hiện khuôn mặt | Khuôn mặt không xuất hiện hoặc không được camera phát hiện | No_Face | Mẫu phụ |
| 6 | Chất lượng hình ảnh thấp | Hình ảnh không đủ chất lượng để nhận diện | Low_Quality | Mẫu phụ |
| 7 | Chớp mắt | Người tham gia thực hiện hành vi chớp mắt bình thường | Blink | Mẫu phụ |
| 8 | Nói chuyện | Người tham gia nói chuyện trong quá trình ghi hình | Talking | Mẫu phụ |

Lưu ý: Nhóm Head Droop chỉ được thu thập và đánh giá nếu chức năng nhận diện gục đầu được triển khai trong phiên bản cuối của ứng dụng.

### 2.2. Quy mô dữ liệu dự kiến

Dataset V1 đặt mục tiêu thu thập 100 mẫu chính, bao gồm các trạng thái bình thường, nhắm mắt kéo dài, ngáp và gục đầu. Số lượng cụ thể của từng nhóm được trình bày tại mục 2.3.

Mục tiêu 100 mẫu là kế hoạch thu thập ban đầu, không phải số lượng dữ liệu thực tế đã hoàn thành. Số lượng thực tế sẽ được TV4 thống kê và báo cáo sau quá trình thu thập, kiểm tra và duyệt dữ liệu.
### 2.3. Phân bổ mục tiêu Dataset V1

Dataset V1 có mục tiêu thu thập 100 mẫu chính, được phân bổ như sau:

| STT | Nhãn | Số lượng mục tiêu | Nhóm |
|---|---|---:|---|
| 1 | Normal | 50 | Mẫu chính |
| 2 | Eye_Closure | 25 | Mẫu chính |
| 3 | Yawn | 15 | Mẫu chính |
| 4 | Head_Droop | 10 | Mẫu chính |
| | **Tổng mẫu chính** | **100** | |

Ngoài 100 mẫu chính, nhóm thu thập riêng các mẫu phụ để kiểm tra khả năng xử lý nhiễu và tình huống ngoại lệ, bao gồm:

- Blink: Chớp mắt thông thường.
- Talking: Nói chuyện trước camera.
- No_Face: Không phát hiện được khuôn mặt.
- Low_Quality: Hình ảnh có chất lượng thấp.

Các mẫu phụ không được cộng vào tổng 100 mẫu chính. Mỗi mẫu cần có mã định danh riêng và thông tin nhãn, Sample_Type, frame đầu, frame cuối, FPS, thiết bị và trạng thái duyệt.

Nếu không thu thập đủ số lượng mục tiêu, TV4 ghi nhận số lượng thực tế và báo cáo rõ phần còn thiếu, không tự tạo dữ liệu để bù.
## 3. Phương pháp thu thập dữ liệu

### 3.1. Đối tượng tham gia
Dữ liệu được thu thập từ những người tham gia tự nguyện, ưu tiên người từ đủ 18 tuổi trở lên và có khả năng thực hiện các hành vi mô phỏng theo hướng dẫn.

Trước khi ghi hình, người tham gia phải được thông báo rõ về mục đích thu thập, loại dữ liệu được ghi nhận, cách sử dụng, lưu trữ, chia sẻ và thời hạn lưu dữ liệu. Việc thu thập chỉ được thực hiện sau khi người tham gia đã đồng ý.

Người tham gia có quyền từ chối hoặc rút lại sự đồng ý. Khi người tham gia rút lại sự đồng ý, nhóm phải xử lý và xóa dữ liệu liên quan sớm nhất có thể theo quy trình đã thống nhất.

Trong Dataset V1, nhóm chỉ tiến hành thu thập với người từ đủ 18 tuổi trở lên. Không thu thập dữ liệu từ người dưới 18 tuổi nếu chưa có quy trình chấp thuận rõ ràng từ nhà trường và người giám hộ.

### 3.2. Quy trình thu thập

Quy trình thu thập dữ liệu dự kiến gồm các bước:

1. Giải thích mục đích, phạm vi sử dụng dữ liệu và xin sự đồng ý của người tham gia.
2. Chuẩn bị điện thoại, camera trước và môi trường thu thập an toàn.
3. Kiểm tra chất lượng hình ảnh, ánh sáng và khả năng quan sát khuôn mặt.
4. Ghi nhận trạng thái tỉnh táo bình thường (Normal).
5. Hướng dẫn người tham gia mô phỏng hành vi nhắm mắt kéo dài (Eye_Closure).
6. Hướng dẫn người tham gia mô phỏng hành vi ngáp (Yawn).
7. Hướng dẫn người tham gia mô phỏng hành vi gục đầu (Head_Droop), nếu chức năng này được triển khai.
8. Ghi nhận các mẫu phụ như chớp mắt (Blink) và nói chuyện (Talking) để kiểm tra khả năng phân biệt với dấu hiệu buồn ngủ.
9. Ghi nhận riêng các tình huống không phát hiện khuôn mặt (No_Face) và chất lượng hình ảnh thấp (Low_Quality).
10. Kiểm tra dữ liệu sau khi thu thập, xác định khoảng frame và FPS.
11. Gán nhãn, cấp mã định danh, kiểm tra chất lượng và xác minh quyền chia sẻ.
12. Lưu trữ dữ liệu theo quy định và cập nhật bảng theo dõi Dataset V1.
### 3.3. Điều kiện thu thập

- **Thiết bị và địa điểm:**
  - Sử dụng điện thoại Android hoặc iPhone có camera trước.
  - Camera được đặt cố định, hướng về khuôn mặt người tham gia.
  - Ưu tiên ghi hình trong phòng riêng, có đủ ánh sáng.
  - Nếu ghi hình trong xe, xe phải tắt máy và đỗ tại vị trí an toàn.
  - Tuyệt đối không mô phỏng hành vi buồn ngủ khi xe đang chạy.

- **Điều kiện ghi hình:**
  - Camera không bị che khuất đối với các mẫu chính.
  - Khuôn mặt người tham gia nằm trong phạm vi quan sát của camera đối với các mẫu chính.
  - Ánh sáng yếu vẫn có thể được ghi nhận nếu còn đủ khả năng quan sát. Nếu không thể đánh giá hành vi, phân loại Low_Quality và ghi rõ lý do.
  - Có thể thay đổi từng yếu tố như góc mặt, kính hoặc khoảng cách. Ghi nhận điều kiện thực tế cho từng mẫu.
  - Ghi nhận FPS thực tế của video hoặc luồng dữ liệu, không mặc định tất cả thiết bị có cùng FPS.
  - Dừng ghi hình khi người tham gia yêu cầu hoặc cảm thấy khó chịu.

- **Các tình huống cần thu thập:**
  - Normal: Trạng thái bình thường, người tham gia tỉnh táo.
  - Eye_Closure: Nhắm mắt kéo dài.
  - Yawn: Ngáp.
  - Head_Droop: Gục đầu, nếu chức năng này được triển khai.
  - Blink: Chớp mắt thông thường, dùng để kiểm tra khả năng phân biệt với nhắm mắt kéo dài.
  - Talking: Nói chuyện trước camera, dùng để kiểm tra tình huống có chuyển động khuôn mặt.
  - No_Face: Không phát hiện được khuôn mặt trong khung hình.
  - Low_Quality: Hình ảnh không đủ chất lượng để đánh giá hành vi.

Các mẫu Blink, Talking, No_Face và Low_Quality được ghi nhận riêng dưới dạng mẫu nhiễu (Noise), không cộng vào mục tiêu 100 mẫu chính.

## 4. Quản lý, lưu trữ và bảo mật dữ liệu

### 4.1. Lưu trữ dữ liệu

- TV4 chịu trách nhiệm quản lý bản gốc của video và phiếu đồng ý tham gia.
- Bản gốc phải được lưu trong kho mã hóa được nhóm hoặc nhà trường chấp thuận.
- Chỉ những người được phân quyền mới được truy cập dữ liệu.
- Không lưu video, hình ảnh khuôn mặt hoặc thông tin cá nhân trên GitHub.
- Không gửi video qua các nhóm chat hoặc kênh trao đổi không được phê duyệt.
- Chỉ bắt đầu thu thập video thật sau khi nơi lưu trữ và quy trình đồng ý tham gia được xác nhận.

### 4.2. Quyền truy cập và chia sẻ

- TV4 là người quản lý bản gốc video và phiếu đồng ý tham gia.
- TV1 chỉ được xem các clip mà người tham gia đã cho phép chia sẻ trong phạm vi dự án.
- Việc chia sẻ được thực hiện thông qua kho lưu trữ hoặc thư mục có giới hạn quyền truy cập đã được nhóm hoặc nhà trường chấp thuận.
- Chỉ bàn giao các mẫu có `Quality_Review_Status = Approved` và `Share_Permission_Status = Approved`.
- TV1 chỉ được sử dụng dữ liệu cho mục đích kiểm thử dự án SafetyDriver, không tự ý sao chép hoặc chia sẻ cho người khác.
- TV4 cần kiểm soát danh sách thành viên được cấp quyền truy cập và phạm vi dữ liệu được chia sẻ.
- Khi TV1 hoàn thành công việc, TV4 phối hợp thu hồi quyền truy cập theo kế hoạch đã thống nhất.

Việc xóa tên người tham gia khỏi video không đồng nghĩa với việc video đã được ẩn danh hoàn toàn, vì khuôn mặt vẫn có thể được sử dụng để nhận diện cá nhân.

### 4.3. Thời hạn lưu trữ và xóa dữ liệu

TV5 đề xuất xóa bản gốc và bản chia sẻ sau 90 ngày kể từ ngày nộp báo cáo cuối kỳ. Đây là thời hạn đề xuất và chỉ được áp dụng sau khi nhóm và nhà trường có thẩm quyền chấp thuận.

Trước khi áp dụng, nhóm cần xác định rõ thời điểm bắt đầu tính thời hạn lưu trữ, phạm vi dữ liệu cần xóa và người chịu trách nhiệm thực hiện.

Nếu người tham gia rút lại sự đồng ý, nhóm cần tiếp nhận và xử lý yêu cầu, đồng thời xóa dữ liệu liên quan sớm nhất có thể theo quy trình đã được thống nhất.

Việc xóa dữ liệu cần bao gồm bản gốc và các bản sao được chia sẻ trong phạm vi nhóm quản lý. Kết quả xử lý cần được ghi nhận để tránh tiếp tục sử dụng dữ liệu đã có yêu cầu rút lại sự đồng ý.

### 4.4. Nguyên tắc bảo mật

- Không công khai dữ liệu có thể nhận diện người tham gia.
- Không tự ý chia sẻ dữ liệu ngoài phạm vi đã được người tham gia đồng ý.
- Không sử dụng dữ liệu cho mục đích khác ngoài phạm vi đã thông báo.
- Chỉ cấp quyền truy cập cho thành viên có nhiệm vụ liên quan đến dữ liệu.
- Kiểm soát quyền truy cập trong suốt quá trình lưu trữ và bàn giao.
- Không tự ý sao chép, tải xuống hoặc chuyển tiếp dữ liệu sang vị trí lưu trữ khác khi chưa được phép.
- Khi phát hiện truy cập trái phép hoặc chia sẻ nhầm dữ liệu, cần thông báo cho người phụ trách và nhóm để xử lý.
- Khi kết thúc quá trình sử dụng, cần thu hồi quyền truy cập và thực hiện xóa dữ liệu theo thời hạn đã được phê duyệt.

## 5. Quy trình gán nhãn và duyệt dữ liệu

### 5.1. Mã hóa mẫu dữ liệu

Mỗi mẫu được cấp một mã định danh riêng theo quy ước:

- Sample_ID: SD_S001, SD_S002, SD_S003,...
- Participant_ID: P001, P002, P003,...

Không sử dụng họ tên hoặc thông tin nhận dạng trực tiếp của người tham gia trong bảng theo dõi dữ liệu. Thông tin liên kết giữa mã người tham gia và danh tính thật (nếu có) phải được lưu riêng, giới hạn quyền truy cập.

Một người tham gia có thể đóng góp nhiều mẫu dữ liệu khác nhau. Vì vậy, một Participant_ID có thể liên kết với nhiều Sample_ID, nhưng mỗi Sample_ID phải là duy nhất.

### 5.2. Thông tin cần ghi nhận

Mỗi mẫu cần có các thông tin:
- Sample_ID: Mã định danh mẫu dữ liệu.
- Participant_ID: Mã định danh người tham gia.
- Label: Nhãn hành vi hoặc trạng thái.
- Sample_Type: Phân loại mẫu chính (Main) hoặc mẫu nhiễu (Noise).
- Start_Frame: Frame bắt đầu hành vi.
- End_Frame: Frame kết thúc hành vi.
- FPS: Số khung hình trên giây thực tế.
- Device: Thiết bị sử dụng.
- Lighting: Điều kiện ánh sáng.
- Quality_Review_Status: Trạng thái duyệt chất lượng.
- Share_Permission_Status: Trạng thái quyền chia sẻ dữ liệu.
- Notes: Ghi chú bổ sung nếu cần thiết.

### 5.3. Nguyên tắc gán nhãn và kiểm tra

- Mỗi mẫu là một clip hoặc đoạn dữ liệu thể hiện một hành vi hoặc trạng thái cụ thể.
- Mỗi mẫu chỉ có một nhãn chính.
- Nếu nhiều hành vi xuất hiện nối tiếp và xác định được ranh giới, cần tách thành các mẫu riêng.
- Hành vi phụ hoặc điều kiện đặc biệt được ghi trong Notes.
- Nếu không thể xác định rõ nhãn hoặc ranh giới frame, chuyển mẫu sang trạng thái Pending để xem xét.
- Start_Frame là frame đầu tiên hành vi xuất hiện.
- End_Frame là frame cuối cùng hành vi còn xuất hiện.
- Đối với Eye_Closure, End_Frame là frame cuối cùng mắt vẫn nhắm, không tính frame mắt đã mở lại.
- FPS phải ghi theo giá trị thực tế, không mặc định 30 FPS.
- TV4 kiểm tra mã mẫu trùng, nhãn thiếu, frame không hợp lệ và thông tin thiết bị.
- Các mẫu chưa rõ cần được người thứ hai rà soát trước khi đưa vào tập đánh giá.

### 5.4. Trạng thái duyệt

Việc duyệt dữ liệu được chia thành hai nội dung độc lập.

**Duyệt chất lượng:**

- Pending: Chưa kiểm tra.
- Approved: Đạt yêu cầu chất lượng.
- Rejected: Không đạt yêu cầu chất lượng.

**Quyền chia sẻ:**

- Pending: Chưa xác minh quyền chia sẻ.
- Approved: Đã xác minh được phép chia sẻ.
- Rejected: Không được phép chia sẻ.

Một mẫu chỉ đủ điều kiện bàn giao cho TV1 khi đồng thời thỏa mãn cả hai điều kiện: `Quality_Review_Status = Approved` và `Share_Permission_Status = Approved`. Nếu một trong hai trạng thái là Pending hoặc Rejected, mẫu chưa được phép bàn giao.

### 5.5. Nguyên tắc bàn giao

TV4 chịu trách nhiệm kiểm tra mã mẫu, nhãn, loại mẫu, frame bắt đầu, frame kết thúc, FPS, thông tin thiết bị và trạng thái duyệt trước khi bàn giao.

Chỉ những mẫu có `Quality_Review_Status = Approved` và `Share_Permission_Status = Approved` mới được phép chia sẻ cho TV1.

Các mẫu chưa được duyệt, không đạt yêu cầu chất lượng hoặc chưa có quyền chia sẻ phải được giữ lại, không chuyển cho TV1.

Việc bàn giao cần ghi nhận danh sách Sample_ID, thời điểm bàn giao và phạm vi quyền truy cập để thuận tiện cho việc quản lý.

Sau khi TV1 hoàn thành công việc, TV4 phối hợp thu hồi quyền truy cập vào thư mục chia sẻ theo kế hoạch đã thống nhất.

## 6. Đối chiếu với kết quả ứng dụng

- Với frame nguồn hợp lệ, chỉ tính mỗi ID frame một lần. Kỳ vọng một cảnh báo khi nhắm mắt hoặc ngáp đạt 45 frame liên tiếp, gục đầu đạt 60 frame nếu chức năng này được triển khai.
- Không phát lại cảnh báo trong cùng một chuỗi hành vi.
- Đánh giá riêng từng dấu hiệu và thiết bị.
- Ghi kết quả theo mẫu trong [sổ kiểm thử](Test_Cases.xlsx), đối chiếu với [kế hoạch kiểm thử](Test_Plan.md).
- Kiểm tra riêng các chuỗi bị ngắt và trường hợp cảnh báo lặp.
- Báo cáo số mẫu thực tế theo nhóm, các trường hợp không thể giám sát và lý do.
- Không coi mẫu không quan sát được là âm tính.
- Ghi riêng các lần bỏ sót và chỉ tính TTD cho lần phát hiện thành công.

## 7. Điều kiện bắt đầu thu thập

Trước khi thu thập dữ liệu thật, TV4 phối hợp với TV5 xác nhận:

- Thiết bị Android và iOS dự kiến sử dụng.
- Người rà soát và duyệt nhãn.
- Nơi lưu trữ dữ liệu được nhóm hoặc nhà trường chấp thuận.
- Quy trình lấy và quản lý sự đồng ý tham gia.
- Quyền truy cập và phạm vi chia sẻ dữ liệu.
- Thời hạn lưu trữ và xóa dữ liệu đã được phê duyệt.

Các nội dung chưa được xác nhận cần được ghi nhận trong Issue để nhóm theo dõi và xử lý.

Kế hoạch dữ liệu không đồng nghĩa với việc đã thu thập đủ 100 mẫu hoặc đã đo được các chỉ số KPI. Kết quả thực tế chỉ được cập nhật sau khi có dữ liệu và kiểm thử tương ứng.