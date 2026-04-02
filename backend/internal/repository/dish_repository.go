package repository

import (
	"errors"

	"basao/backend/internal/models"

	"gorm.io/gorm"
)

// IngredientRepository handles ingredient data operations
type IngredientRepository interface {
	Create(ingredient *models.Ingredient) error
	FindByID(id uint) (*models.Ingredient, error)
	FindByCode(code string) (*models.Ingredient, error)
	FindAll(limit, offset int) ([]models.Ingredient, int64, error)
	Update(ingredient *models.Ingredient) error
	Delete(id uint) error
}

type ingredientRepository struct {
	db *gorm.DB
}

// NewIngredientRepository creates a new ingredient repository
func NewIngredientRepository(db *gorm.DB) IngredientRepository {
	return &ingredientRepository{db: db}
}

func (r *ingredientRepository) Create(ingredient *models.Ingredient) error {
	return r.db.Create(ingredient).Error
}

func (r *ingredientRepository) FindByID(id uint) (*models.Ingredient, error) {
	var ingredient models.Ingredient
	err := r.db.First(&ingredient, id).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, errors.New("ingredient not found")
		}
		return nil, err
	}
	return &ingredient, nil
}

func (r *ingredientRepository) FindByCode(code string) (*models.Ingredient, error) {
	var ingredient models.Ingredient
	err := r.db.Where("code = ?", code).First(&ingredient).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, errors.New("ingredient not found")
		}
		return nil, err
	}
	return &ingredient, nil
}

func (r *ingredientRepository) FindAll(limit, offset int) ([]models.Ingredient, int64, error) {
	var ingredients []models.Ingredient
	var total int64

	if err := r.db.Model(&models.Ingredient{}).Count(&total).Error; err != nil {
		return nil, 0, err
	}

	err := r.db.Limit(limit).Offset(offset).Find(&ingredients).Error
	return ingredients, total, err
}

func (r *ingredientRepository) Update(ingredient *models.Ingredient) error {
	return r.db.Save(ingredient).Error
}

func (r *ingredientRepository) Delete(id uint) error {
	return r.db.Delete(&models.Ingredient{}, id).Error
}

// DishCategoryRepository handles dish category data operations
type DishCategoryRepository interface {
	Create(category *models.DishCategory) error
	FindByID(id uint) (*models.DishCategory, error)
	FindAll() ([]models.DishCategory, error)
	Update(category *models.DishCategory) error
	Delete(id uint) error
}

type dishCategoryRepository struct {
	db *gorm.DB
}

// NewDishCategoryRepository creates a new dish category repository
func NewDishCategoryRepository(db *gorm.DB) DishCategoryRepository {
	return &dishCategoryRepository{db: db}
}

func (r *dishCategoryRepository) Create(category *models.DishCategory) error {
	return r.db.Create(category).Error
}

func (r *dishCategoryRepository) FindByID(id uint) (*models.DishCategory, error) {
	var category models.DishCategory
	err := r.db.First(&category, id).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, errors.New("category not found")
		}
		return nil, err
	}
	return &category, nil
}

func (r *dishCategoryRepository) FindAll() ([]models.DishCategory, error) {
	var categories []models.DishCategory
	err := r.db.Find(&categories).Error
	return categories, err
}

func (r *dishCategoryRepository) Update(category *models.DishCategory) error {
	return r.db.Save(category).Error
}

func (r *dishCategoryRepository) Delete(id uint) error {
	return r.db.Delete(&models.DishCategory{}, id).Error
}

// DishRepository handles dish data operations
type DishRepository interface {
	Create(dish *models.Dish) error
	FindByID(id uint) (*models.Dish, error)
	FindByCode(code string) (*models.Dish, error)
	FindAll(limit, offset int) ([]models.Dish, int64, error)
	FindByCategory(categoryID uint, limit, offset int) ([]models.Dish, int64, error)
	Update(dish *models.Dish) error
	Delete(id uint) error
	CalculateCost(dishID uint) (float64, error)
}

type dishRepository struct {
	db *gorm.DB
}

// NewDishRepository creates a new dish repository
func NewDishRepository(db *gorm.DB) DishRepository {
	return &dishRepository{db: db}
}

func (r *dishRepository) Create(dish *models.Dish) error {
	return r.db.Create(dish).Error
}

func (r *dishRepository) FindByID(id uint) (*models.Dish, error) {
	var dish models.Dish
	err := r.db.Preload("Category").Preload("Recipes.Ingredient").First(&dish, id).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, errors.New("dish not found")
		}
		return nil, err
	}
	return &dish, nil
}

func (r *dishRepository) FindByCode(code string) (*models.Dish, error) {
	var dish models.Dish
	err := r.db.Where("code = ?", code).Preload("Category").Preload("Recipes.Ingredient").First(&dish).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, errors.New("dish not found")
		}
		return nil, err
	}
	return &dish, nil
}

func (r *dishRepository) FindAll(limit, offset int) ([]models.Dish, int64, error) {
	var dishes []models.Dish
	var total int64

	if err := r.db.Model(&models.Dish{}).Count(&total).Error; err != nil {
		return nil, 0, err
	}

	err := r.db.Limit(limit).Offset(offset).Preload("Category").Find(&dishes).Error
	return dishes, total, err
}

func (r *dishRepository) FindByCategory(categoryID uint, limit, offset int) ([]models.Dish, int64, error) {
	var dishes []models.Dish
	var total int64

	query := r.db.Model(&models.Dish{}).Where("category_id = ?", categoryID)

	if err := query.Count(&total).Error; err != nil {
		return nil, 0, err
	}

	err := query.Limit(limit).Offset(offset).Preload("Category").Find(&dishes).Error
	return dishes, total, err
}

func (r *dishRepository) Update(dish *models.Dish) error {
	return r.db.Save(dish).Error
}

func (r *dishRepository) Delete(id uint) error {
	return r.db.Delete(&models.Dish{}, id).Error
}

func (r *dishRepository) CalculateCost(dishID uint) (float64, error) {
	var totalCost float64
	err := r.db.Table("recipes").
		Select("SUM(recipes.quantity * ingredients.unit_price) as total_cost").
		Joins("JOIN ingredients ON ingredients.id = recipes.ingredient_id").
		Where("recipes.dish_id = ?", dishID).
		Scan(&totalCost).Error

	return totalCost, err
}

// RecipeRepository handles recipe data operations
type RecipeRepository interface {
	Create(recipe *models.Recipe) error
	FindByDishID(dishID uint) ([]models.Recipe, error)
	Update(recipe *models.Recipe) error
	Delete(id uint) error
	DeleteByDishID(dishID uint) error
}

type recipeRepository struct {
	db *gorm.DB
}

// NewRecipeRepository creates a new recipe repository
func NewRecipeRepository(db *gorm.DB) RecipeRepository {
	return &recipeRepository{db: db}
}

func (r *recipeRepository) Create(recipe *models.Recipe) error {
	return r.db.Create(recipe).Error
}

func (r *recipeRepository) FindByDishID(dishID uint) ([]models.Recipe, error) {
	var recipes []models.Recipe
	err := r.db.Where("dish_id = ?", dishID).Preload("Ingredient").Find(&recipes).Error
	return recipes, err
}

func (r *recipeRepository) Update(recipe *models.Recipe) error {
	return r.db.Save(recipe).Error
}

func (r *recipeRepository) Delete(id uint) error {
	return r.db.Delete(&models.Recipe{}, id).Error
}

func (r *recipeRepository) DeleteByDishID(dishID uint) error {
	return r.db.Where("dish_id = ?", dishID).Delete(&models.Recipe{}).Error
}
