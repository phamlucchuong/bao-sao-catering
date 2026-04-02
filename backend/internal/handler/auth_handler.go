package handler

import (
	"net/http"

	"basao/backend/internal/service"
	"basao/backend/pkg/response"

	"github.com/labstack/echo/v5"
)

// AuthHandler handles authentication endpoints
type AuthHandler struct {
	authService service.AuthService
}

// NewAuthHandler creates a new auth handler
func NewAuthHandler(authService service.AuthService) *AuthHandler {
	return &AuthHandler{authService: authService}
}

// RegisterRequest represents registration request
type RegisterRequest struct {
	Email    string `json:"email" validate:"required,email"`
	Username string `json:"username" validate:"required,min=3,max=100"`
	Password string `json:"password" validate:"required,min=6"`
	FullName string `json:"full_name"`
}

// LoginRequest represents login request
type LoginRequest struct {
	Username string `json:"username" validate:"required"`
	Password string `json:"password" validate:"required"`
}

// RefreshRequest represents refresh token request
type RefreshRequest struct {
	RefreshToken string `json:"refresh_token" validate:"required"`
}

// AuthResponse represents authentication response
type AuthResponse struct {
	AccessToken  string      `json:"access_token"`
	RefreshToken string      `json:"refresh_token,omitempty"`
	User         interface{} `json:"user"`
}

// Register handles user registration
func (h *AuthHandler) Register(c *echo.Context) error {
	var req RegisterRequest
	if err := c.Bind(&req); err != nil {
		return response.BadRequest(c, "invalid request body", err.Error())
	}

	if err := c.Validate(&req); err != nil {
		return response.BadRequest(c, "validation failed", err.Error())
	}

	user, err := h.authService.Register(req.Email, req.Username, req.Password, req.FullName)
	if err != nil {
		if err.Error() == "user with this email already exists" || err.Error() == "user with this username already exists" {
			return response.CustomError(c, http.StatusConflict, response.ErrUserAlreadyExists, err.Error())
		}
		return response.InternalServerError(c, err.Error())
	}

	return response.Created(c, user)
}

// Login handles user login
func (h *AuthHandler) Login(c *echo.Context) error {
	var req LoginRequest
	if err := c.Bind(&req); err != nil {
		return response.BadRequest(c, "invalid request body", err.Error())
	}

	if err := c.Validate(&req); err != nil {
		return response.BadRequest(c, "validation failed", err.Error())
	}

	accessToken, refreshToken, user, err := h.authService.Login(req.Username, req.Password)
	if err != nil {
		if err.Error() == "invalid credentials" {
			return response.CustomError(c, http.StatusUnauthorized, response.ErrInvalidCredentials, "invalid username or password")
		}
		return response.InternalServerError(c, err.Error())
	}

	return response.Success(c, AuthResponse{
		AccessToken:  accessToken,
		RefreshToken: refreshToken,
		User:         user,
	})
}

// Refresh handles token refresh
func (h *AuthHandler) Refresh(c *echo.Context) error {
	var req RefreshRequest
	if err := c.Bind(&req); err != nil {
		return response.BadRequest(c, "invalid request body", err.Error())
	}

	if err := c.Validate(&req); err != nil {
		return response.BadRequest(c, "validation failed", err.Error())
	}

	newAccessToken, err := h.authService.RefreshToken(req.RefreshToken)
	if err != nil {
		return response.CustomError(c, http.StatusUnauthorized, response.ErrTokenExpired, err.Error())
	}

	return response.Success(c, map[string]string{
		"access_token": newAccessToken,
	})
}

// Logout handles user logout
func (h *AuthHandler) Logout(c *echo.Context) error {
	// In a stateless JWT system, logout is handled client-side by removing the token
	// For a more secure implementation, you could maintain a token blacklist
	return response.Success(c, map[string]string{
		"message": "logged out successfully",
	})
}
