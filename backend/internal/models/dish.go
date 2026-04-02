package models

import (
	"time"

	"gorm.io/gorm"
)

// Ingredient represents the ingredients table
type Ingredient struct {
	ID          uint           `gorm:"primaryKey;autoIncrement" json:"id"`
	Name        string         `gorm:"type:varchar(255);not null" json:"name"`
	Code        string         `gorm:"type:varchar(50);uniqueIndex;not null" json:"code"`
	Unit        string         `gorm:"type:varchar(50);not null" json:"unit"`
	UnitPrice   float64        `gorm:"type:decimal(15,2);not null;default:0" json:"unit_price"`
	Category    string         `gorm:"type:varchar(100)" json:"category"`
	Description string         `gorm:"type:text" json:"description"`
	IsActive    bool           `gorm:"default:true" json:"is_active"`
	CreatedAt   time.Time      `gorm:"autoCreateTime" json:"created_at"`
	UpdatedAt   time.Time      `gorm:"autoUpdateTime" json:"updated_at"`
	DeletedAt   gorm.DeletedAt `gorm:"index" json:"deleted_at,omitempty"`
}

// TableName specifies the table name for Ingredient model
func (Ingredient) TableName() string {
	return "ingredients"
}

// DishCategory represents the dish_categories table
type DishCategory struct {
	ID          uint           `gorm:"primaryKey;autoIncrement" json:"id"`
	Name        string         `gorm:"type:varchar(100);uniqueIndex;not null" json:"name"`
	Description string         `gorm:"type:text" json:"description"`
	CreatedAt   time.Time      `gorm:"autoCreateTime" json:"created_at"`
	UpdatedAt   time.Time      `gorm:"autoUpdateTime" json:"updated_at"`
	DeletedAt   gorm.DeletedAt `gorm:"index" json:"deleted_at,omitempty"`
}

// TableName specifies the table name for DishCategory model
func (DishCategory) TableName() string {
	return "dish_categories"
}

// Dish represents the dishes table
type Dish struct {
	ID          uint           `gorm:"primaryKey;autoIncrement" json:"id"`
	Name        string         `gorm:"type:varchar(255);not null" json:"name"`
	Code        string         `gorm:"type:varchar(50);uniqueIndex;not null" json:"code"`
	CategoryID  *uint          `gorm:"index" json:"category_id"`
	Description string         `gorm:"type:text" json:"description"`
	ImageURL    string         `gorm:"type:text" json:"image_url"`
	Cost        float64        `gorm:"type:decimal(15,2);default:0" json:"cost"`
	IsActive    bool           `gorm:"default:true" json:"is_active"`
	CreatedAt   time.Time      `gorm:"autoCreateTime" json:"created_at"`
	UpdatedAt   time.Time      `gorm:"autoUpdateTime" json:"updated_at"`
	DeletedAt   gorm.DeletedAt `gorm:"index" json:"deleted_at,omitempty"`

	// Relationships
	Category *DishCategory `gorm:"foreignKey:CategoryID" json:"category,omitempty"`
	Recipes  []Recipe      `gorm:"foreignKey:DishID" json:"recipes,omitempty"`
}

// TableName specifies the table name for Dish model
func (Dish) TableName() string {
	return "dishes"
}

// Recipe represents the recipes table (junction with quantities)
type Recipe struct {
	ID           uint      `gorm:"primaryKey;autoIncrement" json:"id"`
	DishID       uint      `gorm:"not null;index" json:"dish_id"`
	IngredientID uint      `gorm:"not null;index" json:"ingredient_id"`
	Quantity     float64   `gorm:"type:decimal(10,3);not null" json:"quantity"`
	Unit         string    `gorm:"type:varchar(50);not null" json:"unit"`
	CreatedAt    time.Time `gorm:"autoCreateTime" json:"created_at"`
	UpdatedAt    time.Time `gorm:"autoUpdateTime" json:"updated_at"`

	// Relationships
	Dish       *Dish       `gorm:"foreignKey:DishID" json:"dish,omitempty"`
	Ingredient *Ingredient `gorm:"foreignKey:IngredientID" json:"ingredient,omitempty"`
}

// TableName specifies the table name for Recipe model
func (Recipe) TableName() string {
	return "recipes"
}
