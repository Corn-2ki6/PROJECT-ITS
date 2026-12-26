# SafetyDriver · Thiết kế lưu trữ sự kiện với SQLite

**Phụ trách:** TV2 — Camera, Edge AI & Data Engineer  
**Giai đoạn:** Tuần 1 (21–27/12/2026) · **Phiên bản:** 0.1 — thiết kế đề xuất  
**Tài liệu liên quan:** [Camera Pipeline](Camera_Pipeline.md) · [Kiến trúc hệ thống](System_Architecture.md) · [Thuật toán TV1](../ai/Detection_Algorithm.md)

## 1. Mục tiêu và lựa chọn công nghệ

SQLite là cơ sở dữ liệu quan hệ nhúng, phù hợp lưu lịch sử sự kiện nhỏ trên điện thoại mà không cần server. Đề xuất sử dụng `expo-sqlite` với React Native/TypeScript và Expo Development Build. TV2 thiết kế schema, repository và giao tiếp; TV3 gọi API lịch sử, TV5 xác nhận phạm vi lưu lịch sử theo MoSCoW (Should have).

Chỉ lưu dữ liệu tối thiểu để hiển thị loại cảnh báo, thời điểm và tra cứu/xóa lịch sử. Không lưu từng frame, ảnh khuôn mặt, landmark, video, âm thanh, tên, số điện thoại, vị trí hoặc dữ liệu nhận dạng. Không gửi tự động sự kiện lên cloud; camera, AI, cảnh báo vẫn hoạt động offline kể cả khi SQLite không khả dụng.

## 2. Mô hình dữ liệu

Một phiên camera có nhiều sự kiện; một sự kiện gắn đúng một loại dấu hiệu vừa đạt ngưỡng. Khi EYE và YAWN đạt ngưỡng trên cùng frame, lưu hai dòng phân biệt theo mã. Phiên có ID duy nhất giống trường `session` của TV1, không phải ID người dùng.

```mermaid
erDiagram
    MONITORING_SESSIONS ||--o{ DROWSINESS_EVENTS : contains
    MONITORING_SESSIONS {
        TEXT session_id PK
        INTEGER started_at_utc_ms
        INTEGER ended_at_utc_ms "nullable"
        TEXT end_reason "nullable"
    }
    DROWSINESS_EVENTS {
        INTEGER event_id PK
        TEXT session_id FK
        INTEGER source_frame_id
        TEXT sign_code
        INTEGER detected_at_utc_ms
        INTEGER threshold_frames
        INTEGER observed_frames
    }
```

### 2.1. monitoring_sessions

| Trường | Kiểu / ràng buộc | Ý nghĩa |
|---|---|---|
| session_id | TEXT PK, NOT NULL | UUID của một lượt camera, cùng session trong TV1 |
| started_at_utc_ms | INTEGER NOT NULL | Thời điểm bắt đầu phiên, Unix epoch milliseconds UTC |
| ended_at_utc_ms | INTEGER, NULL | Thời điểm kết thúc; NULL khi phiên còn hoạt động/chưa đóng |
| end_reason | TEXT, NULL | STOP, BREAK, BACKGROUND, INTERRUPTED; NULL khi chưa đóng |

Đề xuất tạo bản ghi phiên khi kích hoạt lịch sử. Nếu ứng dụng bị kill, phiên trước chưa đóng có thể bị đánh dấu INTERRUPTED lúc mở app lại; ended_at cùng lý do chỉ được ghi khi biết thời điểm thích hợp. Nếu không biết thời điểm kết thúc thực sự, giữ NULL và ghi lý do INTERRUPTED thay vì tạo thời điểm giả. Lần khởi động mới luôn cấp UUID khác.

### 2.2. drowsiness_events

