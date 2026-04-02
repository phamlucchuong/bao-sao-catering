# Industrial Catering Management Backend

A comprehensive backend system for industrial catering management built with Go, Echo, GORM, and Atlas.

## Features

- **JWT Authentication**: Secure authentication with JSON Web Tokens
- **Role-Based Access Control (RBAC)**: Fine-grained permission system
- **Kitchen-Scoped Data Access**: Users can only access assigned kitchens
- **RESTful API**: Clean API design with standard response format
- **Database Migrations**: Atlas-based schema management
- **Comprehensive Testing**: Unit tests with Mockery and Testify

## Tech Stack

- **Language**: Go 1.23
- **Web Framework**: Echo v4
- **ORM**: GORM
- **Database**: PostgreSQL 18
- **Migration Tool**: Atlas
- **Authentication**: JWT
- **Testing**: Testify + Mockery
- **Configuration**: Viper

## Project Structure

```
backend/
├── cmd/
│   └── server/          # Application entry point
├── internal/
│   ├── config/          # Configuration management
│   ├── database/        # Database connection
│   ├── handlers/        # HTTP handlers
│   ├── middleware/      # Custom middlewares
│   ├── models/          # GORM models
│   ├── repository/      # Data access layer
│   ├── routes/          # Route definitions
│   └── service/         # Business logic layer
├── pkg/
│   ├── jwt/             # JWT utilities
│   ├── response/        # API response helpers
│   └── validator/       # Input validation
├── db/
│   ├── schema.sql       # Database schema
│   └── migrations/      # Atlas migrations
├── docker-compose.yml   # Docker orchestration
├── Dockerfile           # Container image
├── Makefile             # Build commands
└── .env.example         # Environment template
```

## Getting Started

### Prerequisites

- Go 1.23+
- Docker & Docker Compose
- Atlas CLI (optional, for local migrations)

### Installation

1. **Clone the repository**
   ```bash
   cd backend
   ```

2. **Copy environment file**
   ```bash
   cp .env.example .env
   ```

3. **Edit `.env` with your configuration**
   ```bash
   # Update database credentials, JWT secret, etc.
   ```

4. **Install dependencies**
   ```bash
   make deps
   ```

### Running with Docker

1. **Start all services**
   ```bash
   make docker-up
   ```

2. **View logs**
   ```bash
   make docker-logs
   ```

3. **Stop services**
   ```bash
   make docker-down
   ```

### Running Locally

1. **Start PostgreSQL**
   ```bash
   docker-compose up -d db
   ```

2. **Run migrations**
   ```bash
   make migrate-up
   ```

3. **Start the server**
   ```bash
   make run
   ```

The server will start on `http://localhost:8080`

## API Endpoints

### Authentication
- `POST /api/v1/auth/login` - User login
- `GET /api/v1/auth/me` - Get current user
- `POST /api/v1/auth/logout` - User logout

### Users (Protected)
- `GET /api/v1/users` - List users
- `POST /api/v1/users` - Create user
- `GET /api/v1/users/:id` - Get user
- `PUT /api/v1/users/:id` - Update user
- `DELETE /api/v1/users/:id` - Delete user
- `POST /api/v1/users/:id/roles` - Assign roles
- `POST /api/v1/users/:id/kitchens` - Assign kitchens

### Roles (Protected)
- `GET /api/v1/roles` - List roles
- `POST /api/v1/roles` - Create role
- `GET /api/v1/roles/:id` - Get role
- `PUT /api/v1/roles/:id` - Update role
- `DELETE /api/v1/roles/:id` - Delete role
- `POST /api/v1/roles/:id/permissions` - Assign permissions

### Permissions (Protected)
- `GET /api/v1/permissions` - List permissions
- `POST /api/v1/permissions` - Create permission
- `GET /api/v1/permissions/:id` - Get permission
- `PUT /api/v1/permissions/:id` - Update permission
- `DELETE /api/v1/permissions/:id` - Delete permission

## Database Migrations

### Create a new migration
```bash
make migrate-create name=add_new_table
```

### Apply migrations
```bash
make migrate-up
```

### Rollback migration
```bash
make migrate-down
```

## Testing

### Run all tests
```bash
make test
```

### Generate test coverage
```bash
make test-coverage
```

### Generate mocks
```bash
make mock-gen
```

## Development

### Available Make Commands

```bash
make help          # Show all available commands
make build         # Build the application
make run           # Run the application
make test          # Run tests
make clean         # Clean build artifacts
make migrate-up    # Run migrations
make migrate-down  # Rollback migrations
make mock-gen      # Generate mocks
make docker-up     # Start Docker containers
make docker-down   # Stop Docker containers
```

## CORS Configuration

The API is configured to accept requests from `http://localhost:5173` by default. To modify CORS settings, update the `.env` file:

```env
CORS_ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000
CORS_ALLOWED_METHODS=GET,POST,PUT,DELETE,OPTIONS
CORS_ALLOWED_HEADERS=Content-Type,Authorization
```

## Security

- Passwords are hashed using bcrypt
- JWT tokens expire after 24 hours (configurable)
- All protected routes require valid JWT token
- RBAC ensures users can only access permitted resources
- Kitchen-scoped access prevents cross-kitchen data access

## License

MIT License
