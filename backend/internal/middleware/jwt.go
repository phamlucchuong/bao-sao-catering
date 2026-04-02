package middleware

import (
	"strings"

	"basao/backend/pkg/response"
	"basao/backend/pkg/utils"

	"github.com/labstack/echo/v5"
)

// JWTConfig holds JWT middleware configuration
type JWTConfig struct {
	Secret string
}

// JWT returns a JWT authentication middleware
func JWT(secret string) echo.MiddlewareFunc {
	return func(next echo.HandlerFunc) echo.HandlerFunc {
		return func(c *echo.Context) error {
			// Get token from Authorization header
			authHeader := c.Request().Header.Get("Authorization")
			if authHeader == "" {
				return response.Unauthorized(c, "missing authorization header")
			}

			// Extract token from "Bearer <token>"
			parts := strings.Split(authHeader, " ")
			if len(parts) != 2 || parts[0] != "Bearer" {
				return response.Unauthorized(c, "invalid authorization header format")
			}

			token := parts[1]

			// Validate token
			claims, err := utils.ValidateToken(token, secret)
			if err != nil {
				if err == utils.ErrExpiredToken {
					return response.CustomError(c, 401, response.ErrTokenExpired, "token has expired")
				}
				return response.CustomError(c, 401, response.ErrTokenInvalid, "invalid token")
			}

			// Store claims in context
			c.Set("user_id", claims.UserID)
			c.Set("username", claims.Username)
			c.Set("email", claims.Email)
			c.Set("roles", claims.Roles)

			return next(c)
		}
	}
}

// GetUserID retrieves user ID from context
func GetUserID(c *echo.Context) uint {
	userID, ok := c.Get("user_id").(uint)
	if !ok {
		return 0
	}
	return userID
}

// GetUsername retrieves username from context
func GetUsername(c *echo.Context) string {
	username, ok := c.Get("username").(string)
	if !ok {
		return ""
	}
	return username
}

// GetUserRoles retrieves user roles from context
func GetUserRoles(c *echo.Context) []string {
	roles, ok := c.Get("roles").([]string)
	if !ok {
		return []string{}
	}
	return roles
}
