package handler

import (
	"net/http"
	"strconv"

	"basao/backend/internal/service"
	"basao/backend/pkg/response"

	"github.com/labstack/echo/v5"
)

// DishHandler handles dish endpoints
type DishHandler struct {
	dishService       service.DishService
	ingredientService service.IngredientService
}

// NewDishHandler creates a new dish handler
func NewDishHandler(dishService service.DishService, ingredientService service.IngredientService) *DishHandler {
	return &DishHandler{
		dishService:       dishService,
		ingredientService: ingredientService,
	}
}

// CreateDish handles POST /dishes
func (h *DishHandler) CreateDish(c *echo.Context) error {
	var req struct {
		Name        string `json:"name" validate:"required"`
		Code        string `json:"code" validate:"required"`
		CategoryID  *uint  `json:"category_id"`
		Description string `json:"description"`
		ImageURL    string `json:"image_url"`
	}

	if err := c.Bind(&req); err != nil {
		return response.BadRequest(c, "invalid request body")
	}

	dish, err := h.dishService.CreateDish(req.Name, req.Code, req.CategoryID, req.Description, req.ImageURL)
	if err != nil {
		return response.InternalError(c, err.Error())
	}

	return response.Created(c, dish)
}

// GetDish handles GET /dishes/:id
func (h *DishHandler) GetDish(c *echo.Context) error {
	id, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil {
		return response.BadRequest(c, "invalid dish ID")
	}

	dish, err := h.dishService.GetDishByID(uint(id))
	if err != nil {
		return response.NotFound(c, err.Error())
	}

	return response.Success(c, dish)
}

// GetAllDishes handles GET /dishes
func (h *DishHandler) GetAllDishes(c *echo.Context) error {
	limit, _ := strconv.Atoi(c.QueryParam("limit"))
	offset, _ := strconv.Atoi(c.QueryParam("offset"))
	categoryID, _ := strconv.ParseUint(c.QueryParam("category_id"), 10, 32)

	if limit == 0 {
		limit = 10
	}

	var dishes []interface{}
	var total int64
	var err error

	if categoryID > 0 {
		dishList, t, e := h.dishService.GetDishesByCategory(uint(categoryID), limit, offset)
		dishes = make([]interface{}, len(dishList))
		for i, d := range dishList {
			dishes[i] = d
		}
		total = t
		err = e
	} else {
		dishList, t, e := h.dishService.GetAllDishes(limit, offset)
		dishes = make([]interface{}, len(dishList))
		for i, d := range dishList {
			dishes[i] = d
		}
		total = t
		err = e
	}

	if err != nil {
		return response.InternalError(c, err.Error())
	}

	return response.SuccessWithPagination(c, dishes, total, limit, offset)
}

// UpdateDish handles PUT /dishes/:id
func (h *DishHandler) UpdateDish(c *echo.Context) error {
	id, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil {
		return response.BadRequest(c, "invalid dish ID")
	}

	var req struct {
		Name        string `json:"name" validate:"required"`
		Description string `json:"description"`
		ImageURL    string `json:"image_url"`
		CategoryID  *uint  `json:"category_id"`
	}

	if err := c.Bind(&req); err != nil {
		return response.BadRequest(c, "invalid request body")
	}

	dish, err := h.dishService.UpdateDish(uint(id), req.Name, req.Description, req.ImageURL, req.CategoryID)
	if err != nil {
		return response.InternalError(c, err.Error())
	}

	return response.Success(c, dish)
}

// DeleteDish handles DELETE /dishes/:id
func (h *DishHandler) DeleteDish(c *echo.Context) error {
	id, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil {
		return response.BadRequest(c, "invalid dish ID")
	}

	if err := h.dishService.DeleteDish(uint(id)); err != nil {
		return response.InternalError(c, err.Error())
	}

	return c.NoContent(http.StatusNoContent)
}

// AddRecipe handles POST /dishes/:id/recipes
func (h *DishHandler) AddRecipe(c *echo.Context) error {
	dishID, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil {
		return response.BadRequest(c, "invalid dish ID")
	}

	var req struct {
		IngredientID uint    `json:"ingredient_id" validate:"required"`
		Quantity     float64 `json:"quantity" validate:"required"`
		Unit         string  `json:"unit" validate:"required"`
	}

	if err := c.Bind(&req); err != nil {
		return response.BadRequest(c, "invalid request body")
	}

	if err := h.dishService.AddRecipe(uint(dishID), req.IngredientID, req.Quantity, req.Unit); err != nil {
		return response.InternalError(c, err.Error())
	}

	return response.Success(c, map[string]string{"message": "recipe added successfully"})
}

// GetRecipes handles GET /dishes/:id/recipes
func (h *DishHandler) GetRecipes(c *echo.Context) error {
	dishID, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil {
		return response.BadRequest(c, "invalid dish ID")
	}

	recipes, err := h.dishService.GetDishRecipes(uint(dishID))
	if err != nil {
		return response.InternalError(c, err.Error())
	}

	return response.Success(c, recipes)
}

// CreateIngredient handles POST /ingredients
func (h *DishHandler) CreateIngredient(c *echo.Context) error {
	var req struct {
		Name        string  `json:"name" validate:"required"`
		Code        string  `json:"code" validate:"required"`
		Unit        string  `json:"unit" validate:"required"`
		UnitPrice   float64 `json:"unit_price" validate:"required"`
		Category    string  `json:"category"`
		Description string  `json:"description"`
	}

	if err := c.Bind(&req); err != nil {
		return response.BadRequest(c, "invalid request body")
	}

	ingredient, err := h.ingredientService.CreateIngredient(req.Name, req.Code, req.Unit, req.Category, req.Description, req.UnitPrice)
	if err != nil {
		return response.InternalError(c, err.Error())
	}

	return response.Created(c, ingredient)
}

// GetAllIngredients handles GET /ingredients
func (h *DishHandler) GetAllIngredients(c *echo.Context) error {
	limit, _ := strconv.Atoi(c.QueryParam("limit"))
	offset, _ := strconv.Atoi(c.QueryParam("offset"))

	if limit == 0 {
		limit = 10
	}

	ingredients, total, err := h.ingredientService.GetAllIngredients(limit, offset)
	if err != nil {
		return response.InternalError(c, err.Error())
	}

	ingredientList := make([]interface{}, len(ingredients))
	for i, ing := range ingredients {
		ingredientList[i] = ing
	}

	return response.SuccessWithPagination(c, ingredientList, total, limit, offset)
}
