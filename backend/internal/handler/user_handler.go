package handler

import (
	"strconv"

	"basao/backend/internal/middleware"
	"basao/backend/internal/service"
	"basao/backend/pkg/response"

	"github.com/labstack/echo/v5"
)

// UserHandler handles user endpoints
type UserHandler struct {
	userService service.UserService
}

// NewUserHandler creates a new user handler
func NewUserHandler(userService service.UserService) *UserHandler {
	return &UserHandler{userService: userService}
}

// CreateUserRequest represents create user request
type CreateUserRequest struct {
	Email    string `json:"email" validate:"required,email"`
	Username string `json:"username" validate:"required,min=3,max=100"`
	Password string `json:"password" validate:"required,min=6"`
	FullName string `json:"fullname"`
}

// UpdateUserRequest represents update user request
type UpdateUserRequest struct {
	FullName string `json:"full_name"`
	IsActive *bool  `json:"is_active"`
}

// ChangePasswordRequest represents change password request
type ChangePasswordRequest struct {
	OldPassword string `json:"old_password" validate:"required"`
	NewPassword string `json:"new_password" validate:"required,min=6"`
}

// AssignRoleRequest represents assign role request
type AssignRoleRequest struct {
	RoleID uint `json:"role_id" validate:"required"`
}

// AssignKitchenRequest represents assign kitchen request
type AssignKitchenRequest struct {
	KitchenID uint `json:"kitchen_id" validate:"required"`
}

// GetAll retrieves all users with pagination
func (h *UserHandler) GetAll(c *echo.Context) error {
	limit, _ := strconv.Atoi(c.QueryParam("limit"))
	offset, _ := strconv.Atoi(c.QueryParam("offset"))

	if limit == 0 {
		limit = 10
	}

	users, total, err := h.userService.GetAllUsers(limit, offset)
	if err != nil {
		return response.InternalServerError(c, err.Error())
	}

	return response.Success(c, map[string]interface{}{
		"users":  users,
		"total":  total,
		"limit":  limit,
		"offset": offset,
	})
}

// GetByID retrieves a user by ID
func (h *UserHandler) GetByID(c *echo.Context) error {
	id, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil {
		return response.BadRequest(c, "invalid user ID", err.Error())
	}

	user, err := h.userService.GetUserByID(uint(id))
	if err != nil {
		return response.NotFound(c, err.Error())
	}

	return response.Success(c, user)
}

// Create creates a new user
func (h *UserHandler) Create(c *echo.Context) error {
	var req CreateUserRequest
	if err := c.Bind(&req); err != nil {
		return response.BadRequest(c, "invalid request body", err.Error())
	}

	if err := c.Validate(&req); err != nil {
		return response.BadRequest(c, "validation failed", err.Error())
	}

	user, err := h.userService.CreateUser(req.Email, req.Username, req.Password, req.FullName)
	if err != nil {
		if err.Error() == "user with this email already exists" || err.Error() == "user with this username already exists" {
			return response.Conflict(c, err.Error())
		}
		return response.InternalServerError(c, err.Error())
	}

	return response.Created(c, user)
}

// Update updates a user
func (h *UserHandler) Update(c *echo.Context) error {
	id, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil {
		return response.BadRequest(c, "invalid user ID", err.Error())
	}

	var req UpdateUserRequest
	if err := c.Bind(&req); err != nil {
		return response.BadRequest(c, "invalid request body", err.Error())
	}

	isActive := true
	if req.IsActive != nil {
		isActive = *req.IsActive
	}

	user, err := h.userService.UpdateUser(uint(id), req.FullName, isActive)
	if err != nil {
		return response.InternalServerError(c, err.Error())
	}

	return response.Success(c, user)
}

// Delete deletes a user
func (h *UserHandler) Delete(c *echo.Context) error {
	id, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil {
		return response.BadRequest(c, "invalid user ID", err.Error())
	}

	if err := h.userService.DeleteUser(uint(id)); err != nil {
		return response.InternalServerError(c, err.Error())
	}

	return response.Success(c, map[string]string{
		"message": "user deleted successfully",
	})
}

// ChangePassword changes user password
func (h *UserHandler) ChangePassword(c *echo.Context) error {
	userID := middleware.GetUserID(c)

	var req ChangePasswordRequest
	if err := c.Bind(&req); err != nil {
		return response.BadRequest(c, "invalid request body", err.Error())
	}

	if err := c.Validate(&req); err != nil {
		return response.BadRequest(c, "validation failed", err.Error())
	}

	if err := h.userService.ChangePassword(userID, req.OldPassword, req.NewPassword); err != nil {
		return response.BadRequest(c, err.Error(), nil)
	}

	return response.Success(c, map[string]string{
		"message": "password changed successfully",
	})
}

// AssignRole assigns a role to a user
func (h *UserHandler) AssignRole(c *echo.Context) error {
	id, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil {
		return response.BadRequest(c, "invalid user ID", err.Error())
	}

	var req AssignRoleRequest
	if err := c.Bind(&req); err != nil {
		return response.BadRequest(c, "invalid request body", err.Error())
	}

	if err := c.Validate(&req); err != nil {
		return response.BadRequest(c, "validation failed", err.Error())
	}

	if err := h.userService.AssignRole(uint(id), req.RoleID); err != nil {
		return response.InternalServerError(c, err.Error())
	}

	return response.Success(c, map[string]string{
		"message": "role assigned successfully",
	})
}

// RemoveRole removes a role from a user
func (h *UserHandler) RemoveRole(c *echo.Context) error {
	id, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil {
		return response.BadRequest(c, "invalid user ID", err.Error())
	}

	roleID, err := strconv.ParseUint(c.Param("role_id"), 10, 32)
	if err != nil {
		return response.BadRequest(c, "invalid role ID", err.Error())
	}

	if err := h.userService.RemoveRole(uint(id), uint(roleID)); err != nil {
		return response.InternalServerError(c, err.Error())
	}

	return response.Success(c, map[string]string{
		"message": "role removed successfully",
	})
}

// AssignKitchen assigns a kitchen to a user
func (h *UserHandler) AssignKitchen(c *echo.Context) error {
	id, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil {
		return response.BadRequest(c, "invalid user ID", err.Error())
	}

	var req AssignKitchenRequest
	if err := c.Bind(&req); err != nil {
		return response.BadRequest(c, "invalid request body", err.Error())
	}

	if err := c.Validate(&req); err != nil {
		return response.BadRequest(c, "validation failed", err.Error())
	}

	if err := h.userService.AssignKitchen(uint(id), req.KitchenID); err != nil {
		return response.InternalServerError(c, err.Error())
	}

	return response.Success(c, map[string]string{
		"message": "kitchen assigned successfully",
	})
}

// RemoveKitchen removes a kitchen from a user
func (h *UserHandler) RemoveKitchen(c *echo.Context) error {
	id, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil {
		return response.BadRequest(c, "invalid user ID", err.Error())
	}

	kitchenID, err := strconv.ParseUint(c.Param("kitchen_id"), 10, 32)
	if err != nil {
		return response.BadRequest(c, "invalid kitchen ID", err.Error())
	}

	if err := h.userService.RemoveKitchen(uint(id), uint(kitchenID)); err != nil {
		return response.InternalServerError(c, err.Error())
	}

	return response.Success(c, map[string]string{
		"message": "kitchen removed successfully",
	})
}
