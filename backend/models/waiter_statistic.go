package models

import "gorm.io/gorm"

type WaiterStatistics struct {
    gorm.Model
    WaiterID     uint    `gorm:"not null"`
    TotalOrders  int     `gorm:"default:0"`
    PaidOrders   int     `gorm:"default:0"`
    UnpaidOrders int     `gorm:"default:0"`
    TotalAmount  float64 `gorm:"default:0.0"`

    // Relationships
    Waiter User    `gorm:"foreignKey:WaiterID"`
    Orders []Order `gorm:"foreignKey:WaiterStatisticsID;constraint:OnUpdate:CASCADE,OnDelete:SET NULL;"`
}
