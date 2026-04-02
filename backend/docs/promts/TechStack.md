# Technology Stack & Conventions

## 1. Backend Stack (Golang)
* **Language:** Go (Golang) - Latest version
* **Web Framework:** Echo v5 (GitHub: labstack/echo/v5)
    * *Note:* Use the new `echo.New()` and struct-based Context if applicable in v5.
* **Database:** PostgreSQL 18 (Latest stable)
* **ORM:** GORM (Go Object Relational Mapping)
    * *Strict Rule:* Use GORM for Querying/Inserting data ONLY.
    * *Forbidden:* DO NOT use `db.AutoMigrate()`.
* **Migration Tool:** golang-migrate (GitHub: golang-migrate/migrate)
    * Format: SQL files (`up.sql`, `down.sql`).
    * Location: `/backend/db/migrations`.
* **Authentication:** JWT (JSON Web Token)
* **Config Management:** Viper or Godotenv

## 2. Backend Structure (Standard Go Layout)
```
/backend
  /cmd/server         (Main entry point)
  /internal
    /models           (GORM structs - Must match SQL migrations)
    /handlers         (Echo v5 handlers)
    /services         (Business logic)
    /repositories     (Repository pattern)
    /routes           (API route definitions)
    /middleware       (Custom middlewares)
  /db
    /migrations       (Contains 000001_init_schema.up.sql, etc.)
  /pkg                (Public libraries/utils)
  /configs            (Env configurations)
```

## 3. Infrastructure & Deployment (Local Docker)
* **Orchestration:** Docker Compose
* **Container Strategy:**
    * **Backend:** Go build -> Binary.
    * **Database:** `postgres:18-alpine`.
* **Services in `docker-compose.yml`:**
    * `db`: PostgreSQL 18.
    * `backend`: Go API (Depends on `db`).
        * *Init Step:* Must run `migrate` command on startup to apply SQL files.
    * `frontend`: React App.

## 4. Development Conventions for AI
* **Database Schema Changes:**
    * NEVER suggest `db.AutoMigrate(&User{})`.
    * ALWAYS suggest creating a new migration file: `migrate create -ext sql -dir db/migrations -seq <name>`.
    * Provide the content for `up.sql` and `down.sql` when adding new tables/columns.
* **Echo v5 Syntax:**
    * Ensure code uses Echo v5 signatures (check for breaking changes in Context/Router compared to v4).
* **Strict Typing:**
    * Go structs must match the SQL definition perfectly.
* **API Communication:**
    * Prefix: `/api/v1`.
* **Error Handling:**
    * Return JSON: `{ "message": "error", "code": 400, "data": null }`.

## 5. Coding Conventions & Best Practices

### 5.1. Reference Standards (AI MUST FOLLOW)
Instead of listing every rule, AI must adhere to these industry standards unless specified otherwise below:
* **Backend (Go):** Follow the **Uber Go Style Guide** (https://github.com/uber-go/guide/blob/master/style.md).
    * Key focus: Performance, Zero-value initialization, and Error handling.
* **Frontend (React/TS):** Follow the **Airbnb React/JSX Style Guide** (adapted for TypeScript).
    * Key focus: Component structure, Naming, and Props ordering.

### 5.2. Project-Specific Rules

#### Backend (Go + Echo + GORM)
* **Architecture:** Follow **Standard Go Project Layout** conventions.
* **Database & GORM:**
    * **Explicit Tags:** All struct fields must have `json:"..."` and `gorm:"..."` tags.
    * **No AutoMigrate:** Always generate SQL migration files.
* **API Response:**
    * Always wrap response in a standard struct:
      ```go
      type ApiResponse struct {
          Code    int         `json:"code"`
          Message string      `json:"message"`
          Data    interface{} `json:"data,omitempty"`
      }
      ```
