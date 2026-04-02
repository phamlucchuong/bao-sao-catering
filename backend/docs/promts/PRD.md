# PRODUCT REQUIREMENT DOCUMENT (PRD)

| **Project Name** | **AI Smart Menu Planning System (Ba Sao Catering)** |
| :--- | :--- |
| **Version** | 1.0 |
| **Status** | Draft |
| **Author** | Senior Business Analyst |
| **Tech Stack** | React 19, Vite 7, Tailwind CSS 4, shadcn/ui, lucide-react |

---

## 1. TỔNG QUAN DỰ ÁN (PROJECT OVERVIEW)

### 1.1. Bối cảnh & Vấn đề (Context & Problem Statement)
Hệ thống Ba Sao quản lý quy mô lớn với hơn **70 bếp ăn công nghiệp** và ngân hàng dữ liệu **8000 món ăn**. Quy trình lên thực đơn hiện tại phụ thuộc hoàn toàn vào con người (Bếp trưởng), dẫn đến các vấn đề:
* **Khó kiểm soát Cost:** Khó cân đối thủ công để tổng chi phí nguyên liệu nằm trong định mức cho phép (Target Cost).
* **Tốn thời gian:** Việc phối hợp món ăn sao cho không trùng lặp, đảm bảo dinh dưỡng và màu sắc tốn nhiều giờ làm việc mỗi tuần.
* **Sai sót:** Dễ xảy ra tình trạng trùng món hoặc sai cơ cấu suất ăn quy định.

### 1.2. Mục tiêu giải pháp (Objectives)
Xây dựng hệ thống **AI Menu Planner** giúp:
1.  **Tự động hóa:** AI đề xuất thực đơn tuần chỉ trong vài giây dựa trên ngân hàng món ăn.
2.  **Tối ưu chi phí:** Đảm bảo **Cost thực đơn (Food Cost) $\le$ Cost định mức** (được tính từ Giá bán suất ăn).
3.  **Chuẩn hóa:** Đảm bảo đúng cơ cấu suất ăn (Số lượng món chính, phụ, rau, canh...).

---

## 2. ĐỐI TƯỢNG SỬ DỤNG (USER PERSONAS)

1.  **System Admin (Quản trị hệ thống):**
    * Chịu trách nhiệm cấu hình toàn bộ Master Data (Danh sách bếp, cửa phát, nguyên liệu, công thức món).
    * Phân quyền người dùng.
2.  **Executive Chef (Bếp trưởng - Key User):**
    * Người trực tiếp lên thực đơn cho bếp của mình.
    * Sử dụng AI để gợi ý và điều chỉnh lại thực đơn cuối cùng.
3.  **Kitchen Manager (Quản lý bếp):**
    * Giám sát hoạt động, xem báo cáo Cost và duyệt thực đơn (nếu có quy trình duyệt).

---

## 3. PHÂN TÍCH YÊU CẦU CHỨC NĂNG (FUNCTIONAL REQUIREMENTS)

### 3.1. Quản lý Dữ liệu nguồn (Master Data Management)
* **Quản lý Bếp & Cửa phát:**
    * Cấu hình thông tin Bếp (Tên, địa chỉ): mỗi bếp ăn sẽ có thực đơn khác nhau tùy theo cấu hình riêng biệt của người quản lý và đầu bếp.
    * Cấu hình **Cửa phát (Station)**: Mỗi bếp có nhiều cửa (Việt, Hàn, Trung, Nước...).
    * Cấu hình **Ca (Shift)**: Sáng, Trưa, Chiều, Đêm (Thời gian bắt đầu/kết thúc).
* **Quản lý Món ăn (Dish Library):**
    * Định nghĩa **Thành phần (Ingredient)**: Tên, Kcal, Đơn vị tính (kg, g, l), Giá nhập.
    * Định nghĩa **Món ăn (Dish)**: Tên, Loại món (Chính, Phụ, Canh...), Công thức (định lượng thành phần để tính ra Cost món).
