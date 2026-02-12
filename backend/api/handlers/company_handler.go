package handlers

import (
	"cafe-app/backend/services"
	"context"
)

// App struct
type CompanyApp struct {
	ctx context.Context
}

// NewApp creates a new App application struct
func NewCompanyApp() *CompanyApp {
	return &CompanyApp{}
}

// startup is called when the app starts. The context is saved
// so we can call the runtime methods
func (a *CompanyApp) startup(ctx context.Context) {
	a.ctx = ctx
}

func (a *CompanyApp) GetCompany() (services.CompanyService, error) {
	return services.GetCompany()
}

func (a *CompanyApp) SetWaiterSalary(waiterData services.WaiterSalaryService) (services.WaiterSalaryResponse, error) {
	return services.SetWaiterSalary(waiterData)
}

func (a *CompanyApp) SetGlobalWaiterSumma(waiterData services.WaiterGlobalSalaryService) (services.WaiterSalaryResponse, error) {
	return services.SetGlobalWaiterSumma(waiterData)
}

func (a *CompanyApp) UpdateCompany(formData services.CompanyUpdateService) (services.CompanyService, error) {
	return services.UpdateCompany(formData)
}
