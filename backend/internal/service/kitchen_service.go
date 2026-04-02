package service

import (
	"errors"

	"basao/backend/internal/models"
	"basao/backend/internal/repository"
)

// KitchenService handles kitchen business logic
type KitchenService interface {
	CreateKitchen(name, code, description, address string) (*models.Kitchen, error)
	GetKitchenByID(id uint) (*models.Kitchen, error)
	GetAllKitchens(limit, offset int) ([]models.Kitchen, int64, error)
	GetKitchensByUserID(userID uint) ([]models.Kitchen, error)
	UpdateKitchen(id uint, name, description, address string, isActive bool) (*models.Kitchen, error)
	DeleteKitchen(id uint) error
}

type kitchenService struct {
	kitchenRepo repository.KitchenRepository
}

// NewKitchenService creates a new kitchen service
func NewKitchenService(kitchenRepo repository.KitchenRepository) KitchenService {
	return &kitchenService{kitchenRepo: kitchenRepo}
}

func (s *kitchenService) CreateKitchen(name, code, description, address string) (*models.Kitchen, error) {
	// Check if kitchen code already exists
	existing, _ := s.kitchenRepo.FindByCode(code)
	if existing != nil {
		return nil, errors.New("kitchen with this code already exists")
	}

	kitchen := &models.Kitchen{
		Name:        name,
		Code:        code,
		Description: description,
		Address:     address,
		IsActive:    true,
	}

	if err := s.kitchenRepo.Create(kitchen); err != nil {
		return nil, err
	}

	return kitchen, nil
}

func (s *kitchenService) GetKitchenByID(id uint) (*models.Kitchen, error) {
	return s.kitchenRepo.FindByID(id)
}

func (s *kitchenService) GetAllKitchens(limit, offset int) ([]models.Kitchen, int64, error) {
	return s.kitchenRepo.FindAll(limit, offset)
}

func (s *kitchenService) GetKitchensByUserID(userID uint) ([]models.Kitchen, error) {
	return s.kitchenRepo.FindByUserID(userID)
}

func (s *kitchenService) UpdateKitchen(id uint, name, description, address string, isActive bool) (*models.Kitchen, error) {
	kitchen, err := s.kitchenRepo.FindByID(id)
	if err != nil {
		return nil, err
	}

	kitchen.Name = name
	kitchen.Description = description
	kitchen.Address = address
	kitchen.IsActive = isActive

	if err := s.kitchenRepo.Update(kitchen); err != nil {
		return nil, err
	}

	return kitchen, nil
}

func (s *kitchenService) DeleteKitchen(id uint) error {
	return s.kitchenRepo.Delete(id)
}

// StationService handles station business logic
type StationService interface {
	CreateStation(kitchenID uint, name, code, cuisineStyle, description string) (*models.Station, error)
	GetStationByID(id uint) (*models.Station, error)
	GetStationsByKitchenID(kitchenID uint) ([]models.Station, error)
	UpdateStation(id uint, name, cuisineStyle, description string, isActive bool) (*models.Station, error)
	DeleteStation(id uint) error
}

type stationService struct {
	stationRepo repository.StationRepository
}

// NewStationService creates a new station service
func NewStationService(stationRepo repository.StationRepository) StationService {
	return &stationService{stationRepo: stationRepo}
}

func (s *stationService) CreateStation(kitchenID uint, name, code, cuisineStyle, description string) (*models.Station, error) {
	station := &models.Station{
		KitchenID:    kitchenID,
		Name:         name,
		Code:         code,
		CuisineStyle: cuisineStyle,
		Description:  description,
		IsActive:     true,
	}

	if err := s.stationRepo.Create(station); err != nil {
		return nil, err
	}

	return station, nil
}

func (s *stationService) GetStationByID(id uint) (*models.Station, error) {
	return s.stationRepo.FindByID(id)
}

func (s *stationService) GetStationsByKitchenID(kitchenID uint) ([]models.Station, error) {
	return s.stationRepo.FindByKitchenID(kitchenID)
}

func (s *stationService) UpdateStation(id uint, name, cuisineStyle, description string, isActive bool) (*models.Station, error) {
	station, err := s.stationRepo.FindByID(id)
	if err != nil {
		return nil, err
	}

	station.Name = name
	station.CuisineStyle = cuisineStyle
	station.Description = description
	station.IsActive = isActive

	if err := s.stationRepo.Update(station); err != nil {
		return nil, err
	}

	return station, nil
}

func (s *stationService) DeleteStation(id uint) error {
	return s.stationRepo.Delete(id)
}

// ShiftService handles shift business logic
type ShiftService interface {
	CreateShift(kitchenID uint, name, code, startTime, endTime string) (*models.Shift, error)
	GetShiftByID(id uint) (*models.Shift, error)
	GetShiftsByKitchenID(kitchenID uint) ([]models.Shift, error)
	UpdateShift(id uint, name, startTime, endTime string, isActive bool) (*models.Shift, error)
	DeleteShift(id uint) error
}

type shiftService struct {
	shiftRepo repository.ShiftRepository
}

// NewShiftService creates a new shift service
func NewShiftService(shiftRepo repository.ShiftRepository) ShiftService {
	return &shiftService{shiftRepo: shiftRepo}
}

func (s *shiftService) CreateShift(kitchenID uint, name, code, startTime, endTime string) (*models.Shift, error) {
	shift := &models.Shift{
		KitchenID: kitchenID,
		Name:      name,
		Code:      code,
		StartTime: startTime,
		EndTime:   endTime,
		IsActive:  true,
	}

	if err := s.shiftRepo.Create(shift); err != nil {
		return nil, err
	}

	return shift, nil
}

func (s *shiftService) GetShiftByID(id uint) (*models.Shift, error) {
	return s.shiftRepo.FindByID(id)
}

func (s *shiftService) GetShiftsByKitchenID(kitchenID uint) ([]models.Shift, error) {
	return s.shiftRepo.FindByKitchenID(kitchenID)
}

func (s *shiftService) UpdateShift(id uint, name, startTime, endTime string, isActive bool) (*models.Shift, error) {
	shift, err := s.shiftRepo.FindByID(id)
	if err != nil {
		return nil, err
	}

	shift.Name = name
	shift.StartTime = startTime
	shift.EndTime = endTime
	shift.IsActive = isActive

	if err := s.shiftRepo.Update(shift); err != nil {
		return nil, err
	}

	return shift, nil
}

func (s *shiftService) DeleteShift(id uint) error {
	return s.shiftRepo.Delete(id)
}
