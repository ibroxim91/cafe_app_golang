package handlers

import (
	"cafe-app/backend/config"
	"cafe-app/backend/models"
	"cafe-app/backend/services"
	"context"
)

// App struct
type OrderApp struct {
	ctx context.Context
}

// NewApp creates a new App application struct
func NewOrderApp() *OrderApp {
	return &OrderApp{}
}

func (a *OrderApp) startup(ctx context.Context) {
	a.ctx = ctx
}

func (a *OrderApp) CreateOrder(order services.OrderCreate) (services.OrderResponse, error) {
	return services.CreateOrder(config.DB, order)
}

func (a *OrderApp) UpdateOrder(id uint, order services.OrderItemUpdate) (*models.Order, error) {
	return services.UpdateOrder(config.DB, id, order)
}

func (a *OrderApp) GetOrder(id uint) (*services.OrderDetail, error) {
	return services.GetOrder(config.DB, id)
}
