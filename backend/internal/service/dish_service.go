package service

import (
	"errors"

	"basao/backend/internal/models"
	"basao/backend/internal/repository"
)

// DishService handles dish business logic
type DishService interface {
	CreateDish(name, code string, categoryID *uint, description, imageURL string) (*models.Dish, error)
	GetDishByID(id uint) (*models.Dish, error)
	GetAllDishes(limit, offset int) ([]models.Dish, int64, error)
	GetDishesByCategory(categoryID uint, limit, offset int) ([]models.Dish, int64, error)
	UpdateDish(id uint, name, description, imageURL string, categoryID *uint) (*models.Dish, error)
	DeleteDish(id uint) error
	UpdateDishCost(dishID uint) error
	AddRecipe(dishID, ingredientID uint, quantity float64, unit string) error
	RemoveRecipe(dishID, ingredientID uint) error
	GetDishRecipes(dishID uint) ([]models.Recipe, error)
}

type dishService struct {
	dishRepo       repository.DishRepository
	recipeRepo     repository.RecipeRepository
	ingredientRepo repository.IngredientRepository
}

// NewDishService creates a new dish service
func NewDishService(dishRepo repository.DishRepository, recipeRepo repository.RecipeRepository, ingredientRepo repository.IngredientRepository) DishService {
	return &dishService{
		dishRepo:       dishRepo,
		recipeRepo:     recipeRepo,
		ingredientRepo: ingredientRepo,
	}
}

func (s *dishService) CreateDish(name, code string, categoryID *uint, description, imageURL string) (*models.Dish, error) {
	// Check if dish code already exists
	existing, _ := s.dishRepo.FindByCode(code)
	if existing != nil {
		return nil, errors.New("dish with this code already exists")
	}

	dish := &models.Dish{
		Name:        name,
		Code:        code,
		CategoryID:  categoryID,
		Description: description,
		ImageURL:    imageURL,
		Cost:        0,
		IsActive:    true,
	}

	if err := s.dishRepo.Create(dish); err != nil {
		return nil, err
	}

	return dish, nil
}

func (s *dishService) GetDishByID(id uint) (*models.Dish, error) {
	return s.dishRepo.FindByID(id)
}

func (s *dishService) GetAllDishes(limit, offset int) ([]models.Dish, int64, error) {
	return s.dishRepo.FindAll(limit, offset)
}

func (s *dishService) GetDishesByCategory(categoryID uint, limit, offset int) ([]models.Dish, int64, error) {
	return s.dishRepo.FindByCategory(categoryID, limit, offset)
}

func (s *dishService) UpdateDish(id uint, name, description, imageURL string, categoryID *uint) (*models.Dish, error) {
	dish, err := s.dishRepo.FindByID(id)
	if err != nil {
		return nil, err
	}

	dish.Name = name
	dish.Description = description
	dish.ImageURL = imageURL
	dish.CategoryID = categoryID

	if err := s.dishRepo.Update(dish); err != nil {
		return nil, err
	}

	// Recalculate cost after update
	s.UpdateDishCost(id)

	return dish, nil
}

func (s *dishService) DeleteDish(id uint) error {
	// Delete all recipes first
	if err := s.recipeRepo.DeleteByDishID(id); err != nil {
		return err
	}
	return s.dishRepo.Delete(id)
}

func (s *dishService) UpdateDishCost(dishID uint) error {
	cost, err := s.dishRepo.CalculateCost(dishID)
	if err != nil {
		return err
	}

	dish, err := s.dishRepo.FindByID(dishID)
	if err != nil {
		return err
	}

	dish.Cost = cost
	return s.dishRepo.Update(dish)
}

func (s *dishService) AddRecipe(dishID, ingredientID uint, quantity float64, unit string) error {
	// Verify dish exists
	_, err := s.dishRepo.FindByID(dishID)
	if err != nil {
		return err
	}

	// Verify ingredient exists
	_, err = s.ingredientRepo.FindByID(ingredientID)
	if err != nil {
		return err
	}

	recipe := &models.Recipe{
		DishID:       dishID,
		IngredientID: ingredientID,
		Quantity:     quantity,
		Unit:         unit,
	}

	if err := s.recipeRepo.Create(recipe); err != nil {
		return err
	}

	// Update dish cost after adding recipe
	return s.UpdateDishCost(dishID)
}

func (s *dishService) RemoveRecipe(dishID, ingredientID uint) error {
	recipes, err := s.recipeRepo.FindByDishID(dishID)
	if err != nil {
		return err
	}

	for _, recipe := range recipes {
		if recipe.IngredientID == ingredientID {
			if err := s.recipeRepo.Delete(recipe.ID); err != nil {
				return err
			}
			// Update dish cost after removing recipe
			return s.UpdateDishCost(dishID)
		}
	}

	return errors.New("recipe not found")
}

func (s *dishService) GetDishRecipes(dishID uint) ([]models.Recipe, error) {
	return s.recipeRepo.FindByDishID(dishID)
}

// IngredientService handles ingredient business logic
type IngredientService interface {
	CreateIngredient(name, code, unit, category, description string, unitPrice float64) (*models.Ingredient, error)
	GetIngredientByID(id uint) (*models.Ingredient, error)
	GetAllIngredients(limit, offset int) ([]models.Ingredient, int64, error)
	UpdateIngredient(id uint, name, unit, category, description string, unitPrice float64) (*models.Ingredient, error)
	DeleteIngredient(id uint) error
}

type ingredientService struct {
	ingredientRepo repository.IngredientRepository
}

// NewIngredientService creates a new ingredient service
func NewIngredientService(ingredientRepo repository.IngredientRepository) IngredientService {
	return &ingredientService{ingredientRepo: ingredientRepo}
}

func (s *ingredientService) CreateIngredient(name, code, unit, category, description string, unitPrice float64) (*models.Ingredient, error) {
	// Check if ingredient code already exists
	existing, _ := s.ingredientRepo.FindByCode(code)
	if existing != nil {
		return nil, errors.New("ingredient with this code already exists")
	}

	ingredient := &models.Ingredient{
		Name:        name,
		Code:        code,
		Unit:        unit,
		UnitPrice:   unitPrice,
		Category:    category,
		Description: description,
		IsActive:    true,
	}

	if err := s.ingredientRepo.Create(ingredient); err != nil {
		return nil, err
	}

	return ingredient, nil
}

func (s *ingredientService) GetIngredientByID(id uint) (*models.Ingredient, error) {
	return s.ingredientRepo.FindByID(id)
}

func (s *ingredientService) GetAllIngredients(limit, offset int) ([]models.Ingredient, int64, error) {
	return s.ingredientRepo.FindAll(limit, offset)
}

func (s *ingredientService) UpdateIngredient(id uint, name, unit, category, description string, unitPrice float64) (*models.Ingredient, error) {
	ingredient, err := s.ingredientRepo.FindByID(id)
	if err != nil {
		return nil, err
	}

	ingredient.Name = name
	ingredient.Unit = unit
	ingredient.UnitPrice = unitPrice
	ingredient.Category = category
	ingredient.Description = description

	if err := s.ingredientRepo.Update(ingredient); err != nil {
		return nil, err
	}

	return ingredient, nil
}

func (s *ingredientService) DeleteIngredient(id uint) error {
	return s.ingredientRepo.Delete(id)
}
