package handlers

import (

	"cafe-app/backend/services"
	"context"
	"cafe-app/backend/config"
)

// App struct
type PlacesApp struct {
	ctx context.Context
}

// NewApp creates a new App application struct
func NewPlacesApp() *PlacesApp {
	return &PlacesApp{}
}

// startup is called when the app starts. The context is saved
// so we can call the runtime methods
func (a *PlacesApp) startup(ctx context.Context) {
	a.ctx = ctx
}


func (a *PlacesApp) GetPlaces() ([]services.PlaceResponse, error) {
	return services.GetPlacesWithOrders(config.DB)
}

func (a *PlacesApp) CreatePlace(place services.PlaceRequest) (services.PlaceResponse, error) {
	return services.CreatePlace(config.DB, place)
}

func (a *PlacesApp) UpdatePlace(id uint, place services.PlaceRequest) (services.PlaceResponse, error) {
	return services.UpdatePlace(config.DB, id, place)
}

func (a *PlacesApp) DeletePlace(id uint) error {
	return services.DeletePlace(config.DB, id)
}

func (a *PlacesApp) GetPLaceByID(id uint) (services.PlaceResponse, error){
	return services.GetPlaceByID(config.DB, id)

}
