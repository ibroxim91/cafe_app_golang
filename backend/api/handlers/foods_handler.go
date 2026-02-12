package handlers

import (
	"cafe-app/backend/config"
	"cafe-app/backend/models"
	"cafe-app/backend/services"
	"context"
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

func (a *App) CreateFood(req services.FoodCreateResponseSchema) (services.FoodsResponseSchema, error) {
	return services.CreateFood(config.DB, req)
}


func (a *App) GetFoodByID(id uint) (services.FoodsResponseSchema, error) {
	return services.GetFoodByID(config.DB, id)
}


func (a *App) UpdateFood(id uint, req services.FoodCreateResponseSchema) (services.FoodsResponseSchema, error) {
	return services.UpdateFood(config.DB, id, req)
}

func (a *App) UpdateFoodStatus(id uint, status models.FoodStatusEnum) (services.FoodsResponseSchema, error) {
	return services.UpdateFoodStatus(config.DB, id, status)
}

func (a *App) DeleteFood(id uint) error {
	return services.DeleteFood(config.DB, id)
}
