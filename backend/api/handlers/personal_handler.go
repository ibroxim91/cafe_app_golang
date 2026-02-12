package handlers

import (
	"cafe-app/backend/services"
	"context"
	"cafe-app/backend/config"
)

// App struct
type PersonalApp struct {
	ctx context.Context
}

// NewApp creates a new App application struct
func NewPersonalApp() *PersonalApp {
	return &PersonalApp{}
}

// startup is called when the app starts. The context is saved
// so we can call the runtime methods
func (a *PersonalApp) startup(ctx context.Context) {
	a.ctx = ctx
}

func (a *PersonalApp) GetPersonal() ([]services.PersonalResponse, error) {
	return services.GetPersonalByCompany()
}

func (a *PersonalApp) GetRoles() ([]services.RoleResponse, error) {
	return services.GetRoles()
}

func (a *PersonalApp) CreatePersonal(personal services.PersonalCreateRequest) (services.PersonalResponse, error) {
	res, err := services.CreatePersonal(config.DB, personal)
	if err != nil {
		return services.PersonalResponse{}, err
	}
	return res, nil
}

func (a *PersonalApp) UpdatePersonal(id uint, personal services.PersonalCreateRequest) (services.PersonalResponse, error) {
	return services.UpdatePersonal(config.DB, id, personal)
}

func (a *PersonalApp) DeletePersonal(id uint) error {
	return services.DeletePersonal(config.DB, id)
}
