# Migration Guide

## Vấn đề: Migration không tạo bảng trong database

### Nguyên nhân
Atlas cần **migration files** (`.sql` files) trong thư mục `db/migrations/` để chạy migrations. Chỉ có file `schema.sql` thì không đủ.

### Giải pháp đã thực hiện

1. **Tạo migration files:**
   - `db/migrations/20260211_initial_schema.up.sql` - Tạo tất cả bảng
   - `db/migrations/20260211_initial_schema.down.sql` - Rollback migration

2. **Cập nhật Atlas config** (`atlas.hcl`):
   - Bỏ `src = "file://db/schema.sql"`
   - Chỉ giữ `migration.dir` để Atlas đọc migration files

3. **Cập nhật Dockerfile**:
   - Sửa CMD để dùng biến môi trường riêng lẻ thay vì `ATLAS_DB_URL`

## Cách chạy migrations

### Option 1: Với Docker Compose (Recommended)

```bash
# Stop và xóa containers cũ
docker-compose down -v

# Build lại image
docker-compose build

# Start lại services
docker-compose up -d

# Xem logs để kiểm tra migration
docker-compose logs backend
```

### Option 2: Chạy migration thủ công (Local)

```bash
# 1. Start PostgreSQL
docker-compose up -d db

# 2. Chạy migration với Atlas
atlas migrate apply \
  --dir file://db/migrations \
  --url "postgres://postgres:postgres@localhost:5432/basao_catering?sslmode=disable"

# 3. Kiểm tra tables đã được tạo
docker-compose exec db psql -U postgres -d basao_catering -c "\dt"
```

## Kiểm tra kết quả

### 1. Xem danh sách tables
```bash
docker-compose exec db psql -U postgres -d basao_catering -c "\dt"
```

Bạn sẽ thấy 15 tables:
- users
- roles
- permissions
- user_roles
- role_permissions
- kitchens
- user_kitchens
- stations
- shifts
- ingredients
- dish_categories
- dishes
- recipes
- meal_structures
- meal_structure_items
- menu_plans
- menu_items

### 2. Xem cấu trúc một table
```bash
docker-compose exec db psql -U postgres -d basao_catering -c "\d users"
```

### 3. Kiểm tra migration history
```bash
docker-compose exec db psql -U postgres -d basao_catering -c "SELECT * FROM atlas_schema_revisions;"
```

## Tạo migration mới (sau này)

Khi cần thêm/sửa database schema:

```bash
# 1. Tạo migration file mới
atlas migrate diff <tên_migration> \
  --dir file://db/migrations \
  --to file://db/schema.sql \
  --dev-url "docker://postgres/18/dev"

# 2. Apply migration
atlas migrate apply \
  --dir file://db/migrations \
  --url "postgres://postgres:postgres@localhost:5432/basao_catering?sslmode=disable"
```

## Rollback migration

```bash
atlas migrate down \
  --dir file://db/migrations \
  --url "postgres://postgres:postgres@localhost:5432/basao_catering?sslmode=disable"
```
