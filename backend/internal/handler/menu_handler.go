package handler

import (
	"net/http"
	"strconv"
	"time"

	"basao/backend/internal/middleware"
	"basao/backend/internal/service"
	"basao/backend/pkg/response"

	"github.com/labstack/echo/v5"
)

// MenuHandler handles menu planning endpoints
type MenuHandler struct {
	menuService service.MenuService
}

// NewMenuHandler creates a new menu handler
func NewMenuHandler(menuService service.MenuService) *MenuHandler {
	return &MenuHandler{menuService: menuService}
}

// CreateMenuPlan handles POST /menu-plans
func (h *MenuHandler) CreateMenuPlan(c *echo.Context) error {
	var req struct {
		KitchenID       uint   `json:"kitchen_id" validate:"required"`
		StationID       uint   `json:"station_id" validate:"required"`
		ShiftID         uint   `json:"shift_id" validate:"required"`
		MealStructureID uint   `json:"meal_structure_id" validate:"required"`
		WeekStartDate   string `json:"week_start_date" validate:"required"`
		WeekEndDate     string `json:"week_end_date" validate:"required"`
	}

	if err := c.Bind(&req); err != nil {
		return response.BadRequest(c, "invalid request body")
	}

	// Parse dates
	weekStart, err := time.Parse("2006-01-02", req.WeekStartDate)
	if err != nil {
		return response.BadRequest(c, "invalid week_start_date format")
	}

	weekEnd, err := time.Parse("2006-01-02", req.WeekEndDate)
	if err != nil {
		return response.BadRequest(c, "invalid week_end_date format")
	}

	// Get user ID from context
	userID := middleware.GetUserID(c)

	menuPlan, err := h.menuService.CreateMenuPlan(
		req.KitchenID,
		req.StationID,
		req.ShiftID,
		req.MealStructureID,
		userID,
		weekStart,
		weekEnd,
	)
	if err != nil {
		return response.InternalError(c, err.Error())
	}

	return response.Created(c, menuPlan)
}

// GetMenuPlan handles GET /menu-plans/:id
func (h *MenuHandler) GetMenuPlan(c *echo.Context) error {
	id, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil {
		return response.BadRequest(c, "invalid menu plan ID")
	}

	menuPlan, err := h.menuService.GetMenuPlanByID(uint(id))
	if err != nil {
		return response.NotFound(c, err.Error())
	}

	return response.Success(c, menuPlan)
}

// GetAllMenuPlans handles GET /menu-plans
func (h *MenuHandler) GetAllMenuPlans(c *echo.Context) error {
	limit, _ := strconv.Atoi(c.QueryParam("limit"))
	offset, _ := strconv.Atoi(c.QueryParam("offset"))
	kitchenID, _ := strconv.ParseUint(c.QueryParam("kitchen_id"), 10, 32)
	status := c.QueryParam("status")

	if limit == 0 {
		limit = 10
	}

	var menuPlans []interface{}
	var total int64
	var err error

	if kitchenID > 0 {
		planList, t, e := h.menuService.GetMenuPlansByKitchen(uint(kitchenID), limit, offset)
		menuPlans = make([]interface{}, len(planList))
		for i, p := range planList {
			menuPlans[i] = p
		}
		total = t
		err = e
	} else if status != "" {
		planList, t, e := h.menuService.GetMenuPlansByStatus(status, limit, offset)
		menuPlans = make([]interface{}, len(planList))
		for i, p := range planList {
			menuPlans[i] = p
		}
		total = t
		err = e
	} else {
		planList, t, e := h.menuService.GetAllMenuPlans(limit, offset)
		menuPlans = make([]interface{}, len(planList))
		for i, p := range planList {
			menuPlans[i] = p
		}
		total = t
		err = e
	}

	if err != nil {
		return response.InternalError(c, err.Error())
	}

	return response.SuccessWithPagination(c, menuPlans, total, limit, offset)
}

// UpdateMenuPlan handles PUT /menu-plans/:id
func (h *MenuHandler) UpdateMenuPlan(c *echo.Context) error {
	id, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil {
		return response.BadRequest(c, "invalid menu plan ID")
	}

	var req struct {
		Status string `json:"status" validate:"required"`
	}

	if err := c.Bind(&req); err != nil {
		return response.BadRequest(c, "invalid request body")
	}

	menuPlan, err := h.menuService.UpdateMenuPlan(uint(id), req.Status)
	if err != nil {
		return response.InternalError(c, err.Error())
	}

	return response.Success(c, menuPlan)
}

// DeleteMenuPlan handles DELETE /menu-plans/:id
func (h *MenuHandler) DeleteMenuPlan(c *echo.Context) error {
	id, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil {
		return response.BadRequest(c, "invalid menu plan ID")
	}

	if err := h.menuService.DeleteMenuPlan(uint(id)); err != nil {
		return response.InternalError(c, err.Error())
	}

	return c.NoContent(http.StatusNoContent)
}

// AddMenuItem handles POST /menu-plans/:id/items
func (h *MenuHandler) AddMenuItem(c *echo.Context) error {
	menuPlanID, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil {
		return response.BadRequest(c, "invalid menu plan ID")
	}

	var req struct {
		DishID    uint   `json:"dish_id" validate:"required"`
		MenuDate  string `json:"menu_date" validate:"required"`
		MealOrder int    `json:"meal_order" validate:"required"`
	}

	if err := c.Bind(&req); err != nil {
		return response.BadRequest(c, "invalid request body")
	}

	menuDate, err := time.Parse("2006-01-02", req.MenuDate)
	if err != nil {
		return response.BadRequest(c, "invalid menu_date format, expected YYYY-MM-DD")
	}

	if err := h.menuService.AddMenuItem(uint(menuPlanID), req.DishID, menuDate, req.MealOrder); err != nil {
		return response.InternalError(c, err.Error())
	}

	return response.Success(c, map[string]string{"message": "menu item added successfully"})
}

// GetMenuCost handles GET /menu-plans/:id/cost
func (h *MenuHandler) GetMenuCost(c *echo.Context) error {
	menuPlanID, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil {
		return response.BadRequest(c, "invalid menu plan ID")
	}

	cost, err := h.menuService.CalculateMenuCost(uint(menuPlanID))
	if err != nil {
		return response.InternalError(c, err.Error())
	}

	return response.Success(c, map[string]interface{}{
		"menu_plan_id": menuPlanID,
		"total_cost":   cost,
	})
}

// ApproveMenuPlan handles POST /menu-plans/:id/approve
func (h *MenuHandler) ApproveMenuPlan(c *echo.Context) error {
	menuPlanID, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil {
		return response.BadRequest(c, "invalid menu plan ID")
	}

	// Get approver ID from context
	approverID := middleware.GetUserID(c)

	if err := h.menuService.ApproveMenuPlan(uint(menuPlanID), approverID); err != nil {
		return response.InternalError(c, err.Error())
	}

	return response.Success(c, map[string]string{"message": "menu plan approved successfully"})
}

// RejectMenuPlan handles POST /menu-plans/:id/reject
func (h *MenuHandler) RejectMenuPlan(c *echo.Context) error {
	menuPlanID, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil {
		return response.BadRequest(c, "invalid menu plan ID")
	}

	if err := h.menuService.RejectMenuPlan(uint(menuPlanID)); err != nil {
		return response.InternalError(c, err.Error())
	}

	return response.Success(c, map[string]string{"message": "menu plan rejected successfully"})
}
