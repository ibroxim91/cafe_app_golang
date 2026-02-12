package models

import (
	"time"

	"gorm.io/gorm"
)

// Enums
type OrderStatusEnum string

const (
	OrderStatusActive    OrderStatusEnum = "active"
	OrderStatusCompleted OrderStatusEnum = "completed"
	OrderStatusCancelled OrderStatusEnum = "cancelled"
	OrderStatusDebt      OrderStatusEnum = "debt"
)

type OrderTypeEnum string

const (
	OrderTypeSelfService OrderTypeEnum = "self_service"
	OrderTypeWaiter      OrderTypeEnum = "waiter"
	OrderTypeWithYou     OrderTypeEnum = "with_you"
)

type Order struct {
	gorm.Model
	ExternalID         *string `gorm:"unique"`
	UserID             uint    `gorm:"not null"`
	WaiterID           *uint
	PlaceID            *uint
	IsActive           *bool           `gorm:"default:true"`
	Status             OrderStatusEnum `gorm:"type:text;default:'active'"`
	OrderType          OrderTypeEnum   `gorm:"type:text;default:'waiter'"`
	Paid               *bool           `gorm:"default:false"`
	PaymentMethod      *string
	PaymentAmount      *float64
	PaymentDate        *time.Time
	WaiterFee          *float64 `gorm:"default:0.0"`
	PlaceFee           *float64 `gorm:"default:0.0"`
	TotalPrice         *float64 `gorm:"default:0.0"`
	TotalAmount        *float64 `gorm:"default:0.0"`
	IsCalculate        *bool    `gorm:"default:false"`
	WaiterStatisticsID *uint
	Notes              *string

	// Relationships
	Adder            *User             `gorm:"foreignKey:UserID"`
	Waiter           *User             `gorm:"foreignKey:WaiterID"`
	Place            *Place            `gorm:"foreignKey:PlaceID"`
	Items            []OrderItem      `gorm:"foreignKey:OrderID;constraint:OnUpdate:CASCADE,OnDelete:CASCADE;"`
	WaiterStatistics *WaiterStatistics `gorm:"foreignKey:WaiterStatisticsID"`
}
