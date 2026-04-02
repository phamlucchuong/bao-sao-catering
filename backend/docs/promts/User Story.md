
# USER STORIES (CHI TIẾT NGHIỆP VỤ)

Dưới đây là chi tiết các User Story để đội phát triển (Dev) có thể triển khai, được chia theo từng Epic.

## Epic 1: Quản trị Hệ thống & Master Data

### US 1.1: Thiết lập Bếp và Cửa phát
* **As an** Admin,
* **I want to** tạo mới Bếp ăn và gán các "Cửa phát" (Station) cụ thể cho bếp đó (VD: Bếp A có Cửa Món Việt, Cửa Món Hàn),
* **So that** tôi có thể phân luồng thực đơn đúng với thực tế vận hành tại nhà máy.
* **Acceptance Criteria (AC):**
    1.  Tạo được Bếp với thông tin cơ bản.
    2.  Trong Bếp, tạo được nhiều Cửa phát.
    3.  Trong Bếp, tạo được các Ca (Sáng, Trưa, Chiều).

### US 1.2: Định nghĩa Công thức món & Tính Cost tự động
* **As a** Admin/Quản lý thực phẩm,
* **I want to** nhập món ăn và chi tiết các thành phần định lượng (Recipe),
* **So that** hệ thống tự động tính ra giá vốn (Cost) của món ăn đó dựa trên giá nguyên liệu hiện tại.
* **AC:**
    1.  Form nhập món: Chọn nguyên liệu, nhập số lượng (gram/ml).
    2.  Hệ thống tự động tính: `Cost Món = Sum(Giá nguyên liệu * Số lượng)`.
    3.  Phân loại món rõ ràng (Món chính, Món rau, Canh...).

### US 1.3: Cấu hình Cơ cấu suất ăn (Meal Structure)
* **As an** Admin,
* **I want to** quy định một "Suất ăn chuẩn" bao gồm những thành phần nào (VD: 1 Mặn + 1 Xào + 1 Canh),
* **So that** AI có khuôn mẫu để nhặt món vào khay.
* **AC:**
    1.  Tạo được loại suất (VD: Suất 30k).
    2.  Cấu hình số lượng: bao nhiêu món chính, bao nhiêu món phụ, bao nhiêu tráng miệng.

---

## Epic 2: Lập kế hoạch Thực đơn (AI & Chef)

### US 2.1: Khởi tạo kế hoạch thực đơn (Input Parameters)
* **As a** Bếp trưởng,
* **I want to** chọn Bếp, Tuần, Cửa phát và nhập "Giá bán suất ăn" + "Tỷ lệ Cost mong muốn",
* **So that** hệ thống xác định được giới hạn ngân sách (Budget Cap) cho mỗi suất ăn.
* **AC:**
    1.  Giao diện chọn: Bếp -> Cửa -> Ca -> Tuần.
    2.  Input: Giá bán (VD: 25.000đ), Tỷ lệ Cost (VD: 70%).
    3.  Hệ thống hiển thị Cost mục tiêu = 17.500đ.

### US 2.2: AI Gợi ý thực đơn (AI Generation)
* **As a** Bếp trưởng,
* **I want to** nhấn nút "Tạo thực đơn AI",
* **So that** hệ thống tự động điền đầy đủ món ăn vào lịch tuần đảm bảo các quy tắc cost và dinh dưỡng.
* **AC:**
    1.  **Rule 1 (Cost):** Tổng tiền các món trong 1 ngày không vượt quá Cost mục tiêu.
    2.  **Rule 2 (Structure):** Đủ số món theo cơ cấu (US 1.3).
    3.  **Rule 3 (Variety):** Không lặp lại món chính đã ăn trong 2 ngày trước đó.
    4.  Thời gian xử lý < 5s.

### US 2.3: Điều chỉnh thực đơn thủ công (Manual Override)
* **As a** Bếp trưởng,
* **I want to** click vào một món trên thực đơn gợi ý để thay thế bằng món khác từ ngân hàng món,
* **So that** tôi có thể tùy biến theo tình hình thực tế kho hoặc sở thích khách hàng.
* **AC:**
    1.  Khi click vào món (VD: Thịt kho), hiện danh sách các món thay thế cùng loại (Món mặn).
    2.  Hiển thị giá tiền của món thay thế.
    3.  Sau khi chọn, cập nhật lại Tổng Cost của suất ăn ngày hôm đó.

### US 2.4: Cảnh báo Cost (Real-time Validation)
* **As a** Bếp trưởng,
* **I want to** thấy màu sắc cảnh báo khi tôi chọn một món quá đắt làm tổng Cost vượt định mức,
* **So that** tôi cân nhắc lại quyết định chọn món.
* **AC:**
    1.  Nếu `Tổng Cost thực tế` <= `Cost mục tiêu`: Hiển thị màu Xanh.
    2.  Nếu `Tổng Cost thực tế` > `Cost mục tiêu`: Hiển thị màu Đỏ và hiện chênh lệch (VD: +2.000đ).

---

## Epic 3: Phân quyền & Quản trị (RBAC)

### US 3.1: Phân quyền theo Bếp (Data Scoping)
* **As an** Admin,
* **I want to** gán User A chỉ được quản lý Bếp A, User B quản lý Bếp B,
* **So that** dữ liệu thực đơn của các bếp độc lập và bảo mật.
* **AC:**
    1.  Khi User A đăng nhập, danh sách Bếp chỉ hiện Bếp A.
    2.  Không thể xem hoặc sửa thực đơn của Bếp B.

### US 3.2: Duyệt thực đơn
* **As a** Quản lý Bếp,
* **I want to** xem thực đơn Bếp trưởng đã lên và bấm "Duyệt" (Approve),
* **So that** thực đơn đó chính thức được ban hành xuống bộ phận kho và nấu.
* **AC:**
    1.  Thực đơn có trạng thái: Draft (Nháp) -> Pending (Chờ duyệt) -> Approved (Đã duyệt).
    2.  Sau khi Approved, không được sửa đổi nữa (trừ khi Admin mở khóa).