package repository

import (
	"errors"
	"time"

	"basao/backend/internal/models"

	"gorm.io/gorm"
)

// MealStructureRepository handles meal structure data operations
type MealStructureRepository interface {
	Create(mealStructure *models.MealStructure) error
	FindByID(id uint) (*models.MealStructure, error)
	FindAll() ([]models.MealStructure, error)
	Update(mealStructure *models.MealStructure) error
	Delete(id uint) error
}

type mealStructureRepository struct {
	db *gorm.DB
}

// NewMealStructureRepository creates a new meal structure repository
func NewMealStructureRepository(db *gorm.DB) MealStructureRepository {
	return &mealStructureRepository{db: db}
}

func (r *mealStructureRepository) Create(mealStructure *models.MealStructure) error {
	return r.db.Create(mealStructure).Error
}

func (r *mealStructureRepository) FindByID(id uint) (*models.MealStructure, error) {
	var mealStructure models.MealStructure
	err := r.db.Preload("Items").First(&mealStructure, id).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, errors.New("meal structure not found")
		}
		return nil, err
	}
	return &mealStructure, nil
}

func (r *mealStructureRepository) FindAll() ([]models.MealStructure, error) {
	var mealStructures []models.MealStructure
	err := r.db.Preload("Items").Find(&mealStructures).Error
	return mealStructures, err
}

func (r *mealStructureRepository) Update(mealStructure *models.MealStructure) error {
	return r.db.Save(mealStructure).Error
}

func (r *mealStructureRepository) Delete(id uint) error {
	return r.db.Delete(&models.MealStructure{}, id).Error
}

// MenuPlanRepository handles menu plan data operations
type MenuPlanRepository interface {
	Create(menuPlan *models.MenuPlan) error
	FindByID(id uint) (*models.MenuPlan, error)
	FindAll(limit, offset int) ([]models.MenuPlan, int64, error)
	FindByKitchen(kitchenID uint, limit, offset int) ([]models.MenuPlan, int64, error)
	FindByStatus(status string, limit, offset int) ([]models.MenuPlan, int64, error)
	FindByWeek(weekStartDate time.Time, kitchenID uint) ([]models.MenuPlan, error)
	Update(menuPlan *models.MenuPlan) error
	Delete(id uint) error
	CalculateTotalCost(menuPlanID uint) (float64, error)
}

type menuPlanRepository struct {
	db *gorm.DB
}

// NewMenuPlanRepository creates a new menu plan repository
func NewMenuPlanRepository(db *gorm.DB) MenuPlanRepository {
	return &menuPlanRepository{db: db}
}

func (r *menuPlanRepository) Create(menuPlan *models.MenuPlan) error {
	return r.db.Create(menuPlan).Error
}

func (r *menuPlanRepository) FindByID(id uint) (*models.MenuPlan, error) {
	var menuPlan models.MenuPlan
	err := r.db.Preload("Kitchen").
		Preload("Station").
		Preload("Shift").
		Preload("MealStructure").
		Preload("Creator").
		Preload("Approver").
		Preload("Items.Dish").
		First(&menuPlan, id).Error

	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, errors.New("menu plan not found")
		}
		return nil, err
	}
	return &menuPlan, nil
}

func (r *menuPlanRepository) FindAll(limit, offset int) ([]models.MenuPlan, int64, error) {
	var menuPlans []models.MenuPlan
	var total int64

	if err := r.db.Model(&models.MenuPlan{}).Count(&total).Error; err != nil {
		return nil, 0, err
	}

	err := r.db.Limit(limit).Offset(offset).
		Preload("Kitchen").
		Preload("Station").
		Preload("Shift").
		Find(&menuPlans).Error

	return menuPlans, total, err
}

func (r *menuPlanRepository) FindByKitchen(kitchenID uint, limit, offset int) ([]models.MenuPlan, int64, error) {
	var menuPlans []models.MenuPlan
	var total int64

	query := r.db.Model(&models.MenuPlan{}).Where("kitchen_id = ?", kitchenID)

	if err := query.Count(&total).Error; err != nil {
		return nil, 0, err
	}

	err := query.Limit(limit).Offset(offset).
		Preload("Kitchen").
		Preload("Station").
		Preload("Shift").
		Find(&menuPlans).Error

	return menuPlans, total, err
}

func (r *menuPlanRepository) FindByStatus(status string, limit, offset int) ([]models.MenuPlan, int64, error) {
	var menuPlans []models.MenuPlan
	var total int64

	query := r.db.Model(&models.MenuPlan{}).Where("status = ?", status)

	if err := query.Count(&total).Error; err != nil {
		return nil, 0, err
	}

	err := query.Limit(limit).Offset(offset).
		Preload("Kitchen").
		Preload("Station").
		Preload("Shift").
		Find(&menuPlans).Error

	return menuPlans, total, err
}

func (r *menuPlanRepository) FindByWeek(weekStartDate time.Time, kitchenID uint) ([]models.MenuPlan, error) {
	var menuPlans []models.MenuPlan
	err := r.db.Where("week_start_date = ? AND kitchen_id = ?", weekStartDate, kitchenID).
		Preload("Items.Dish").
		Find(&menuPlans).Error
	return menuPlans, err
}

func (r *menuPlanRepository) Update(menuPlan *models.MenuPlan) error {
	return r.db.Save(menuPlan).Error
}

func (r *menuPlanRepository) Delete(id uint) error {
	return r.db.Delete(&models.MenuPlan{}, id).Error
}

func (r *menuPlanRepository) CalculateTotalCost(menuPlanID uint) (float64, error) {
	var totalCost float64
	err := r.db.Table("menu_items").
		Select("COALESCE(SUM(dishes.cost), 0) as total_cost").
		Joins("JOIN dishes ON dishes.id = menu_items.dish_id").
		Where("menu_items.menu_plan_id = ?", menuPlanID).
		Scan(&totalCost).Error

	return totalCost, err
}

// MenuItemRepository handles menu item data operations
type MenuItemRepository interface {
	Create(menuItem *models.MenuItem) error
	FindByMenuPlanID(menuPlanID uint) ([]models.MenuItem, error)
	Update(menuItem *models.MenuItem) error
	Delete(id uint) error
	DeleteByMenuPlanID(menuPlanID uint) error
}

type menuItemRepository struct {
	db *gorm.DB
}

// NewMenuItemRepository creates a new menu item repository
func NewMenuItemRepository(db *gorm.DB) MenuItemRepository {
	return &menuItemRepository{db: db}
}

func (r *menuItemRepository) Create(menuItem *models.MenuItem) error {
	return r.db.Create(menuItem).Error
}

func (r *menuItemRepository) FindByMenuPlanID(menuPlanID uint) ([]models.MenuItem, error) {
	var menuItems []models.MenuItem
	err := r.db.Where("menu_plan_id = ?", menuPlanID).
		Preload("Dish").
		Find(&menuItems).Error
	return menuItems, err
}

func (r *menuItemRepository) Update(menuItem *models.MenuItem) error {
	return r.db.Save(menuItem).Error
}

func (r *menuItemRepository) Delete(id uint) error {
	return r.db.Delete(&models.MenuItem{}, id).Error
}

func (r *menuItemRepository) DeleteByMenuPlanID(menuPlanID uint) error {
	return r.db.Where("menu_plan_id = ?", menuPlanID).Delete(&models.MenuItem{}).Error
}
