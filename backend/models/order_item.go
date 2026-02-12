package models

import "gorm.io/gorm"

type OrderItem struct {
    gorm.Model
    OrderID    uint    `gorm:"not null"`
    FoodID     uint    `gorm:"not null"`
    WeightType string  `gorm:"not null"`
    Quantity   float64 `gorm:"default:1.0"`
    Price      float64 `gorm:"not null"`

    // Relationships
    Order Order `gorm:"foreignKey:OrderID"`
    Food  Food  `gorm:"foreignKey:FoodID"`
}

// Helper method
func (oi *OrderItem) CalculateTotal() float64 {
    return oi.Price * oi.Quantity
}
