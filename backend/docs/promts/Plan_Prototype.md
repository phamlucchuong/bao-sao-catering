# Plan for AI Smart Menu Planning System (Ba Sao Catering) Prototype

This document outlines the plan for creating the interactive prototype for the AI Smart Menu Planning System (Ba Sao Catering).
Based on: PRD v1.1, User Stories, and Tech Stack.

## 1. Style Guide Strategy
**Objective:** Define the visual language ("Premium SaaS" look) before building components.
**Source of Truth:** [UI UX Pro Max Skill] & `Logo_square.svg`.

### 1.1. Color Palette (Derived from Logo)
*   **Primary Brand Colors:**
    *   **Green:** `#1D8E42` (Success states, primary actions, "Safe").
*   **Neutral / Background:**
    *   **Background:** `#F8FAFC` (Slate-50) or `#FFFFFF` for clean look.
    *   **Dark Mode:** `#0F172A` (Slate-900) as base.
    *   **Surface:** White with subtle border/shadows.
*   **Semantic Colors:**
    *   **Destructive:** Red-500.
    *   **Warning:** Amber-500.

### 1.2. Typography
*   **Font Family:** `Roboto` (Standard, highly readable) or `Outfit` (Modern, geometric - good for headers).
*   **Scale:**
    *   H1: 24/32px (Page Titles).
    *   H2: 20/28px (Section Headers).
    *   Body: 14/20px (Standard text).
    *   Small: 12/16px (Meta data, table headers).

### 1.3. UI Components (Shadcn/ui Customization)
*   **Radius:** `0.5rem` (Rounded-lg).
*   **Shadows:** `shadow-sm` for cards, `shadow-md` for dropdowns/modals.
*   **Visual Style:**
    *   **Cards:** White background, thin border (`border-slate-200`), subtle shadow.
    *   **Inputs:** Clean borders, focus ring using Brand Blue (`#1b8fd2`).
    *   **Buttons:**
        *   Primary: Gradient or Solid Brand Blue/Green.
        *   Secondary: Outline with colored text.
    *   **Glassmorphism:** Use sparingly on sticky headers or overlays (`backdrop-blur-md`).

---

## 2. Master Layout Plan
**Objective:** Create a reusable shell application.

### 2.1. Structural Components
1.  **Sidebar (Left)**
    *   **Logo Area:** Hiển thị `tristar_logo.png` + Tên ứng dụng (Tristar smart menu).
    *   **Navigation Menu:**
        *   Dashboard (Icon nhà).
        *   Kế hoạch thực đơn (Icon dao nĩa).
        *   Quản lý bếp (Icon mũ đầu bếp).
        *   Danh mục món ăn (Icon quyển sách).
        *   Người dùng (Icon người dùng).
        *   Tùy chỉnh cơ cấu (Icon bánh răng/cài đặt).
            * Cơ cấu suất ăn
            * Cơ cấu cửa phát theo ca
            * Cơ cấu giá và Cost định mức
            * Cơ cấu các ràng buộc và quy tắc
    *   **Footer:** Thông tin phiên bản, nút thu gọn.

2.  **Top Header (Trên cùng)**
    *   **Trái:** Breadcrumbs (Ví dụ: `Trang chủ > Kế hoạch thực đơn > Chi tiết thực đơn`).
    *   **Phải:**
        *   Chuyển đổi giao diện (Sáng/Tối).
        *   Thông báo.
        *   User Profile Dropdown (Avatar, Tên, Đăng xuất).

3.  **Main Content Area**
    *   Padding: `p-6`.
    *   Max-width: `max-w-7xl` or Fluid.
    *   Background: Light Gray (`#F8FAFC`) to contrast with White Cards.

---

## 3. Page Implementation Plan
**Objective:** Create specific pages to visualize key user stories.

### 3.1. Authentication
*   **Page: Login**
    *   **Layout:** Split screen (Left: Branding/Art, Right: Form) or Centered Card.
    *   **Form:**
        *   Tabs: Login".
        *   Inputs: Email/Username, Password.
        *   Button: "Sign In".
    *   **Feature:** Error handling demonstration (Invalid credentials).

