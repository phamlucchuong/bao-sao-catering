package service

import (
	"errors"
	"time"

	"basao/backend/internal/models"
	"basao/backend/internal/repository"
)

// MenuService handles menu planning business logic
type MenuService interface {
	CreateMenuPlan(kitchenID, stationID, shiftID, mealStructureID, createdBy uint, weekStartDate, weekEndDate time.Time) (*models.MenuPlan, error)
	GetMenuPlanByID(id uint) (*models.MenuPlan, error)
	GetAllMenuPlans(limit, offset int) ([]models.MenuPlan, int64, error)
	GetMenuPlansByKitchen(kitchenID uint, limit, offset int) ([]models.MenuPlan, int64, error)
	GetMenuPlansByStatus(status string, limit, offset int) ([]models.MenuPlan, int64, error)
	UpdateMenuPlan(id uint, status string) (*models.MenuPlan, error)
	DeleteMenuPlan(id uint) error
	AddMenuItem(menuPlanID, dishID uint, menuDate time.Time, mealOrder int) error
	RemoveMenuItem(menuItemID uint) error
	CalculateMenuCost(menuPlanID uint) (float64, error)
	ApproveMenuPlan(menuPlanID, approverID uint) error
	RejectMenuPlan(menuPlanID uint) error
}

type menuService struct {
	menuPlanRepo repository.MenuPlanRepository
	menuItemRepo repository.MenuItemRepository
	dishRepo     repository.DishRepository
}

// NewMenuService creates a new menu service
func NewMenuService(menuPlanRepo repository.MenuPlanRepository, menuItemRepo repository.MenuItemRepository, dishRepo repository.DishRepository) MenuService {
	return &menuService{
		menuPlanRepo: menuPlanRepo,
		menuItemRepo: menuItemRepo,
		dishRepo:     dishRepo,
	}
}

func (s *menuService) CreateMenuPlan(kitchenID, stationID, shiftID, mealStructureID, createdBy uint, weekStartDate, weekEndDate time.Time) (*models.MenuPlan, error) {
	menuPlan := &models.MenuPlan{
		KitchenID:       kitchenID,
		StationID:       stationID,
		ShiftID:         shiftID,
		MealStructureID: mealStructureID,
		WeekStartDate:   weekStartDate,
		WeekEndDate:     weekEndDate,
		Status:          "draft",
		CreatedBy:       createdBy,
	}

	if err := s.menuPlanRepo.Create(menuPlan); err != nil {
		return nil, err
	}

	return menuPlan, nil
}

func (s *menuService) GetMenuPlanByID(id uint) (*models.MenuPlan, error) {
	return s.menuPlanRepo.FindByID(id)
}

func (s *menuService) GetAllMenuPlans(limit, offset int) ([]models.MenuPlan, int64, error) {
	return s.menuPlanRepo.FindAll(limit, offset)
}

func (s *menuService) GetMenuPlansByKitchen(kitchenID uint, limit, offset int) ([]models.MenuPlan, int64, error) {
	return s.menuPlanRepo.FindByKitchen(kitchenID, limit, offset)
}

func (s *menuService) GetMenuPlansByStatus(status string, limit, offset int) ([]models.MenuPlan, int64, error) {
	return s.menuPlanRepo.FindByStatus(status, limit, offset)
}

func (s *menuService) UpdateMenuPlan(id uint, status string) (*models.MenuPlan, error) {
	menuPlan, err := s.menuPlanRepo.FindByID(id)
	if err != nil {
		return nil, err
	}

	menuPlan.Status = status

	if err := s.menuPlanRepo.Update(menuPlan); err != nil {
		return nil, err
	}

	return menuPlan, nil
}

func (s *menuService) DeleteMenuPlan(id uint) error {
	// Delete all menu items first
	if err := s.menuItemRepo.DeleteByMenuPlanID(id); err != nil {
		return err
	}
	return s.menuPlanRepo.Delete(id)
}

func (s *menuService) AddMenuItem(menuPlanID, dishID uint, menuDate time.Time, mealOrder int) error {
	// Verify menu plan exists
	menuPlan, err := s.menuPlanRepo.FindByID(menuPlanID)
	if err != nil {
		return err
	}

	// Only allow adding items to draft menus
	if menuPlan.Status != "draft" {
		return errors.New("can only add items to draft menu plans")
	}

	// Verify dish exists
	_, err = s.dishRepo.FindByID(dishID)
	if err != nil {
		return err
	}

	menuItem := &models.MenuItem{
		MenuPlanID: menuPlanID,
		DishID:     dishID,
		MenuDate:   menuDate,
		MealOrder:  mealOrder,
	}

	return s.menuItemRepo.Create(menuItem)
}

func (s *menuService) RemoveMenuItem(menuItemID uint) error {
	return s.menuItemRepo.Delete(menuItemID)
}

func (s *menuService) CalculateMenuCost(menuPlanID uint) (float64, error) {
	return s.menuPlanRepo.CalculateTotalCost(menuPlanID)
}

func (s *menuService) ApproveMenuPlan(menuPlanID, approverID uint) error {
	menuPlan, err := s.menuPlanRepo.FindByID(menuPlanID)
	if err != nil {
		return err
	}

	if menuPlan.Status != "pending" {
		return errors.New("only pending menu plans can be approved")
	}

	menuPlan.Status = "approved"
	menuPlan.ApprovedBy = &approverID
	now := time.Now()
	menuPlan.ApprovedAt = &now

	return s.menuPlanRepo.Update(menuPlan)
}

func (s *menuService) RejectMenuPlan(menuPlanID uint) error {
	menuPlan, err := s.menuPlanRepo.FindByID(menuPlanID)
	if err != nil {
		return err
	}

	if menuPlan.Status != "pending" {
		return errors.New("only pending menu plans can be rejected")
	}

	menuPlan.Status = "draft"
	menuPlan.ApprovedBy = nil
	menuPlan.ApprovedAt = nil

	return s.menuPlanRepo.Update(menuPlan)
}
