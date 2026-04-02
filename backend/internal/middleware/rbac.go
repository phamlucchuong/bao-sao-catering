package middleware

import (
	"basao/backend/internal/repository"
	"basao/backend/pkg/response"

	"github.com/labstack/echo/v5"
)

// RBACConfig holds RBAC middleware configuration
type RBACConfig struct {
	PermissionRepo repository.PermissionRepository
}

// RequirePermission returns middleware that checks if user has specific permission
func RequirePermission(permRepo repository.PermissionRepository, resource, action string) echo.MiddlewareFunc {
	return func(next echo.HandlerFunc) echo.HandlerFunc {
		return func(c *echo.Context) error {
			// Get user ID from context (set by JWT middleware)
			userID := GetUserID(c)
			if userID == 0 {
				return response.Unauthorized(c, "user not authenticated")
			}

			// Check permission
			hasPermission, err := permRepo.CheckUserPermission(userID, resource, action)
			if err != nil {
				return response.InternalServerError(c, "failed to check permission")
			}

			if !hasPermission {
				return response.Forbidden(c, "insufficient permissions")
			}

			return next(c)
		}
	}
}

// RequireRole returns middleware that checks if user has specific role
func RequireRole(roles ...string) echo.MiddlewareFunc {
	return func(next echo.HandlerFunc) echo.HandlerFunc {
		return func(c *echo.Context) error {
			userRoles := GetUserRoles(c)
			if len(userRoles) == 0 {
				return response.Forbidden(c, "no roles assigned")
			}

			// Check if user has any of the required roles
			for _, requiredRole := range roles {
				for _, userRole := range userRoles {
					if userRole == requiredRole {
						return next(c)
					}
				}
			}

			return response.Forbidden(c, "insufficient role permissions")
		}
	}
}