| Trường | Kiểu / ràng buộc | Ý nghĩa |
|---|---|---|
| event_id | INTEGER PK | ID cục bộ cho dòng lịch sử |
| session_id | TEXT FK NOT NULL | Phiên nguồn |
| source_frame_id | INTEGER NOT NULL, ≥ 1 | Chính ID frame nguồn tại thời điểm vừa chạm ngưỡng |
| sign_code | TEXT NOT NULL | EYE = nhắm mắt; YAWN = ngáp; NOD = gục đầu |
| detected_at_utc_ms | INTEGER NOT NULL | Thời điểm xác nhận sự kiện để hiển thị lịch sử |
| threshold_frames | INTEGER NOT NULL | 45 cho EYE/YAWN, 60 cho NOD trong phiên bản thiết kế tuần 1 |
| observed_frames | INTEGER NOT NULL | Số frame đúng lúc chạm ngưỡng; bằng threshold_frames |

Khóa duy nhất nghiệp vụ: `(session_id, source_frame_id, sign_code)`. Việc retry sau lỗi/timeout hoặc callback bị trùng không tạo hai dòng cho cùng sự kiện. Khóa gồm sign_code để không bỏ sót tình huống nhiều dấu hiệu cùng chạm ngưỡng.

Thời điểm UTC dùng để hiển thị; thuật toán, FPS, timeout và đo latency dùng thời gian đơn điệu trong RAM, không dùng giờ UTC quyết định ngưỡng. Không lưu EAR/MAR/góc đầu từng frame hoặc dữ liệu thử nghiệm có mặt người vào cơ sở dữ liệu sản phẩm.

## 3. SQL schema đề xuất (version 1)

```sql
-- Thiết lập trên mỗi connection (foreign_keys phải bật ngoài transaction).
PRAGMA foreign_keys = ON;
PRAGMA journal_mode = WAL;

CREATE TABLE IF NOT EXISTS monitoring_sessions (
    session_id TEXT NOT NULL PRIMARY KEY,
    started_at_utc_ms INTEGER NOT NULL CHECK (started_at_utc_ms >= 0),
    ended_at_utc_ms INTEGER CHECK (ended_at_utc_ms >= 0),
    end_reason TEXT CHECK (
        end_reason IN ('STOP', 'BREAK', 'BACKGROUND', 'INTERRUPTED')
    ),
    CHECK (
        (end_reason IS NULL AND ended_at_utc_ms IS NULL)
        OR (end_reason IS NOT NULL AND
            (end_reason = 'INTERRUPTED' OR ended_at_utc_ms IS NOT NULL))
    )
);

CREATE TABLE IF NOT EXISTS drowsiness_events (
    event_id INTEGER PRIMARY KEY,
    session_id TEXT NOT NULL,
    source_frame_id INTEGER NOT NULL CHECK (source_frame_id >= 1),
    sign_code TEXT NOT NULL CHECK (sign_code IN ('EYE', 'YAWN', 'NOD')),
    detected_at_utc_ms INTEGER NOT NULL CHECK (detected_at_utc_ms >= 0),
    threshold_frames INTEGER NOT NULL,
    observed_frames INTEGER NOT NULL,
    CHECK (
        (sign_code IN ('EYE', 'YAWN') AND threshold_frames = 45)
        OR (sign_code = 'NOD' AND threshold_frames = 60)
    ),
    CHECK (observed_frames = threshold_frames),
    UNIQUE (session_id, source_frame_id, sign_code),
    FOREIGN KEY (session_id) REFERENCES monitoring_sessions(session_id)
        ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_event_time
    ON drowsiness_events(detected_at_utc_ms DESC, event_id DESC);

PRAGMA user_version = 1;
```

Ràng buộc ngưỡng cố định đảm bảo lịch sử version 1 phản ánh quy tắc README. Nếu TV5 phê duyệt đổi ngưỡng ở phiên bản sau, cần migration schema rõ ràng, giữ dữ liệu lịch sử và loại/ngưỡng cũ; không thay âm thầm. Không ràng buộc end time phải lớn hơn start time bằng đồng hồ UTC vì người dùng có thể đổi giờ hệ thống; thời lượng đánh giá phiên đo bằng đồng hồ đơn điệu.