* **Quản lý Cơ cấu & Loại suất (Meal Structure):**
    * Định nghĩa **Loại suất**: Suất cơm, Suất bún, Suất chay...
    * Định nghĩa **Cơ cấu**: 1 Suất cơm = 1 Món chính + 1 Món phụ + 1 Rau + 1 Canh + Cơm + Tráng miệng.

### 3.2. AI Lập kế hoạch Thực đơn (AI Menu Planning Core)
* **Input (Đầu vào):**
    * Chọn: Bếp -> Cửa phát -> Ca -> Tuần làm việc.
    * Nhập: **Giá bán suất ăn** (VND) và **% Cost định mức** mong muốn.
    * *Ví dụ: Giá bán 30.000đ, Cost mong muốn 70% => Cost tối đa cho phép là 21.000đ.*
* **Processing (Xử lý - AI Constraints):**
    * **Hard Constraint (Bắt buộc):** Tổng Cost các món trong 1 suất $\le$ Cost tối đa.
    * **Structure Constraint:** Đủ số lượng món theo cơ cấu đã chọn.
    * **Variety Constraint:**
        * Không lặp lại món chính trong vòng $N$ ngày.
        * Không lặp lại nguyên liệu chính trong cùng 1 bữa (Ví dụ: Không có "Gà kho" đi cùng "Canh gà").
* **Output (Đầu ra):**
    * Lưới thực đơn tuần (Thứ 2 - CN).
    * Hiển thị chi tiết món và Tổng Cost dự kiến.

### 3.3. Điều chỉnh & Chốt thực đơn (Manual Adjustment)
* Cho phép Bếp trưởng "Kéo thả" (Drag & Drop) hoặc bấm đổi món (Swap).
* Hệ thống tự động tính toán lại Cost ngay lập tức khi có sự thay đổi.
* Cảnh báo (Alert) nếu món mới thay thế làm vỡ khung Cost định mức.

---

Dựa trên mô tả bài toán, thiết kế Schema cơ sở dữ liệu dự kiến:

1.  **Kitchens**: `id`, `name`, `address`, `manager_id`.
2.  **Stations** (Cửa phát): `id`, `kitchen_id`, `name` (Việt/Hàn...), `type`.
3.  **Shifts** (Ca): `id`, `kitchen_id`, `name` (Sáng/Trưa), `start_time`, `end_time`.
4.  **Ingredients** (Thành phần): `id`, `name`, `unit` (kg, g), `calories`, `current_price`.
5.  **Dishes** (Món ăn): `id`, `name`, `type` (Chính/Phụ...), `total_cost`, `recipe_json`.
6.  **Dish_Ingredients**: Bảng trung gian link Dish & Ingredient với `quantity`.
7.  **Meal_Types** (Loại suất): `id`, `name` (Suất thường, Suất cải thiện).
8.  **Meal_Structures** (Cơ cấu): `id`, `meal_type_id`, `main_dish_qty`, `side_dish_qty`, `soup_qty`...
9.  **Menus** (Thực đơn - Core):
    * `id`, `kitchen_id`, `station_id`, `shift_id`, `date`.
    * `sale_price` (Giá bán), `target_cost_percent` (Cost định mức %).
    * `status` (Draft, Approved).
10. **Menu_Details**: `id`, `menu_id`, `dish_id`, `dish_type`.

---

## 5. YÊU CẦU PHI CHỨC NĂNG (NON-FUNCTIONAL REQUIREMENTS)
* **Performance:** AI generation phải phản hồi dưới 5 giây cho thực đơn 1 tuần.
* **UI/UX:** Giao diện tối giản, sử dụng Shadcn/ui cards để hiển thị món ăn, trực quan hóa mức độ Cost bằng màu sắc (Xanh = Đạt, Đỏ = Vượt).
* **Scalability:** Thiết kế DB chịu tải cho 70 bếp x 3 ca x 365 ngày.

---
---
