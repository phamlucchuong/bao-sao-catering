package service

import (
	"errors"

	"basao/backend/config"
	"basao/backend/internal/models"
	"basao/backend/internal/repository"
	"basao/backend/pkg/utils"
)

// AuthService handles authentication operations
type AuthService interface {
	Register(email, username, password, fullName string) (*models.User, error)
	Login(username, password string) (string, string, *models.User, error)
	RefreshToken(refreshToken string) (string, error)
	ValidateToken(token string) (*utils.JWTClaims, error)
}

type authService struct {
	userRepo repository.UserRepository
	roleRepo repository.RoleRepository
	config   *config.Config
}

// NewAuthService creates a new auth service
func NewAuthService(userRepo repository.UserRepository, roleRepo repository.RoleRepository, cfg *config.Config) AuthService {
	return &authService{
		userRepo: userRepo,
		roleRepo: roleRepo,
		config:   cfg,
	}
}

func (s *authService) Register(email, username, password, fullName string) (*models.User, error) {
	// Check if user already exists
	existingUser, _ := s.userRepo.FindByEmail(email)
	if existingUser != nil {
		return nil, errors.New("user with this email already exists")
	}

	existingUser, _ = s.userRepo.FindByUsername(username)
	if existingUser != nil {
		return nil, errors.New("user with this username already exists")
	}

	// Hash password
	hashedPassword, err := utils.HashPassword(password)
	if err != nil {
		return nil, errors.New("failed to hash password")
	}

	// Create user
	user := &models.User{
		Email:        email,
		Username:     username,
		PasswordHash: hashedPassword,
		FullName:     fullName,
		IsActive:     true,
	}

	if err := s.userRepo.Create(user); err != nil {
		return nil, err
	}

	return user, nil
}

func (s *authService) Login(username, password string) (string, string, *models.User, error) {
	// Find user
	user, err := s.userRepo.FindByUsername(username)
	if err != nil {
		return "", "", nil, errors.New("tên đăng nhập và mật khẩu không được để trống")
	}

	// Check if user is active
	if !user.IsActive {
		return "", "", nil, errors.New("tài khoản không hợp lệ")
	}

	// Verify password
	if err := utils.VerifyPassword(user.PasswordHash, password); err != nil {
		return "", "", nil, errors.New("sai mật khẩu")
	}

	// Get user roles
	roles, err := s.userRepo.GetUserRoles(user.ID)
	if err != nil {
		return "", "", nil, err
	}

	roleNames := make([]string, len(roles))
	for i, role := range roles {
		roleNames[i] = role.Name
	}

	// Generate access token
	accessToken, err := utils.GenerateToken(
		user.ID,
		user.Username,
		user.Email,
		roleNames,
		s.config.JWT.Secret,
		s.config.JWT.AccessTokenTTL,
		s.config.JWT.TokenIssuer,
	)
	if err != nil {
		return "", "", nil, errors.New("failed to generate access token")
	}

	// Generate refresh token
	refreshToken, err := utils.GenerateToken(
		user.ID,
		user.Username,
		user.Email,
		roleNames,
		s.config.JWT.Secret,
		s.config.JWT.RefreshTokenTTL,
		s.config.JWT.TokenIssuer,
	)
	if err != nil {
		return "", "", nil, errors.New("failed to generate refresh token")
	}

	return accessToken, refreshToken, user, nil
}

func (s *authService) RefreshToken(refreshToken string) (string, error) {
	// Validate refresh token
	claims, err := utils.ValidateToken(refreshToken, s.config.JWT.Secret)
	if err != nil {
		return "", errors.New("invalid or expired refresh token")
	}

	// Generate new access token
	newAccessToken, err := utils.GenerateToken(
		claims.UserID,
		claims.Username,
		claims.Email,
		claims.Roles,
		s.config.JWT.Secret,
		s.config.JWT.AccessTokenTTL,
		s.config.JWT.TokenIssuer,
	)
	if err != nil {
		return "", errors.New("failed to generate new access token")
	}

	return newAccessToken, nil
}

func (s *authService) ValidateToken(token string) (*utils.JWTClaims, error) {
	return utils.ValidateToken(token, s.config.JWT.Secret)
}

//func (s *authService) Logout(token string) error {
//
//}