## 4. Quy tắc ghi và truy xuất

### 4.1. Luồng ghi sự kiện

```mermaid
sequenceDiagram
    participant A as TV1 - Detection
    participant H as TV3 - HMI
    participant D as TV2 - Event Dispatcher
    participant R as SQLite Repository
    A->>D: DetectionReport (session, id, state, count, alerts)
    D->>H: Chuyển state và alert mới ngay
    alt alerts có mã mới
        D->>R: Ghi metadata bất đồng bộ theo từng mã
        R->>R: Transaction + UNIQUE chống ghi lặp
        R-->>D: Kết quả lưu / lỗi
    else alerts rỗng
        Note over D,R: Không thêm bản ghi
    end
    H->>R: Yêu cầu lịch sử / xóa lịch sử
    R-->>H: Metadata / trạng thái hoàn thành
```

1. Khi bắt đầu phiên, tạo session UUID, khởi tạo phiên trong SQLite nếu bật lịch sử. DB không được kiểm soát quyền bắt đầu giám sát.
2. Nhận report TV1. Chỉ xử lý alert khi phiên còn hợp lệ tại thời điểm nhận và `alerts` chứa mã mới; không ghi nếu chỉ state Drowsy mà alerts rỗng, Face Not Detected, System Error hoặc frame trùng.
3. Đẩy alert đến HMI ngay, đưa bản ghi metadata vào hàng đợi ghi riêng. Đối với nhiều mã trong cùng report, ghi tất cả trong một transaction; sử dụng chung thời điểm xác nhận.
4. Khi ghi lỗi, báo trạng thái lịch sử không khả dụng cho HMI; giới hạn retry/queue và giữ nguyên khóa chống trùng. Không phát lại cảnh báo vì lỗi DB. Nếu app bị kill trước ghi, có thể mất bản ghi; đây là lịch sử hỗ trợ, không phải hệ thống audit an toàn được chứng nhận.
5. Khi STOP/BREAK, loại callback AI đến muộn; metadata alert đã xác nhận trước lúc dừng vẫn được ghi theo đúng session cũ. Đóng phiên khi phù hợp; nếu khôi phục/camera restart tạo session mới.

### 4.2. Truy vấn mẫu (tham số hóa)

Tạo phiên nếu chưa có:

```sql
INSERT INTO monitoring_sessions(session_id, started_at_utc_ms)
VALUES (?, ?)
ON CONFLICT(session_id) DO NOTHING;
```

Mỗi mã trong alerts tạo tối đa một dòng:

```sql
INSERT INTO drowsiness_events(
    session_id, source_frame_id, sign_code, detected_at_utc_ms,
    threshold_frames, observed_frames
) VALUES (?, ?, ?, ?, ?, ?)
ON CONFLICT(session_id, source_frame_id, sign_code) DO NOTHING;
```

Lịch sử mặc định mới nhất trước; dùng LIMIT có giới hạn và keyset pagination nếu dữ liệu nhiều:

```sql
SELECT event_id, session_id, sign_code, detected_at_utc_ms,
       threshold_frames, observed_frames
FROM drowsiness_events
ORDER BY detected_at_utc_ms DESC, event_id DESC
LIMIT ?;
```

Trang tiếp:

```sql
SELECT event_id, session_id, sign_code, detected_at_utc_ms,
       threshold_frames, observed_frames
FROM drowsiness_events
WHERE (detected_at_utc_ms < ? OR
       (detected_at_utc_ms = ? AND event_id < ?))
ORDER BY detected_at_utc_ms DESC, event_id DESC
LIMIT ?;
```

Thống kê theo loại trong khoảng thời gian (nếu triển khai Statistics):

```sql
SELECT sign_code, COUNT(*) AS event_count
FROM drowsiness_events
WHERE detected_at_utc_ms >= ? AND detected_at_utc_ms < ?
GROUP BY sign_code;
```

