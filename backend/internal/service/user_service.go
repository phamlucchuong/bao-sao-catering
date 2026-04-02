package service

import (
	"errors"

	"basao/backend/internal/models"
	"basao/backend/internal/repository"
	"basao/backend/pkg/utils"
)

// UserService handles user business logic
type UserService interface {
	CreateUser(email, username, password, fullName string) (*models.User, error)
	GetUserByID(id uint) (*models.User, error)
	GetAllUsers(limit, offset int) ([]models.User, int64, error)
	UpdateUser(id uint, fullName string, isActive bool) (*models.User, error)
	DeleteUser(id uint) error
	ChangePassword(id uint, oldPassword, newPassword string) error
	AssignRole(userID, roleID uint) error
	RemoveRole(userID, roleID uint) error
	AssignKitchen(userID, kitchenID uint) error
	RemoveKitchen(userID, kitchenID uint) error
}

type userService struct {
	userRepo repository.UserRepository
}

// NewUserService creates a new user service
func NewUserService(userRepo repository.UserRepository) UserService {
	return &userService{userRepo: userRepo}
}

func (s *userService) CreateUser(email, username, password, fullName string) (*models.User, error) {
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

func (s *userService) GetUserByID(id uint) (*models.User, error) {
	return s.userRepo.FindByID(id)
}

func (s *userService) GetAllUsers(limit, offset int) ([]models.User, int64, error) {
	return s.userRepo.FindAll(limit, offset)
}

func (s *userService) UpdateUser(id uint, fullName string, isActive bool) (*models.User, error) {
	user, err := s.userRepo.FindByID(id)
	if err != nil {
		return nil, err
	}

	user.FullName = fullName
	user.IsActive = isActive

	if err := s.userRepo.Update(user); err != nil {
		return nil, err
	}

	return user, nil
}

func (s *userService) DeleteUser(id uint) error {
	return s.userRepo.Delete(id)
}

func (s *userService) ChangePassword(id uint, oldPassword, newPassword string) error {
	user, err := s.userRepo.FindByID(id)
	if err != nil {
		return err
	}

	// Verify old password
	if err := utils.VerifyPassword(user.PasswordHash, oldPassword); err != nil {
		return errors.New("invalid old password")
	}

	// Hash new password
	hashedPassword, err := utils.HashPassword(newPassword)
	if err != nil {
		return errors.New("failed to hash new password")
	}

	user.PasswordHash = hashedPassword
	return s.userRepo.Update(user)
}

func (s *userService) AssignRole(userID, roleID uint) error {
	return s.userRepo.AssignRole(userID, roleID)
}

func (s *userService) RemoveRole(userID, roleID uint) error {
	return s.userRepo.RemoveRole(userID, roleID)
}

func (s *userService) AssignKitchen(userID, kitchenID uint) error {
	return s.userRepo.AssignKitchen(userID, kitchenID)
}

func (s *userService) RemoveKitchen(userID, kitchenID uint) error {
	return s.userRepo.RemoveKitchen(userID, kitchenID)
}
