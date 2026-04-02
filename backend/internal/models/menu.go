package models

import (
	"time"

	"gorm.io/gorm"
)

// MealStructure represents the meal_structures table
type MealStructure struct {
	ID             uint           `gorm:"primaryKey;autoIncrement" json:"id"`
	Name           string         `gorm:"type:varchar(255);not null" json:"name"`
	Description    string         `gorm:"type:text" json:"description"`
	Price          float64        `gorm:"type:decimal(15,2);not null" json:"price"`
	CostPercentage float64        `gorm:"type:decimal(5,2);not null" json:"cost_percentage"`
	TargetCost     float64        `gorm:"type:decimal(15,2);->" json:"target_cost"` // Computed column
	IsActive       bool           `gorm:"default:true" json:"is_active"`
	CreatedAt      time.Time      `gorm:"autoCreateTime" json:"created_at"`
	UpdatedAt      time.Time      `gorm:"autoUpdateTime" json:"updated_at"`
	DeletedAt      gorm.DeletedAt `gorm:"index" json:"deleted_at,omitempty"`

	// Relationships
	Items []MealStructureItem `gorm:"foreignKey:MealStructureID" json:"items,omitempty"`
}

// TableName specifies the table name for MealStructure model
func (MealStructure) TableName() string {
	return "meal_structures"
}

// MealStructureItem represents the meal_structure_items table
type MealStructureItem struct {
	ID              uint      `gorm:"primaryKey;autoIncrement" json:"id"`
	MealStructureID uint      `gorm:"not null;index" json:"meal_structure_id"`
	CategoryID      uint      `gorm:"not null;index" json:"category_id"`
	Quantity        int       `gorm:"not null;default:1" json:"quantity"`
	CreatedAt       time.Time `gorm:"autoCreateTime" json:"created_at"`
	UpdatedAt       time.Time `gorm:"autoUpdateTime" json:"updated_at"`

	// Relationships
	MealStructure *MealStructure `gorm:"foreignKey:MealStructureID" json:"meal_structure,omitempty"`
	Category      *DishCategory  `gorm:"foreignKey:CategoryID" json:"category,omitempty"`
}

// TableName specifies the table name for MealStructureItem model
func (MealStructureItem) TableName() string {
	return "meal_structure_items"
}

// MenuPlan represents the menu_plans table
type MenuPlan struct {
	ID              uint           `gorm:"primaryKey;autoIncrement" json:"id"`
	KitchenID       uint           `gorm:"not null;index" json:"kitchen_id"`
	StationID       uint           `gorm:"not null;index" json:"station_id"`
	ShiftID         uint           `gorm:"not null;index" json:"shift_id"`
	WeekStartDate   time.Time      `gorm:"type:date;not null" json:"week_start_date"`
	WeekEndDate     time.Time      `gorm:"type:date;not null" json:"week_end_date"`
	MealStructureID uint           `gorm:"not null" json:"meal_structure_id"`
	Status          string         `gorm:"type:varchar(50);default:'draft'" json:"status"`
	CreatedBy       uint           `gorm:"not null" json:"created_by"`
	ApprovedBy      *uint          `json:"approved_by"`
	ApprovedAt      *time.Time     `json:"approved_at"`
	CreatedAt       time.Time      `gorm:"autoCreateTime" json:"created_at"`
	UpdatedAt       time.Time      `gorm:"autoUpdateTime" json:"updated_at"`
	DeletedAt       gorm.DeletedAt `gorm:"index" json:"deleted_at,omitempty"`

	// Relationships
	Kitchen       *Kitchen       `gorm:"foreignKey:KitchenID" json:"kitchen,omitempty"`
	Station       *Station       `gorm:"foreignKey:StationID" json:"station,omitempty"`
	Shift         *Shift         `gorm:"foreignKey:ShiftID" json:"shift,omitempty"`
	MealStructure *MealStructure `gorm:"foreignKey:MealStructureID" json:"meal_structure,omitempty"`
	Creator       *User          `gorm:"foreignKey:CreatedBy" json:"creator,omitempty"`
	Approver      *User          `gorm:"foreignKey:ApprovedBy" json:"approver,omitempty"`
	Items         []MenuItem     `gorm:"foreignKey:MenuPlanID" json:"items,omitempty"`
}

// TableName specifies the table name for MenuPlan model
func (MenuPlan) TableName() string {
	return "menu_plans"
}

// MenuItem represents the menu_items table
type MenuItem struct {
	ID         uint      `gorm:"primaryKey;autoIncrement" json:"id"`
	MenuPlanID uint      `gorm:"not null;index" json:"menu_plan_id"`
	DishID     uint      `gorm:"not null" json:"dish_id"`
	MenuDate   time.Time `gorm:"type:date;not null" json:"menu_date"`
	MealOrder  int       `gorm:"not null" json:"meal_order"`
	CreatedAt  time.Time `gorm:"autoCreateTime" json:"created_at"`
	UpdatedAt  time.Time `gorm:"autoUpdateTime" json:"updated_at"`

	// Relationships
	MenuPlan *MenuPlan `gorm:"foreignKey:MenuPlanID" json:"menu_plan,omitempty"`
	Dish     *Dish     `gorm:"foreignKey:DishID" json:"dish,omitempty"`
}

// TableName specifies the table name for MenuItem model
func (MenuItem) TableName() string {
	return "menu_items"
}
