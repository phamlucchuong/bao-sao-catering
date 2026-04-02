package main

import (
	"basao/backend/config"
	"basao/backend/internal/database"
	"basao/backend/internal/middleware"
	"basao/backend/internal/routes"
	customValidator "basao/backend/pkg/validator"
	"fmt"
	"log"
	"net/http"
	"os"
	"os/signal"

	"github.com/labstack/echo/v5"
	echoMiddleware "github.com/labstack/echo/v5/middleware"
)

func main() {
	// Load configuration
	cfg, err := config.Load()
	if err != nil {
		log.Fatalf("Failed to load configuration: %v", err)
	}

	// Initialize database
	if err := database.Initialize(cfg); err != nil {
		log.Fatalf("Failed to initialize database: %v", err)
	}
	defer database.Close()

	// Create Echo instance
	e := echo.New()

	// Set custom validator
	e.Validator = customValidator.NewValidator()

	// Middleware
	e.Use(echoMiddleware.RequestLogger())
	e.Use(echoMiddleware.Recover())
	e.Use(middleware.CORS())

	// Setup routes
	routes.SetupRoutes(e, database.GetDB(), cfg)

	// Start server in a goroutine
	go func() {
		addr := fmt.Sprintf(":%s", cfg.Server.Port)
		log.Printf("Server starting on %s", addr)
		if err := e.Start(addr); err != nil && err != http.ErrServerClosed {
			log.Fatalf("Server failed to start: %v", err)
		}
	}()

	// Wait for interrupt signal to gracefully shutdown the server
	quit := make(chan os.Signal, 1)
	signal.Notify(quit, os.Interrupt)
	<-quit

	log.Println("Shutting down server...")

	// Graceful shutdown with timeout
	//ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	//defer cancel()

	// Echo v5 uses Close() instead of Shutdown(ctx)
	//if err := e.Shutdown(ctx); err != nil {
	//	log.Fatalf("Server forced to shutdown: %v", err)
	//}

	log.Println("Server exited")
}
