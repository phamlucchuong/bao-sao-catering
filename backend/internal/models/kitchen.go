package models

import (
	"time"

	"gorm.io/gorm"
)

// Kitchen represents the kitchens table
type Kitchen struct {
	ID          uint           `gorm:"primaryKey;autoIncrement" json:"id"`
	Name        string         `gorm:"type:varchar(255);not null" json:"name"`
	Code        string         `gorm:"type:varchar(50);uniqueIndex;not null" json:"code"`
	Description string         `gorm:"type:text" json:"description"`
	Address     string         `gorm:"type:text" json:"address"`
	IsActive    bool           `gorm:"default:true" json:"is_active"`
	CreatedAt   time.Time      `gorm:"autoCreateTime" json:"created_at"`
	UpdatedAt   time.Time      `gorm:"autoUpdateTime" json:"updated_at"`
	DeletedAt   gorm.DeletedAt `gorm:"index" json:"deleted_at,omitempty"`

	// Relationships
	Stations []Station `gorm:"foreignKey:KitchenID" json:"stations,omitempty"`
	Shifts   []Shift   `gorm:"foreignKey:KitchenID" json:"shifts,omitempty"`
}

// TableName specifies the table name for Kitchen model
func (Kitchen) TableName() string {
	return "kitchens"
}

// Station represents the stations table (Cửa phát)
type Station struct {
	ID           uint           `gorm:"primaryKey;autoIncrement" json:"id"`
	KitchenID    uint           `gorm:"not null;index" json:"kitchen_id"`
	Name         string         `gorm:"type:varchar(255);not null" json:"name"`
	Code         string         `gorm:"type:varchar(50);not null" json:"code"`
	CuisineStyle string         `gorm:"type:varchar(100)" json:"cuisine_style"`
	Description  string         `gorm:"type:text" json:"description"`
	IsActive     bool           `gorm:"default:true" json:"is_active"`
	CreatedAt    time.Time      `gorm:"autoCreateTime" json:"created_at"`
	UpdatedAt    time.Time      `gorm:"autoUpdateTime" json:"updated_at"`
	DeletedAt    gorm.DeletedAt `gorm:"index" json:"deleted_at,omitempty"`

	// Relationships
	Kitchen *Kitchen `gorm:"foreignKey:KitchenID" json:"kitchen,omitempty"`
}

// TableName specifies the table name for Station model
func (Station) TableName() string {
	return "stations"
}

// Shift represents the shifts table (Ca ăn)
type Shift struct {
	ID        uint           `gorm:"primaryKey;autoIncrement" json:"id"`
	KitchenID uint           `gorm:"not null;index" json:"kitchen_id"`
	Name      string         `gorm:"type:varchar(100);not null" json:"name"`
	Code      string         `gorm:"type:varchar(50);not null" json:"code"`
	StartTime string         `gorm:"type:time;not null" json:"start_time"`
	EndTime   string         `gorm:"type:time;not null" json:"end_time"`
	IsActive  bool           `gorm:"default:true" json:"is_active"`
	CreatedAt time.Time      `gorm:"autoCreateTime" json:"created_at"`
	UpdatedAt time.Time      `gorm:"autoUpdateTime" json:"updated_at"`
	DeletedAt gorm.DeletedAt `gorm:"index" json:"deleted_at,omitempty"`

	// Relationships
	Kitchen *Kitchen `gorm:"foreignKey:KitchenID" json:"kitchen,omitempty"`
}

// TableName specifies the table name for Shift model
func (Shift) TableName() string {
	return "shifts"
}

// UserKitchen represents the user_kitchens junction table
type UserKitchen struct {
	UserID     uint      `gorm:"primaryKey" json:"user_id"`
	KitchenID  uint      `gorm:"primaryKey" json:"kitchen_id"`
	AssignedAt time.Time `gorm:"autoCreateTime" json:"assigned_at"`
}

// TableName specifies the table name for UserKitchen model
func (UserKitchen) TableName() string {
	return "user_kitchens"
}