Kết thúc phiên:

```sql
UPDATE monitoring_sessions
SET ended_at_utc_ms = ?, end_reason = ?
WHERE session_id = ? AND end_reason IS NULL;
```

Xóa một sự kiện hoặc tất cả lịch sử theo yêu cầu người dùng:

```sql
DELETE FROM drowsiness_events WHERE event_id = ?;
-- Xóa toàn bộ lịch sử (ưu tiên thao tác khi đã dừng giám sát):
DELETE FROM monitoring_sessions;
-- ON DELETE CASCADE xóa mọi sự kiện thuộc các phiên.
```

Xóa toàn bộ cần đồng bộ với hàng đợi ghi: ngừng ghi, xác nhận xóa, hủy các write đang chờ thuộc lịch sử trước khi xóa. Không để retry hoặc callback cũ tái tạo lịch sử đã xóa. Nếu cho phép xóa trong khi giám sát, dùng generation token của storage để phân biệt dữ liệu trước/sau xóa và tạo lại phiên metadata đúng phạm vi cho cảnh báo mới. Giải pháp tuần đầu đơn giản: chỉ cho xóa toàn bộ khi giám sát đã dừng; nếu người dùng bấm khi đang giám sát thì yêu cầu dừng trước.

## 5. Hợp đồng với TV3 (TypeScript)

```ts
type SignCode = "EYE" | "YAWN" | "NOD";
type HistoryEvent = {
  eventId: number;
  session: string;
  sourceFrameId: number;
  signCode: SignCode;
  detectedAtUtcMs: number;
  thresholdFrames: number;
  observedFrames: number;
};
type HistoryCursor = { detectedAtUtcMs: number; eventId: number };

interface HistoryRepository {
  init(): Promise<void>;
  openSession(session: string, startedAtUtcMs: number): Promise<void>;
  appendAlerts(events: Omit<HistoryEvent, "eventId">[]): Promise<void>;
  closeSession(session: string, endedAtUtcMs: number | null,
    reason: "STOP" | "BREAK" | "BACKGROUND" | "INTERRUPTED"): Promise<void>;
  list(limit: number, cursor?: HistoryCursor): Promise<HistoryEvent[]>;
  deleteEvent(eventId: number): Promise<void>;
  clearHistory(): Promise<void>;
}
```

TV3 định dạng giờ địa phương từ UTC, ánh xạ EYE/YAWN/NOD thành nhãn tiếng Việt, xử lý trạng thái rỗng/lỗi và xác nhận xóa. Không lấy số sự kiện SQLite để tính DR/FAR trực tiếp: DB không chứa TN/FN hoặc nhãn ground truth. TV4 sử dụng tập kiểm thử riêng có nhãn và đồng ý tham gia để tính KPI.

Triển khai dự kiến với `expo-sqlite`: `openDatabaseAsync`, `execAsync` cho DDL cố định, `runAsync` hoặc prepared statements cho dữ liệu tham số, transaction cho batch cùng frame. Bật foreign_keys trên mọi connection và kiểm tra `PRAGMA user_version` trước migration. Tách luồng ghi DB khỏi pipeline camera/AI và không chạy ghi đồng bộ trên UI thread.

## 6. Bảo vệ và vòng đời dữ liệu