### 3.2. Tổng quan
*   **Page: Tổng quan**
    *   **Stats Cards:** Tổng số món ăn, Thực đơn đang hoạt động, Số bếp quản lý, Người dùng hoạt động
    *   **Charts:** Tỉ lệ hoàn thành thực đơn (Wave)
    <!-- *   **Recent Activity:** Table of recent logins or device assignments. -->

### 3.3. Quản lý thực đơn
*   **Page: Quản lý thực đơn**
    *   **Steps:** Chọn bếp, Chọn tuần (mặc định là tuần tiếp theo), chọn ca ăn, tạo menu bởi AI.
    *   **Actions:** mỗi bước sẽ có actions cụ thể theo bước đó, sau khi thực hiện đầy đủ quy trình tuần tự các bước sẽ đến bước tạo menu bằng AI, sau khi tạo xong cho kết qua là lưới menu trong tuần được chọn

### 3.4. Quản lý bếp
*   **Page: Quản lý bếp**
    *   **Search:** Tìm kiếm các bếp theo tên hoặc mã.
    *   **Filters:** lọc các bếp theo filters như trạng thái bếp: hoạt động, ngừng hoạt động, tạm ngưng hoạt động
    *   **Table:** Bảng chứa thông tin các bếp ăn.
        *   **Columns:** mã bếp, tên bếp, địa chỉ, sức chứa (suất ăn/ ngày), tên người quản lý, thông tin liên hệ (sdt của người quản lý), trạng thái bếp ăn (hoạt động/tạm ngưng hoạt động), thao tác
        *   **Actions:** xem thông tin chi tiết của bếp ăn, chỉnh sửa thông tin bếp ăn, xóa bếp ăn
    *   **Paging:** Phân trang 


### 3.5. Danh mục món ăn
*   **Page: Danh mục món ăn**
    *   **Search:** Tìm kiếm món ăn theo tên hoặc mã.
    *   **Filters:** lọc các món theo filters như trạng thái món: hoạt động, chờ duyệt, đã xóa. Lọc món ăn theo bếp ăn
    *   **Table:** Bảng chứa thông tin các món ăn.
        *   **Columns:** mã món ăn, tên món ăn, loại món, giá vốn, bếp ăn, tạng thái món ăn, ngày cập nhật, thao tác
        *   **Actions:** xem thông tin chi tiết của món ăn ăn (gồm những nguyên liệu nào), chỉnh sửa thông tin món ăn, xóa món ăn
    *   **Paging:** Phân trang 

### 3.6. Người dùng
*   **Page: Người dùng**
    *   **Stats Cards:** Tổng người dùng, Đang hoạt động, Không hoạt động
    *   **Search:** Tìm kiếm người dùng theo tên hoặc mã.
    *   **Filters:** lọc người dùng theo filters như trạng thái món: hoạt động, chờ duyệt, đã xóa. Lọc theo bếp ăn, theo vai trò
    *   **Table:** Bảng chứa thông tin người dùng.
        *   **Columns:** tên người dùng, vai trò, bếp hoạt động, trạng thái, đăng nhập cuối, thao tác
        *   **Actions:** xem thông tin chi tiết của người dùng, chỉnh sửa thông tin người dùng, xóa người dùng
    *   **Paging:** Phân trang 


## 4. Execution Checklist

- [x] **1. Setup:** Initialize React + Vite + Tailwind + Shadcn + Lucide-react Icons.
- [x] **2. Theming:** Configure `tailwind.config.js` with Brand Colors.
- [x] **3. Layout:** Build `Sidebar`, `Header`, `Layout` component.
- [x] **4. Components:** Build reusable components.
    - [x] `ProCard` (Container with standard styling)
    - [x] `StatusBadge` (Reusable status indicator)
    - [x] `DataTable` (Enhanced table with search/filter)
- [x] **5. Pages:** Implement pages with dummy data.
    - [x] **Auth:** Login Page.
    - [x] **Tổng quan:** Home Stats & Charts.
    - [x] **Quản lý thực đơn:** Grid views.
    - [x] **Quản lý bếp:** List & Detail views.
    - [x] **Danh mục món ăn:** List & Detail views.
    - [x] **Người dùng:** List & Detail views.
