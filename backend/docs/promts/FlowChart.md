# System Diagrams & Flowcharts

## 1. Quy trình Thiết lập Dữ liệu nguồn (System Admin)
**Mục đích:** Quy trình này mô tả cách Quản trị viên (Admin) cấu hình cho hệ thống. Đây là bước tiên quyết để AI có dữ liệu sạch (Master Data) để xử lý.

```mermaid
    graph TD
    %% Define Styles
    classDef actor fill:#f9f,stroke:#333,stroke-width:2px;
    classDef process fill:#e1f5fe,stroke:#0277bd,stroke-width:2px;
    classDef database fill:#e0e0e0,stroke:#616161,stroke-width:2px;

    %% Nodes
    Admin((System Admin)):::actor
    Start_Admin[Đăng nhập hệ thống]
    Dashboard_Admin[Trang quản trị Master Data]
    
    %% Config Actions
    Config_Kitchen[Cấu hình Bếp / Cửa phát / Ca]
    Config_Dish[Quản lý Món ăn & Công thức]
    Config_Price[Cập nhật giá Nguyên liệu thị trường]
    Config_Structure[Định nghĩa Cơ cấu suất ăn]
    
    %% Database
    DB_Master[(Database: Ingredients, Dishes, Recipes)]:::database

    %% Flows
    Admin --> Start_Admin
    Start_Admin --> Dashboard_Admin
    
    Dashboard_Admin --> Config_Kitchen
    Dashboard_Admin --> Config_Structure
    
    Dashboard_Admin --> Config_Dish
    Config_Dish -- Lưu công thức --> DB_Master
    
    Dashboard_Admin --> Config_Price
    Config_Price -- Cập nhật giá vốn --> DB_Master

```

## 2. Quy trình Lập Kế hoạch Thực đơn với AI (Executive Chef)
**Mục đích:** Đây là luồng nghiệp vụ cốt lõi (Core Business). Sơ đồ mô tả sự tương tác giữa Bếp trưởng và AI: từ lúc nhập yêu cầu, AI xử lý, đến vòng lặp (Loop) điều chỉnh thủ công để tối ưu Cost trước khi chốt.

``` mermaid
    graph TD
    %% Define Styles
    classDef actor fill:#f9f,stroke:#333,stroke-width:2px;
    classDef process fill:#e1f5fe,stroke:#0277bd,stroke-width:2px;
    classDef decision fill:#fff9c4,stroke:#fbc02d,stroke-width:2px;
    classDef ai fill:#d1c4e9,stroke:#512da8,stroke-width:2px,stroke-dasharray: 5 5;

    %% Nodes
    Chef((Executive Chef)):::actor
    Start_Chef[Đăng nhập]
    Dashboard_Chef[Trang chủ Bếp trưởng]
    Select_Scope[Chọn: Bếp / Cửa phát / Ca / Tuần]
    
    %% Input
    subgraph "Input Parameters (Đề bài cho AI)"
        P1[Giá bán suất ăn]
        P2[% Cost định mức]
        P3[Cơ cấu suất ăn mong muốn]
    end
    
    Action_Gen{Chạy AI Generative?}:::decision
    AI_Process[[AI Processing Logic]]:::ai
    
    %% AI Logic Detail
    subgraph "AI Blackbox Logic"
        L1(Lọc món theo Cơ cấu & Giá) --> L2(Kiểm tra ràng buộc trùng lặp) --> L3(Tối ưu hóa Tổng Cost)
    end
    
    View_Result[Hiển thị Lưới thực đơn Tuần]
    Check_Cost{Kiểm tra Cost & Món}:::decision
    
    %% Manual Edit Loop
    Manual_Edit[Điều chỉnh thủ công]
    Edit_Action1[Kéo thả / Swap món]
    Auto_Recalc[Hệ thống tự tính lại Cost]
    Check_Alert{Vượt Cost?}:::decision
    Show_Alert[Cảnh báo Đỏ]
    Show_OK[Hiển thị Cost Xanh]
    
    Submit_Menu[Gửi duyệt / Chốt thực đơn]

    %% Flows
    Chef --> Start_Chef --> Dashboard_Chef --> Select_Scope
    Select_Scope --> P1 & P2 & P3
    P1 & P2 & P3 --> Action_Gen
    
    Action_Gen -- Yes --> AI_Process
    AI_Process --- L1
    L3 --> View_Result
    
    View_Result --> Check_Cost
    
    %% Loop Logic
    Check_Cost -- Chưa đạt / Cần sửa --> Manual_Edit
    Manual_Edit --> Edit_Action1 --> Auto_Recalc --> Check_Alert
    
    Check_Alert -- Yes --> Show_Alert
    Show_Alert --> Manual_Edit
    
    Check_Alert -- No --> Show_OK
    Show_OK --> Check_Cost
    
    Check_Cost -- Đã duyệt --> Submit_Menu
```

## 3. Quy trình Phê duyệt & Hậu cần (Kitchen Manager)
**Mục đích:** Quy trình sau khi thực đơn được Bếp trưởng gửi đi. Quản lý sẽ kiểm tra lần cuối và hệ thống sẽ thực hiện các tác vụ hậu cần (in ấn, xuất phiếu mua hàng).


``` mermaid
    graph TD
    %% Define Styles
    classDef actor fill:#f9f,stroke:#333,stroke-width:2px;
    classDef process fill:#e1f5fe,stroke:#0277bd,stroke-width:2px;
    classDef decision fill:#fff9c4,stroke:#fbc02d,stroke-width:2px;
    classDef endstate fill:#ffcdd2,stroke:#c62828,stroke-width:2px;
    classDef success fill:#c8e6c9,stroke:#2e7d32,stroke-width:2px;

    %% Nodes
    Manager((Kitchen Manager)):::actor
    Input_Menu[Thực đơn chờ duyệt từ Chef]
    Notify_Manager[Hệ thống thông báo]
    Manager_Review[Xem chi tiết Thực đơn & Cost]
    Decision_Approve{Quyết định duyệt?}:::decision
    
    Return_Chef[Trả về yêu cầu sửa]:::endstate
    Finalize[Lưu trạng thái Approved]:::success
    
    Export_Procurement[Xuất phiếu dự trù nguyên liệu]
    Export_Print[In thực đơn niêm yết]

    %% Flows
    Input_Menu --> Notify_Manager
    Manager --> Notify_Manager
    Notify_Manager --> Manager_Review
    Manager_Review --> Decision_Approve
    
    Decision_Approve -- Reject (Từ chối) --> Return_Chef
    Decision_Approve -- Approve (Duyệt) --> Finalize
    
    Finalize --> Export_Procurement
    Finalize --> Export_Print
```