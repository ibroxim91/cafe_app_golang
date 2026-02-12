package handlers

import (

	"cafe-app/backend/config"
	"cafe-app/backend/services"
	"context"
)

// App struct
type HallsApp struct {
	ctx context.Context
}

// NewApp creates a new App application struct
func NewHallsApp() *HallsApp {
	return &HallsApp{}
}

// startup is called when the app starts. The context is saved
// so we can call the runtime methods
func (a *HallsApp) startup(ctx context.Context) {
	a.ctx = ctx
}

func (a *HallsApp) GetHalls() ([]services.HallMobileResponse, error) {
	return services.GetHallsByCompany()
}
	
func (a *HallsApp) CreateHall(hall services.HallMobileRequest) (services.HallMobileResponse, error) {
	return services.CreateHall(config.DB, hall)
}
	
func (a *HallsApp) UpdateHall(id uint, hall services.HallMobileRequest) (services.HallMobileResponse, error) {
	return services.UpdateHall(config.DB, id, hall)
}
	
func (a *HallsApp) DeleteHall(id uint) error {
	return services.DeleteHall(config.DB, id)
}

