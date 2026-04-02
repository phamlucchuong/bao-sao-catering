package repository

import (
	"errors"

	"basao/backend/internal/models"

	"gorm.io/gorm"
)

// UserRepository handles user data operations
type UserRepository interface {
	Create(user *models.User) error
	FindByID(id uint) (*models.User, error)
	FindByEmail(email string) (*models.User, error)
	FindByUsername(username string) (*models.User, error)
	FindAll(limit, offset int) ([]models.User, int64, error)
	Update(user *models.User) error
	Delete(id uint) error
	AssignRole(userID, roleID uint) error
	RemoveRole(userID, roleID uint) error
	GetUserRoles(userID uint) ([]models.Role, error)
	AssignKitchen(userID, kitchenID uint) error
	RemoveKitchen(userID, kitchenID uint) error
	GetUserKitchens(userID uint) ([]models.Kitchen, error)
}

type userRepository struct {
	db *gorm.DB
}

// NewUserRepository creates a new user repository
func NewUserRepository(db *gorm.DB) UserRepository {
	return &userRepository{db: db}
}

func (r *userRepository) Create(user *models.User) error {
	return r.db.Create(user).Error
}

func (r *userRepository) FindByID(id uint) (*models.User, error) {
	var user models.User
	err := r.db.Preload("Roles").Preload("Kitchens").First(&user, id).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, errors.New("user not found")
		}
		return nil, err
	}
	return &user, nil
}

func (r *userRepository) FindByEmail(email string) (*models.User, error) {
	var user models.User
	err := r.db.Where("email = ?", email).Preload("Roles").Preload("Kitchens").First(&user).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, errors.New("user not found")
		}
		return nil, err
	}
	return &user, nil
}

func (r *userRepository) FindByUsername(username string) (*models.User, error) {
	var user models.User
	err := r.db.Where("username = ?", username).Preload("Roles").Preload("Kitchens").First(&user).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, errors.New("user not found")
		}
		return nil, err
	}
	return &user, nil
}

func (r *userRepository) FindAll(limit, offset int) ([]models.User, int64, error) {
	var users []models.User
	var total int64

	if err := r.db.Model(&models.User{}).Count(&total).Error; err != nil {
		return nil, 0, err
	}

	err := r.db.Limit(limit).Offset(offset).Preload("Roles").Find(&users).Error
	return users, total, err
}

func (r *userRepository) Update(user *models.User) error {
	return r.db.Save(user).Error
}

func (r *userRepository) Delete(id uint) error {
	return r.db.Delete(&models.User{}, id).Error
}

func (r *userRepository) AssignRole(userID, roleID uint) error {
	userRole := models.UserRole{
		UserID: userID,
		RoleID: roleID,
	}
	return r.db.Create(&userRole).Error
}

func (r *userRepository) RemoveRole(userID, roleID uint) error {
	return r.db.Where("user_id = ? AND role_id = ?", userID, roleID).Delete(&models.UserRole{}).Error
}

func (r *userRepository) GetUserRoles(userID uint) ([]models.Role, error) {
	var roles []models.Role
	err := r.db.Joins("JOIN user_roles ON user_roles.role_id = roles.id").
		Where("user_roles.user_id = ?", userID).
		Find(&roles).Error
	return roles, err
}

func (r *userRepository) AssignKitchen(userID, kitchenID uint) error {
	userKitchen := models.UserKitchen{
		UserID:    userID,
		KitchenID: kitchenID,
	}
	return r.db.Create(&userKitchen).Error
}

func (r *userRepository) RemoveKitchen(userID, kitchenID uint) error {
	return r.db.Where("user_id = ? AND kitchen_id = ?", userID, kitchenID).Delete(&models.UserKitchen{}).Error
}

func (r *userRepository) GetUserKitchens(userID uint) ([]models.Kitchen, error) {
	var kitchens []models.Kitchen
	err := r.db.Joins("JOIN user_kitchens ON user_kitchens.kitchen_id = kitchens.id").
		Where("user_kitchens.user_id = ?", userID).
		Find(&kitchens).Error
	return kitchens, err
}
