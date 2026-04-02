# API DESIGN SPECIFICATION
**Project:** [Basao-Catering]
**Tech Stack:** Golang, Echo v5 Framework, GORM (PostgreSQL 18), Atlas DB Migration
**Architecture:** Clean Architecture (Controller - Service - Repository)

## 1. Data Models (GORM Structures)
**Tham khảo file schema.sql để hiểu về các bảng và quan hệ**

## 2. API Groups & Endpoints
### Group: [system] : prefix api hệ thống 
- **Base Path:** `/api/v1`
- **Endpoints:**
    - `GET /health`: [kiểm tra sức khỏe server]

- **Các Api sẽ có dạng sau**: "/api/v1/" + "group" + "/" + "endpoint"

*    ### Group: [auth] : prefix api xác thực
    - **Base Path:** `/auth` (`/api/v1/auth`)
    - **Endpoints:**
        - `POST /register`: [đăng ký tài khoản]
        - `POST /login`: [đăng nhập tài khoản]
        - `POST /refresh`: [làm mới token]
        - `POST /logout`: [đăng xuất tài khoản]

*    ### Group: [users] : prefix api người dùng
    - **Base Path:** `/users`
    - **Endpoints:** 
        - `GET /`: [lấy danh sách người dùng]
        - `GET /:id`: [lấy thông tin người dùng]
        - `POST /`: [tạo người dùng]
        - `PUT /:id`: [cập nhật thông tin người dùng]
        - `DELETE /:id`: [xóa người dùng]

### Tương tự với các model khác

## 3. Standard Response Format
- Success: `{ "code": 200, "message": "success", "data": {...} }`
- Error: `{ "code": 400, "message": "error message", "details": null }`

### Error handle rõ ràng để phân loại lỗi
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 409: Conflict
- 500: Internal Server Error

### Thêm một số custom error code cho trường hợp đặc thù
- 1001: User not found
- 1002: User already exists
- 1003: Invalid credentials
- 1004: Token expired
- 1005: Token invalid
- 1006: Token not found
- 1007: Token expired
- 1008: Token invalid
- 1009: Token not found

## 4. Instructions for AI
- Use `echo.Context` for handlers.
- Use `db *gorm.DB` for repository layer.
- Ensure proper Validation using `go-playground/validator`.
- Implement Middleware for JWT where marked [Auth].