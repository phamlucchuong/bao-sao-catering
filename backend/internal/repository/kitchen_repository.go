package repository

import (
	"errors"

	"basao/backend/internal/models"

	"gorm.io/gorm"
)

// KitchenRepository handles kitchen data operations
type KitchenRepository interface {
	Create(kitchen *models.Kitchen) error
	FindByID(id uint) (*models.Kitchen, error)
	FindByCode(code string) (*models.Kitchen, error)
	FindAll(limit, offset int) ([]models.Kitchen, int64, error)
	FindByUserID(userID uint) ([]models.Kitchen, error)
	Update(kitchen *models.Kitchen) error
	Delete(id uint) error
}

type kitchenRepository struct {
	db *gorm.DB
}

// NewKitchenRepository creates a new kitchen repository
func NewKitchenRepository(db *gorm.DB) KitchenRepository {
	return &kitchenRepository{db: db}
}

func (r *kitchenRepository) Create(kitchen *models.Kitchen) error {
	return r.db.Create(kitchen).Error
}

func (r *kitchenRepository) FindByID(id uint) (*models.Kitchen, error) {
	var kitchen models.Kitchen
	err := r.db.Preload("Stations").Preload("Shifts").First(&kitchen, id).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, errors.New("kitchen not found")
		}
		return nil, err
	}
	return &kitchen, nil
}

func (r *kitchenRepository) FindByCode(code string) (*models.Kitchen, error) {
	var kitchen models.Kitchen
	err := r.db.Where("code = ?", code).First(&kitchen).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, errors.New("kitchen not found")
		}
		return nil, err
	}
	return &kitchen, nil
}

func (r *kitchenRepository) FindAll(limit, offset int) ([]models.Kitchen, int64, error) {
	var kitchens []models.Kitchen
	var total int64

	if err := r.db.Model(&models.Kitchen{}).Count(&total).Error; err != nil {
		return nil, 0, err
	}

	err := r.db.Limit(limit).Offset(offset).Find(&kitchens).Error
	return kitchens, total, err
}

func (r *kitchenRepository) FindByUserID(userID uint) ([]models.Kitchen, error) {
	var kitchens []models.Kitchen
	err := r.db.Joins("JOIN user_kitchens ON user_kitchens.kitchen_id = kitchens.id").
		Where("user_kitchens.user_id = ?", userID).
		Find(&kitchens).Error
	return kitchens, err
}

func (r *kitchenRepository) Update(kitchen *models.Kitchen) error {
	return r.db.Save(kitchen).Error
}

func (r *kitchenRepository) Delete(id uint) error {
	return r.db.Delete(&models.Kitchen{}, id).Error
}

// StationRepository handles station data operations
type StationRepository interface {
	Create(station *models.Station) error
	FindByID(id uint) (*models.Station, error)
	FindByKitchenID(kitchenID uint) ([]models.Station, error)
	Update(station *models.Station) error
	Delete(id uint) error
}

type stationRepository struct {
	db *gorm.DB
}

// NewStationRepository creates a new station repository
func NewStationRepository(db *gorm.DB) StationRepository {
	return &stationRepository{db: db}
}

func (r *stationRepository) Create(station *models.Station) error {
	return r.db.Create(station).Error
}

func (r *stationRepository) FindByID(id uint) (*models.Station, error) {
	var station models.Station
	err := r.db.Preload("Kitchen").First(&station, id).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, errors.New("station not found")
		}
		return nil, err
	}
	return &station, nil
}

func (r *stationRepository) FindByKitchenID(kitchenID uint) ([]models.Station, error) {
	var stations []models.Station
	err := r.db.Where("kitchen_id = ?", kitchenID).Find(&stations).Error
	return stations, err
}

func (r *stationRepository) Update(station *models.Station) error {
	return r.db.Save(station).Error
}

func (r *stationRepository) Delete(id uint) error {
	return r.db.Delete(&models.Station{}, id).Error
}

// ShiftRepository handles shift data operations
type ShiftRepository interface {
	Create(shift *models.Shift) error
	FindByID(id uint) (*models.Shift, error)
	FindByKitchenID(kitchenID uint) ([]models.Shift, error)
	Update(shift *models.Shift) error
	Delete(id uint) error
}

type shiftRepository struct {
	db *gorm.DB
}

// NewShiftRepository creates a new shift repository
func NewShiftRepository(db *gorm.DB) ShiftRepository {
	return &shiftRepository{db: db}
}

func (r *shiftRepository) Create(shift *models.Shift) error {
	return r.db.Create(shift).Error
}

func (r *shiftRepository) FindByID(id uint) (*models.Shift, error) {
	var shift models.Shift
	err := r.db.Preload("Kitchen").First(&shift, id).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, errors.New("shift not found")
		}
		return nil, err
	}
	return &shift, nil
}

func (r *shiftRepository) FindByKitchenID(kitchenID uint) ([]models.Shift, error) {
	var shifts []models.Shift
	err := r.db.Where("kitchen_id = ?", kitchenID).Find(&shifts).Error
	return shifts, err
}

func (r *shiftRepository) Update(shift *models.Shift) error {
	return r.db.Save(shift).Error
}

func (r *shiftRepository) Delete(id uint) error {
	return r.db.Delete(&models.Shift{}, id).Error
}
