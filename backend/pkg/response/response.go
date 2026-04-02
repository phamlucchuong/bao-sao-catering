package response

import (
	"net/http"

	"github.com/labstack/echo/v5"
)

// Response represents standard API response structure
type Response struct {
	Ok      bool        `json:"ok"`
	Code    int         `json:"code"`
	Message string      `json:"message"`
	Data    interface{} `json:"data,omitempty"`
	Details interface{} `json:"details,omitempty"`
}

// Success sends a success response
func Success(c *echo.Context, data interface{}) error {
	return c.JSON(http.StatusOK, Response{
		Ok:      true,
		Code:    http.StatusOK,
		Message: "success",
		Data:    data,
	})
}

// SuccessWithPagination sends a success response with pagination
func SuccessWithPagination(c *echo.Context, data interface{}, total int64, limit, offset int) error {
	return c.JSON(http.StatusOK, Response{
		Ok:      true,
		Code:    http.StatusOK,
		Message: "success",
		Data: map[string]interface{}{
			"items":  data,
			"total":  total,
			"limit":  limit,
			"offset": offset,
		},
	})
}

// Created sends a created response
func Created(c *echo.Context, data interface{}) error {
	return c.JSON(http.StatusCreated, Response{
		Ok:      true,
		Code:    http.StatusCreated,
		Message: "created successfully",
		Data:    data,
	})
}

// Error sends an error response
func Error(c *echo.Context, code int, message string, details interface{}) error {
	return c.JSON(code, Response{
		Ok:      false,
		Code:    code,
		Message: message,
		Details: details,
	})
}

// BadRequest sends a bad request error
func BadRequest(c *echo.Context, message string, details ...interface{}) error {
	var detail interface{}
	if len(details) > 0 {
		detail = details[0]
	}
	return Error(c, http.StatusBadRequest, message, detail)
}

// Unauthorized sends an unauthorized error
func Unauthorized(c *echo.Context, message string) error {
	return Error(c, http.StatusUnauthorized, message, nil)
}

// Forbidden sends a forbidden error
func Forbidden(c *echo.Context, message string) error {
	return Error(c, http.StatusForbidden, message, nil)
}

// NotFound sends a not found error
func NotFound(c *echo.Context, message string) error {
	return Error(c, http.StatusNotFound, message, nil)
}

// Conflict sends a conflict error
func Conflict(c *echo.Context, message string) error {
	return Error(c, http.StatusConflict, message, nil)
}

// InternalServerError sends an internal server error
func InternalServerError(c *echo.Context, message string) error {
	return Error(c, http.StatusInternalServerError, message, nil)
}

// InternalError is an alias for InternalServerError
func InternalError(c *echo.Context, message string) error {
	return InternalServerError(c, message)
}

// Custom error codes
const (
	ErrUserNotFound       = 1001
	ErrUserAlreadyExists  = 1002
	ErrInvalidCredentials = 1003
	ErrTokenExpired       = 1004
	ErrTokenInvalid       = 1005
	ErrTokenNotFound      = 1006
)

// CustomError sends a custom error with specific error code
func CustomError(c *echo.Context, httpCode, customCode int, message string) error {
	return c.JSON(httpCode, Response{
		Ok:      false,
		Code:    customCode,
		Message: message,
	})
}