- Privacy by Design: chỉ lưu metadata sự kiện được xác nhận, không lưu buffer, ảnh, landmark, danh tính, vị trí hoặc video. Không thu micro để giám sát.
- SQLite lưu trong app sandbox; sandbox hạn chế truy cập nhưng không đồng nghĩa mã hóa riêng dữ liệu. Nếu cần mã hóa, đánh giá SQLCipher/cấu hình build và quản lý khóa trước khi khẳng định. Không dùng hard-code secret.
- Không đồng bộ dữ liệu qua Internet. Kiểm tra cấu hình OS backup và loại trừ DB/tệp liên quan khỏi cloud backup nếu chính sách dự án yêu cầu dữ liệu chỉ ở thiết bị. Không khẳng định mọi bản sao đã bị xóa chỉ bằng DELETE; SQLite WAL, trang trống, backup có thể còn dấu vết. Nếu cần xóa vật lý, đánh giá secure_delete, checkpoint/truncate WAL, VACUUM và giới hạn hệ điều hành theo threat model.
- Chính sách đề xuất: mặc định giữ lịch sử 30 ngày hoặc cho người dùng xóa sớm; TV5 xác nhận trước triển khai. Nếu áp dụng, chạy cleanup khi app khởi tạo/đã dừng giám sát (không trong hot path camera); xóa sự kiện quá hạn rồi xóa phiên đã kết thúc không còn sự kiện.
- Không commit file DB thật hoặc dữ liệu thử có người tham gia lên repository công khai; chỉ schema và dữ liệu mô phỏng.
- MVP chỉ hỗ trợ cảnh báo; không dùng dữ liệu để chấm điểm tài xế, xác định danh tính hoặc thay thế phán đoán an toàn.

## 7. Ca kiểm tra schema và tích hợp

| ID | Ca kiểm tra | Kết quả mong đợi |
|---|---|---|
| DB01 | Thêm session và EYE tại frame 45 | 1 dòng hợp lệ |
| DB02 | Gửi lại đúng session/id/sign | Vẫn 1 dòng |
| DB03 | EYE và YAWN chạm ngưỡng ở cùng frame | Hai dòng phân biệt sign_code |
| DB04 | Frame 46 state Drowsy nhưng alerts rỗng | Không thêm dòng |
| DB05 | NOD tại frame 60 của chuỗi | Lưu ngưỡng 60; nếu Head Pose ngoài phạm vi thì không phát sinh NOD |
| DB06 | Thêm event có session không tồn tại | FK chặn |
| DB07 | EYE có threshold 44 hoặc observed 44 | CHECK chặn |
| DB08 | Cùng ID frame và sign nhưng hai session khác nhau | Lưu hai sự kiện hợp lệ |
| DB09 | Xóa một dòng có event_id đúng | Chỉ dòng được chọn biến mất |
| DB10 | Xóa toàn bộ khi dừng giám sát | Không còn session/event; write lỗi cũ không tái tạo lịch sử |
| DB11 | Tắt Internet, tạo cảnh báo | Vẫn cảnh báo và lưu local nếu DB hoạt động |
| DB12 | Giả lập DB không ghi được | HMI vẫn phát cảnh báo; lịch sử báo lỗi, không retry vô hạn |
| DB13 | Kiểm tra tệp DB sau phiên thử | Chỉ schema/metadata, không có media/landmarks |
| DB14 | Kiểm tra thứ tự, hai event cùng timestamp | Giảm dần UTC rồi event_id, không mất dòng khi phân trang |

SQL DDL có thể kiểm tra độc lập bằng SQLite; các test vòng đời, UI, cảnh báo và performance phải triển khai/chạy trên Android và iOS thật trong tuần sau. Không đánh dấu tất cả đã pass chỉ vì schema chạy được.

## 8. Nguồn tham khảo

1. Expo. [SQLite](https://docs.expo.dev/versions/latest/sdk/sqlite/) — SQLite trong Expo, API async, WAL và prepared statements.
2. TV1. [Detection_Algorithm](../ai/Detection_Algorithm.md) — alerts chỉ xuất hiện lúc vừa đạt ngưỡng.
3. TV5. [System_Architecture](System_Architecture.md) và [README](../../README.md) — lịch sử metadata, xử lý offline, quyền riêng tư và ngưỡng cảnh báo.

Nguồn nội bộ đối chiếu ngày 26/12/2026. Quy định retention 30 ngày và schema/version là đề xuất cần TV5 duyệt; tài liệu không xác nhận ứng dụng đã triển khai DB.
