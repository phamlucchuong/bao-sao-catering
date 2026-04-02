package handler

import (
	"log/slog"
	"net/http"
	"strconv"

	"basao/backend/internal/service"
	"basao/backend/pkg/response"

	"github.com/labstack/echo/v5"
)

// KitchenHandler handles kitchen endpoints
type KitchenHandler struct {
	kitchenService service.KitchenService
	stationService service.StationService
	shiftService   service.ShiftService
}

// NewKitchenHandler creates a new kitchen handler
func NewKitchenHandler(kitchenService service.KitchenService, stationService service.StationService, shiftService service.ShiftService) *KitchenHandler {
	return &KitchenHandler{
		kitchenService: kitchenService,
		stationService: stationService,
		shiftService:   shiftService,
	}
}

// CreateKitchen handles POST /kitchens
func (h *KitchenHandler) CreateKitchen(c *echo.Context) error {
	var req struct {
		Name        string `json:"name" validate:"required"`
		Code        string `json:"code" validate:"required"`
		Description string `json:"description"`
		Address     string `json:"address"`
	}

	if err := c.Bind(&req); err != nil {
		return response.BadRequest(c, "invalid request body")
	}
	slog.Debug("Createkitchen func called")
	kitchen, err := h.kitchenService.CreateKitchen(req.Name, req.Code, req.Description, req.Address)
	if err != nil {
		return response.InternalError(c, err.Error())
	}

	return response.Created(c, kitchen)
}

// GetKitchen handles GET /kitchens/:id
func (h *KitchenHandler) GetKitchen(c *echo.Context) error {
	id, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil {
		return response.BadRequest(c, "invalid kitchen ID")
	}

	kitchen, err := h.kitchenService.GetKitchenByID(uint(id))
	if err != nil {
		return response.NotFound(c, err.Error())
	}

	return response.Success(c, kitchen)
}

// GetAllKitchens handles GET /kitchens
func (h *KitchenHandler) GetAllKitchens(c *echo.Context) error {
	limit, _ := strconv.Atoi(c.QueryParam("limit"))
	offset, _ := strconv.Atoi(c.QueryParam("offset"))

	if limit == 0 {
		limit = 10
	}

	kitchens, total, err := h.kitchenService.GetAllKitchens(limit, offset)
	if err != nil {
		return response.InternalError(c, err.Error())
	}

	return response.SuccessWithPagination(c, kitchens, total, limit, offset)
}

// UpdateKitchen handles PUT /kitchens/:id
func (h *KitchenHandler) UpdateKitchen(c *echo.Context) error {
	id, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil {
		return response.BadRequest(c, "invalid kitchen ID")
	}

	var req struct {
		Name        string `json:"name" validate:"required"`
		Description string `json:"description"`
		Address     string `json:"address"`
		IsActive    bool   `json:"is_active"`
	}

	if err := c.Bind(&req); err != nil {
		return response.BadRequest(c, "invalid request body")
	}

	kitchen, err := h.kitchenService.UpdateKitchen(uint(id), req.Name, req.Description, req.Address, req.IsActive)
	if err != nil {
		return response.InternalError(c, err.Error())
	}

	return response.Success(c, kitchen)
}

// DeleteKitchen handles DELETE /kitchens/:id
func (h *KitchenHandler) DeleteKitchen(c *echo.Context) error {
	id, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil {
		return response.BadRequest(c, "invalid kitchen ID")
	}

	if err := h.kitchenService.DeleteKitchen(uint(id)); err != nil {
		return response.InternalError(c, err.Error())
	}

	return c.NoContent(http.StatusNoContent)
}

// CreateStation handles POST /kitchens/:id/stations
func (h *KitchenHandler) CreateStation(c *echo.Context) error {
	kitchenID, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil {
		return response.BadRequest(c, "invalid kitchen ID")
	}

	var req struct {
		Name         string `json:"name" validate:"required"`
		Code         string `json:"code" validate:"required"`
		CuisineStyle string `json:"cuisine_style"`
		Description  string `json:"description"`
	}

	if err := c.Bind(&req); err != nil {
		return response.BadRequest(c, "invalid request body")
	}

	station, err := h.stationService.CreateStation(uint(kitchenID), req.Name, req.Code, req.CuisineStyle, req.Description)
	if err != nil {
		return response.InternalError(c, err.Error())
	}

	return response.Created(c, station)
}

// GetStations handles GET /kitchens/:id/stations
func (h *KitchenHandler) GetStations(c *echo.Context) error {
	kitchenID, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil {
		return response.BadRequest(c, "invalid kitchen ID")
	}

	stations, err := h.stationService.GetStationsByKitchenID(uint(kitchenID))
	if err != nil {
		return response.InternalError(c, err.Error())
	}

	return response.Success(c, stations)
}

// CreateShift handles POST /kitchens/:id/shifts
func (h *KitchenHandler) CreateShift(c *echo.Context) error {
	kitchenID, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil {
		return response.BadRequest(c, "invalid kitchen ID")
	}

	var req struct {
		Name      string `json:"name" validate:"required"`
		Code      string `json:"code" validate:"required"`
		StartTime string `json:"start_time" validate:"required"`
		EndTime   string `json:"end_time" validate:"required"`
	}

	if err := c.Bind(&req); err != nil {
		return response.BadRequest(c, "invalid request body")
	}

	shift, err := h.shiftService.CreateShift(uint(kitchenID), req.Name, req.Code, req.StartTime, req.EndTime)
	if err != nil {
		return response.InternalError(c, err.Error())
	}

	return response.Created(c, shift)
}

// GetShifts handles GET /kitchens/:id/shifts
func (h *KitchenHandler) GetShifts(c *echo.Context) error {
	kitchenID, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil {
		return response.BadRequest(c, "invalid kitchen ID")
	}

	shifts, err := h.shiftService.GetShiftsByKitchenID(uint(kitchenID))
	if err != nil {
		return response.InternalError(c, err.Error())
	}

	return response.Success(c, shifts)
}
