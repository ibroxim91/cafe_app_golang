package main

import (
	"cafe-app/backend/config"
	"cafe-app/backend/services"
	"context"
	"fmt"
)

// App struct
type App struct {
	ctx context.Context
}

// NewApp creates a new App application struct
func NewApp() *App {
	return &App{}
}

// startup is called when the app starts. The context is saved
// so we can call the runtime methods
func (a *App) startup(ctx context.Context) {
	a.ctx = ctx
}

// Greet returns a greeting for the given name
func (a *App) Greet(name string) string {
	return fmt.Sprintf("Hello %s, It's show time!", name)
}

func (a *App) GetFoods() ([]services.FoodsResponseSchema, error) {
	return services.GetFoodsByCompany()
}

func (a *App) GetCategories() ([]services.CategoryResponse, error) {
	return services.GetCategories(config.DB)
}

func (a *App) CreateCategory(req services.CategoryCreateRequest) (services.CategoryResponse, error) {
	return services.CreateCategory(config.DB, req)
}

func (a *App) UpdateCategory(id uint, req services.CategoryUpdateRequest) (services.CategoryResponse, error) {
	return services.UpdateCategory(config.DB, id, req)
}

func (a *App) DeleteCategory(id uint) error {

	return services.DeleteCategory(config.DB, id)
}

func (a *App) GetHalls() ([]services.HallMobileResponse, error) {
	return services.GetHallsByCompany()
}

