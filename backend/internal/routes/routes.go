package routes

import (
	"basao/backend/config"
	"basao/backend/internal/handler"
	"basao/backend/internal/middleware"
	"basao/backend/internal/repository"
	"basao/backend/internal/service"
	"basao/backend/pkg/response"

	"github.com/labstack/echo/v5"
	"gorm.io/gorm"
)

// SetupRoutes configures all application routes
func SetupRoutes(e *echo.Echo, db *gorm.DB, cfg *config.Config) {
	// Initialize repositories
	userRepo := repository.NewUserRepository(db)
	roleRepo := repository.NewRoleRepository(db)
	permRepo := repository.NewPermissionRepository(db)
	kitchenRepo := repository.NewKitchenRepository(db)
	stationRepo := repository.NewStationRepository(db)
	shiftRepo := repository.NewShiftRepository(db)
	ingredientRepo := repository.NewIngredientRepository(db)
	dishRepo := repository.NewDishRepository(db)
	recipeRepo := repository.NewRecipeRepository(db)
	menuPlanRepo := repository.NewMenuPlanRepository(db)
	menuItemRepo := repository.NewMenuItemRepository(db)

	// Initialize services
	authService := service.NewAuthService(userRepo, roleRepo, cfg)
	userService := service.NewUserService(userRepo)
	kitchenService := service.NewKitchenService(kitchenRepo)
	stationService := service.NewStationService(stationRepo)
	shiftService := service.NewShiftService(shiftRepo)
	ingredientService := service.NewIngredientService(ingredientRepo)
	dishService := service.NewDishService(dishRepo, recipeRepo, ingredientRepo)
	menuService := service.NewMenuService(menuPlanRepo, menuItemRepo, dishRepo)

	// Initialize handlers
	authHandler := handler.NewAuthHandler(authService)
	userHandler := handler.NewUserHandler(userService)
	kitchenHandler := handler.NewKitchenHandler(kitchenService, stationService, shiftService)
	dishHandler := handler.NewDishHandler(dishService, ingredientService)
	menuHandler := handler.NewMenuHandler(menuService)

	// API v1 group
	api := e.Group("/api/v1")

	// System endpoints
	api.GET("/health", func(c *echo.Context) error {
		return response.Success(c, map[string]string{
			"status":  "healthy",
			"version": "1.0.0",
		})
	})

	// Auth endpoints (public)
	auth := api.Group("/auth")
	{
		auth.POST("/register", authHandler.Register)
		auth.POST("/login", authHandler.Login)
		auth.POST("/refresh", authHandler.Refresh)
		auth.POST("/logout", authHandler.Logout, middleware.JWT(cfg.JWT.Secret))
	}

	// User endpoints (protected)
	users := api.Group("/users", middleware.JWT(cfg.JWT.Secret))
	{
		users.GET("", userHandler.GetAll)
		users.GET("/:id", userHandler.GetByID)
		users.POST("", userHandler.Create)
		users.PUT("/:id", userHandler.Update)
		users.DELETE("/:id", userHandler.Delete)
		users.POST("/change-password", userHandler.ChangePassword)
		users.POST("/:id/roles", userHandler.AssignRole)
		users.DELETE("/:id/roles/:role_id", userHandler.RemoveRole)
		users.POST("/:id/kitchens", userHandler.AssignKitchen)
		users.DELETE("/:id/kitchens/:kitchen_id", userHandler.RemoveKitchen)

		//users.GET("", userHandler.GetAll)
		//users.GET("/:id", userHandler.GetByID)
		//users.POST("", userHandler.Create, middleware.RequirePermission(permRepo, "users", "create"))
		//users.PUT("/:id", userHandler.Update, middleware.RequirePermission(permRepo, "users", "update"))
		//users.DELETE("/:id", userHandler.Delete, middleware.RequirePermission(permRepo, "users", "delete"))
		//users.POST("/change-password", userHandler.ChangePassword)
		//users.POST("/:id/roles", userHandler.AssignRole, middleware.RequirePermission(permRepo, "users", "assign_role"))
		//users.DELETE("/:id/roles/:role_id", userHandler.RemoveRole, middleware.RequirePermission(permRepo, "users", "remove_role"))
		//users.POST("/:id/kitchens", userHandler.AssignKitchen, middleware.RequirePermission(permRepo, "users", "assign_kitchen"))
		//users.DELETE("/:id/kitchens/:kitchen_id", userHandler.RemoveKitchen, middleware.RequirePermission(permRepo, "users", "remove_kitchen"))
	}

	// Kitchen endpoints (protected)
	kitchens := api.Group("/kitchens", middleware.JWT(cfg.JWT.Secret))
	{
		kitchens.GET("", kitchenHandler.GetAllKitchens)
		kitchens.GET("/:id", kitchenHandler.GetKitchen)
		kitchens.POST("", kitchenHandler.CreateKitchen)
		//kitchens.POST("", kitchenHandler.CreateKitchen, middleware.RequirePermission(permRepo, "kitchens", "create"))
		kitchens.PUT("/:id", kitchenHandler.UpdateKitchen, middleware.RequirePermission(permRepo, "kitchens", "update"))
		kitchens.DELETE("/:id", kitchenHandler.DeleteKitchen, middleware.RequirePermission(permRepo, "kitchens", "delete"))

		// Station endpoints
		kitchens.GET("/:id/stations", kitchenHandler.GetStations)
		kitchens.POST("/:id/stations", kitchenHandler.CreateStation, middleware.RequirePermission(permRepo, "kitchens", "manage"))

		// Shift endpoints
		kitchens.GET("/:id/shifts", kitchenHandler.GetShifts)
		kitchens.POST("/:id/shifts", kitchenHandler.CreateShift, middleware.RequirePermission(permRepo, "kitchens", "manage"))
	}

	// Dish endpoints (protected)
	dishes := api.Group("/dishes", middleware.JWT(cfg.JWT.Secret))
	{
		dishes.GET("", dishHandler.GetAllDishes)
		dishes.GET("/:id", dishHandler.GetDish)
		dishes.POST("", dishHandler.CreateDish, middleware.RequirePermission(permRepo, "dishes", "create"))
		dishes.PUT("/:id", dishHandler.UpdateDish, middleware.RequirePermission(permRepo, "dishes", "update"))
		dishes.DELETE("/:id", dishHandler.DeleteDish, middleware.RequirePermission(permRepo, "dishes", "delete"))

		// Recipe endpoints
		dishes.GET("/:id/recipes", dishHandler.GetRecipes)
		dishes.POST("/:id/recipes", dishHandler.AddRecipe, middleware.RequirePermission(permRepo, "dishes", "manage"))
	}

	// Ingredient endpoints (protected)
	ingredients := api.Group("/ingredients", middleware.JWT(cfg.JWT.Secret))
	{
		ingredients.GET("", dishHandler.GetAllIngredients)
		ingredients.POST("", dishHandler.CreateIngredient, middleware.RequirePermission(permRepo, "ingredients", "create"))
	}

	// Menu planning endpoints (protected)
	menuPlans := api.Group("/menu-plans", middleware.JWT(cfg.JWT.Secret))
	{
		menuPlans.GET("", menuHandler.GetAllMenuPlans)
		menuPlans.GET("/:id", menuHandler.GetMenuPlan)
		menuPlans.POST("", menuHandler.CreateMenuPlan, middleware.RequirePermission(permRepo, "menus", "create"))
		menuPlans.PUT("/:id", menuHandler.UpdateMenuPlan, middleware.RequirePermission(permRepo, "menus", "update"))
		menuPlans.DELETE("/:id", menuHandler.DeleteMenuPlan, middleware.RequirePermission(permRepo, "menus", "delete"))

		// Menu items
		menuPlans.POST("/:id/items", menuHandler.AddMenuItem, middleware.RequirePermission(permRepo, "menus", "manage"))

		// Cost calculation
		menuPlans.GET("/:id/cost", menuHandler.GetMenuCost)

		// Approval workflow
		menuPlans.POST("/:id/approve", menuHandler.ApproveMenuPlan, middleware.RequirePermission(permRepo, "menus", "approve"))
		menuPlans.POST("/:id/reject", menuHandler.RejectMenuPlan, middleware.RequirePermission(permRepo, "menus", "approve"))
	}
}
